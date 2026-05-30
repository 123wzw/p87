import * as Y from 'yjs'
import { WebsocketProvider } from 'y-websocket'

const SPATIAL_DEDUPE_THRESHOLD = 0.00027778
const ARCSECOND_THRESHOLD_DEG = 1.0 / 3600.0
const CONFLICT_RESOLUTION_STRATEGY = 'earliest'

export class AnnotationCRDT {
  constructor(cubeId, userId) {
    this.ydoc = new Y.Doc()
    this.userId = userId || crypto.randomUUID()
    this.cubeId = cubeId
    this.ySources = this.ydoc.getMap('sources')
    this.yMetadata = this.ydoc.getMap('metadata')
    this.pendingConfirmations = new Map()
    this.localSourceBuffer = new Map()
    
    this.onRemoteAdd = null
    this.onRemoteUpdate = null
    this.onRemoteDelete = null
    this.onConflict = null

    this.ySources.observe((event) => {
      for (const [key, change] of event.changes.keys) {
        if (change.action === 'add') {
          const source = this.ySources.get(key)
          if (source && source.get('userId') !== this.userId) {
            const conflict = this.checkSpatialConflict(key, source)
            if (conflict) {
              this.resolveConflict(key, source, conflict)
            } else {
              this.onRemoteAdd?.(this.ySourceToObj(key, source))
            }
          }
        } else if (change.action === 'update') {
          const source = this.ySources.get(key)
          if (source && source.get('userId') !== this.userId) {
            this.onRemoteUpdate?.(this.ySourceToObj(key, source))
          }
        } else if (change.action === 'delete') {
          this.onRemoteDelete?.(key)
        }
      }
    })

    this.wsProvider = null
  }

  connect(serverUrl) {
    try {
      this.wsProvider = new WebsocketProvider(
        serverUrl,
        `astro-cube-${this.cubeId}`,
        this.ydoc
      )
    } catch (e) {
      console.warn('WebSocket connection failed, operating in offline mode:', e)
    }
  }

  disconnect() {
    if (this.wsProvider) {
      this.wsProvider.disconnect()
    }
    this.ydoc.destroy()
  }

  addSource(source) {
    const id = `${this.userId}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    
    const conflict = this.findNearestSource(source.position)
    if (conflict) {
      const resolution = this.resolveSpatialConflict(source, conflict)
      if (resolution.action === 'merge') {
        this.updateSource(conflict.id, {
          ...resolution.mergedData,
          mergedWith: id,
          mergedAt: new Date().toISOString()
        })
        return { id: conflict.id, status: 'merged', mergedWith: id }
      }
      if (resolution.action === 'reject') {
        return { id: null, status: 'rejected', reason: 'duplicate' }
      }
    }

    const ySource = new Y.Map()
    ySource.set('id', id)
    ySource.set('userId', this.userId)
    ySource.set('name', source.name || `Source_${Date.now()}`)
    ySource.set('type', source.type || 'unknown')
    ySource.set('redshift', source.redshift || 0)
    ySource.set('notes', source.notes || '')
    ySource.set('createdAt', new Date().toISOString())
    ySource.set('version', 1)
    
    const yPosition = new Y.Map()
    yPosition.set('x', source.position?.x || 0)
    yPosition.set('y', source.position?.y || 0)
    yPosition.set('z', source.position?.z || 0)
    ySource.set('position', yPosition)

    const yWorldPos = new Y.Map()
    yWorldPos.set('x', source.worldPosition?.x || 0)
    yWorldPos.set('y', source.worldPosition?.y || 0)
    yWorldPos.set('z', source.worldPosition?.z || 0)
    ySource.set('worldPosition', yWorldPos)

    this.ySources.set(id, ySource)
    this.localSourceBuffer.set(id, source)

    return { id, status: 'created' }
  }

  updateSource(id, updates) {
    const ySource = this.ySources.get(id)
    if (!ySource) return false

    const currentVersion = ySource.get('version') || 1
    ySource.set('version', currentVersion + 1)
    ySource.set('updatedAt', new Date().toISOString())
    ySource.set('updatedBy', this.userId)

    for (const [key, value] of Object.entries(updates)) {
      if (key === 'position' && typeof value === 'object') {
        const yPosition = ySource.get('position')
        if (yPosition && yPosition instanceof Y.Map) {
          for (const [axis, val] of Object.entries(value)) {
            yPosition.set(axis, val)
          }
        }
      } else if (key === 'worldPosition' && typeof value === 'object') {
        const yWorldPos = ySource.get('worldPosition')
        if (yWorldPos && yWorldPos instanceof Y.Map) {
          for (const [axis, val] of Object.entries(value)) {
            yWorldPos.set(axis, val)
          }
        }
      } else if (key !== 'id') {
        ySource.set(key, value)
      }
    }

    return true
  }

  deleteSource(id) {
    if (this.ySources.has(id)) {
      this.ySources.delete(id)
      this.localSourceBuffer.delete(id)
      return true
    }
    return false
  }

  checkSpatialConflict(newKey, newYSource) {
    const newPos = this.getPositionFromYSource(newYSource)
    if (!newPos) return null

    for (const [key, ySource] of this.ySources) {
      if (key === newKey) continue
      
      const existingPos = this.getPositionFromYSource(ySource)
      if (!existingPos) continue

      const distance = this.compute3DDistance(newPos, existingPos)
      if (distance < SPATIAL_DEDUPE_THRESHOLD) {
        return { id: key, distance, source: ySource }
      }
    }

    return null
  }

  findNearestSource(position) {
    if (!position) return null

    let nearest = null
    let minDist = SPATIAL_DEDUPE_THRESHOLD

    for (const [key, ySource] of this.ySources) {
      const existingPos = this.getPositionFromYSource(ySource)
      if (!existingPos) continue

      const distance = this.compute3DDistance(position, existingPos)
      if (distance < minDist) {
        minDist = distance
        nearest = { id: key, distance, position: existingPos, source: ySource }
      }
    }

    return nearest
  }

  resolveSpatialConflict(incomingSource, existingConflict) {
    const incomingUserId = this.userId
    const existingUserId = existingConflict.source?.get?.('userId') || 'unknown'

    if (CONFLICT_RESOLUTION_STRATEGY === 'earliest') {
      const incomingTime = new Date(incomingSource.createdAt || Date.now())
      const existingTime = new Date(existingConflict.source?.get?.('createdAt') || Date.now())
      
      if (incomingTime < existingTime) {
        return { action: 'replace', winnerId: incomingUserId, winnerTime: incomingTime }
      }
      return { action: 'reject', reason: 'existing_is_earlier', existingTime }
    }

    if (CONFLICT_RESOLUTION_STRATEGY === 'lowest_id') {
      const winner = incomingUserId < existingUserId ? 'incoming' : 'existing'
      if (winner === 'incoming') {
        return { action: 'replace', winnerId: incomingUserId }
      }
      return { action: 'reject' }
    }

    if (CONFLICT_RESOLUTION_STRATEGY === 'merge') {
      return {
        action: 'merge',
        mergedData: {
          name: `${existingConflict.source?.get?.('name') || incomingSource.name} (merged)`,
          type: incomingSource.type || existingConflict.source?.get?.('type') || 'unknown',
          redshift: Math.max(
            incomingSource.redshift || 0,
            existingConflict.source?.get?.('redshift') || 0
          ),
          notes: `Merged from ${incomingUserId} and ${existingUserId}`
        }
      }
    }

    return { action: 'reject' }
  }

  resolveConflict(newKey, newYSource, conflict) {
    const newPos = this.getPositionFromYSource(newYSource)
    const existingPos = this.getPositionFromYSource(conflict.source)
    
    const incomingId = newYSource.get('id') || newKey
    const existingId = conflict.source?.get?.('id') || conflict.id

    const incomingUserId = newYSource.get('userId') || ''
    const existingUserId = conflict.source?.get?.('userId') || ''

    if (CONFLICT_RESOLUTION_STRATEGY === 'earliest') {
      const incomingTime = new Date(newYSource.get('createdAt') || Date.now())
      const existingTime = new Date(conflict.source?.get?.('createdAt') || Date.now())
      
      const winnerKey = incomingTime < existingTime ? newKey : conflict.id
      const loserKey = incomingTime < existingTime ? conflict.id : newKey
      const winnerTime = incomingTime < existingTime ? incomingTime : existingTime
      const loserTime = incomingTime < existingTime ? existingTime : incomingTime

      if (loserKey === newKey) {
        this.ySources.delete(newKey)
        this.onConflict?.({
          type: 'spatial_duplicate',
          winner: existingId,
          loser: incomingId,
          distance: conflict.distance,
          resolution: 'existing_wins',
          reason: 'earlier_timestamp',
          winnerTime: winnerTime.toISOString(),
          loserTime: loserTime.toISOString()
        })
      } else {
        this.ySources.delete(conflict.id)
        this.onConflict?.({
          type: 'spatial_duplicate',
          winner: incomingId,
          loser: existingId,
          distance: conflict.distance,
          resolution: 'incoming_wins',
          reason: 'earlier_timestamp',
          winnerTime: winnerTime.toISOString(),
          loserTime: loserTime.toISOString()
        })
      }
    } else if (CONFLICT_RESOLUTION_STRATEGY === 'lowest_id') {
      const winnerKey = incomingUserId < existingUserId ? newKey : conflict.id
      const loserKey = incomingUserId < existingUserId ? conflict.id : newKey

      if (loserKey === newKey) {
        this.ySources.delete(newKey)
        this.onConflict?.({
          type: 'spatial_duplicate',
          winner: existingId,
          loser: incomingId,
          distance: conflict.distance,
          resolution: 'existing_wins'
        })
      } else {
        this.ySources.delete(conflict.id)
        this.onConflict?.({
          type: 'spatial_duplicate',
          winner: incomingId,
          loser: existingId,
          distance: conflict.distance,
          resolution: 'incoming_wins'
        })
      }
    } else {
      const existingName = conflict.source?.get?.('name') || 'Source'
      newYSource.set('name', `${existingName} (merged)`)
      newYSource.set('mergedFrom', existingId)
      this.ySources.delete(conflict.id)
      this.onConflict?.({
        type: 'spatial_duplicate',
        winner: incomingId,
        absorbed: existingId,
        distance: conflict.distance,
        resolution: 'merged'
      })
    }
  }

  compute3DDistance(pos1, pos2) {
    const dx = (pos1.x || 0) - (pos2.x || 0)
    const dy = (pos1.y || 0) - (pos2.y || 0)
    const dz = (pos1.z || 0) - (pos2.z || 0)
    return Math.sqrt(dx * dx + dy * dy + dz * dz)
  }

  getPositionFromYSource(ySource) {
    if (!ySource) return null
    const pos = ySource.get('position')
    if (!pos) return null
    if (pos instanceof Y.Map) {
      return { x: pos.get('x'), y: pos.get('y'), z: pos.get('z') }
    }
    return pos
  }

  ySourceToObj(key, ySource) {
    if (!ySource) return null
    const pos = ySource.get('position')
    const worldPos = ySource.get('worldPosition')

    return {
      id: ySource.get('id') || key,
      name: ySource.get('name') || '',
      type: ySource.get('type') || 'unknown',
      userId: ySource.get('userId') || '',
      redshift: ySource.get('redshift') || 0,
      notes: ySource.get('notes') || '',
      version: ySource.get('version') || 1,
      createdAt: ySource.get('createdAt') || '',
      position: pos instanceof Y.Map
        ? { x: pos.get('x'), y: pos.get('y'), z: pos.get('z') }
        : pos,
      worldPosition: worldPos instanceof Y.Map
        ? { x: worldPos.get('x'), y: worldPos.get('y'), z: worldPos.get('z') }
        : worldPos
    }
  }

  getAllSources() {
    const sources = []
    for (const [key, ySource] of this.ySources) {
      const obj = this.ySourceToObj(key, ySource)
      if (obj) sources.push(obj)
    }
    return sources
  }

  getSourceById(id) {
    const ySource = this.ySources.get(id)
    return ySource ? this.ySourceToObj(id, ySource) : null
  }

  getSourceCount() {
    return this.ySources.size
  }
}
