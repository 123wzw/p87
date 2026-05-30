import * as THREE from 'three'

const BRICK_SIZE = 64
const MAX_BRICKS_IN_GPU = 512
const MAX_BRICKS_IN_RAM = 1024
const PRELOAD_NEIGHBOR_RADIUS = 1
const PROGRESSIVE_LOAD_BATCH = 8
const DEFAULT_LOD_LEVEL = 0

export class VolumeBrickManager {
  constructor(renderer) {
    this.renderer = renderer
    this.gl = renderer.getContext()
    this.brickSize = BRICK_SIZE
    this.bricks = new Map()
    this.ramCache = new Map()
    this.visibleBricks = new Set()
    this.preloadQueue = []
    this.volumeDimensions = { x: 0, y: 0, z: 0 }
    this.gridSize = { x: 0, y: 0, z: 0 }
    this.maxTextureSize = this._getMax3DTextureSize()
    this.lruCache = []
    this.ramLruCache = []
    this.hierarchyMin = null
    this.hierarchyMax = null
    this.emptyBricks = new Set()
    this.loadingBricks = new Set()
    this.isLoading = false
    this.sourceData = null
    this.lodLevel = DEFAULT_LOD_LEVEL
    this.onLoadProgress = null
  }

  _getMax3DTextureSize() {
    return this.gl.getParameter(this.gl.MAX_3D_TEXTURE_SIZE) || 2048
  }

  _getSafeBrickSize() {
    const maxDim = this.maxTextureSize
    const safeSize = Math.min(this.brickSize, maxDim)
    const maxVoxels = safeSize * safeSize * safeSize * 4
    const maxAlloc = 256 * 1024 * 1024
    if (maxVoxels > maxAlloc) {
      return Math.floor(Math.cbrt(maxAlloc / 4))
    }
    return safeSize
  }

  computeGrid(dimensions) {
    this.volumeDimensions = { ...dimensions }
    const bs = this._getSafeBrickSize()
    this.brickSize = bs
    this.gridSize = {
      x: Math.ceil(dimensions.x / bs),
      y: Math.ceil(dimensions.y / bs),
      z: Math.ceil(dimensions.z / bs)
    }
    const totalBricks = this.gridSize.x * this.gridSize.y * this.gridSize.z
    return { gridSize: this.gridSize, totalBricks, brickSize: bs }
  }

  setSourceData(data, dimensions) {
    this.sourceData = data
    this.volumeDimensions = { ...dimensions }
    this.computeGrid(dimensions)
    this.computeMinMaxHierarchy(data, dimensions)
  }

  createBrickKey(bx, by, bz, lod = 0) {
    return `${bx}_${by}_${bz}_L${lod}`
  }

  parseBrickKey(key) {
    const parts = key.split('_')
    return {
      bx: parseInt(parts[0]),
      by: parseInt(parts[1]),
      bz: parseInt(parts[2]),
      lod: parseInt(parts[3].substring(1))
    }
  }

  computeMinMaxHierarchy(data, dimensions) {
    const bs = this.brickSize
    this.hierarchyMin = new Float32Array(
      this.gridSize.x * this.gridSize.y * this.gridSize.z
    )
    this.hierarchyMax = new Float32Array(
      this.gridSize.x * this.gridSize.y * this.gridSize.z
    )
    this.emptyBricks.clear()

    for (let bz = 0; bz < this.gridSize.z; bz++) {
      for (let by = 0; by < this.gridSize.y; by++) {
        for (let bx = 0; bx < this.gridSize.x; bx++) {
          const key = this.createBrickKey(bx, by, bz)
          const idx = bz * this.gridSize.y * this.gridSize.x + by * this.gridSize.x + bx
          
          let minVal = Infinity
          let maxVal = -Infinity

          const xStart = bx * bs
          const yStart = by * bs
          const zStart = bz * bs
          const xEnd = Math.min(xStart + bs, dimensions.x)
          const yEnd = Math.min(yStart + bs, dimensions.y)
          const zEnd = Math.min(zStart + bs, dimensions.z)

          for (let z = zStart; z < zEnd; z++) {
            for (let y = yStart; y < yEnd; y++) {
              for (let x = xStart; x < xEnd; x++) {
                const dataIdx = z * dimensions.y * dimensions.x + y * dimensions.x + x
                const val = data[dataIdx]
                if (val < minVal) minVal = val
                if (val > maxVal) maxVal = val
              }
            }
          }

          this.hierarchyMin[idx] = minVal
          this.hierarchyMax[idx] = maxVal

          if (maxVal <= 0.001) {
            this.emptyBricks.add(key)
          }
        }
      }
    }
  }

  extractBrickDataUint8(data, dimensions, bx, by, bz, lod = 0) {
    const scaleFactor = Math.pow(2, lod)
    const bs = Math.max(1, this.brickSize / scaleFactor)
    
    const brickData = new Uint8Array(bs * bs * bs)
    
    const xStart = bx * this.brickSize
    const yStart = by * this.brickSize
    const zStart = bz * this.brickSize
    const xEnd = Math.min(xStart + this.brickSize, dimensions.x)
    const yEnd = Math.min(yStart + this.brickSize, dimensions.y)
    const zEnd = Math.min(zStart + this.brickSize, dimensions.z)

    for (let z = zStart; z < zEnd; z += scaleFactor) {
      for (let y = yStart; y < yEnd; y += scaleFactor) {
        for (let x = xStart; x < xEnd; x += scaleFactor) {
          let sum = 0
          let count = 0
          for (let dz = 0; dz < scaleFactor && z + dz < zEnd; dz++) {
            for (let dy = 0; dy < scaleFactor && y + dy < yEnd; dy++) {
              for (let dx = 0; dx < scaleFactor && x + dx < xEnd; dx++) {
                const srcIdx = (z + dz) * dimensions.y * dimensions.x + (y + dy) * dimensions.x + (x + dx)
                sum += data[srcIdx]
                count++
              }
            }
          }
          const avg = sum / count
          const localX = Math.floor((x - xStart) / scaleFactor)
          const localY = Math.floor((y - yStart) / scaleFactor)
          const localZ = Math.floor((z - zStart) / scaleFactor)
          const dstIdx = localZ * bs * bs + localY * bs + localX
          brickData[dstIdx] = Math.round(Math.min(255, Math.max(0, avg * 255)))
        }
      }
    }

    return { data: brickData, size: bs }
  }

  createBrickTexture(brickData, size) {
    const texture = new THREE.Data3DTexture(brickData, size, size, size)
    texture.format = THREE.RedFormat
    texture.type = THREE.UnsignedByteType
    texture.minFilter = THREE.LinearFilter
    texture.magFilter = THREE.LinearFilter
    texture.wrapS = THREE.ClampToEdgeWrapping
    texture.wrapT = THREE.ClampToEdgeWrapping
    texture.wrapR = THREE.ClampToEdgeWrapping
    texture.needsUpdate = true
    return texture
  }

  async loadBrickToRam(key, bx, by, bz, lod = 0) {
    if (this.ramCache.has(key) || this.loadingBricks.has(key)) {
      return this.ramCache.get(key)
    }

    if (!this.sourceData) {
      return null
    }

    this.loadingBricks.add(key)
    
    await this._yieldToMainThread()
    
    const { data, size } = this.extractBrickDataUint8(
      this.sourceData,
      this.volumeDimensions,
      bx, by, bz, lod
    )
    
    const ramEntry = { data, size, lod, lastUsed: performance.now() }
    this.ramCache.set(key, ramEntry)
    this._touchRamLRU(key)
    
    if (this.ramCache.size > MAX_BRICKS_IN_RAM) {
      this._evictRamLRU()
    }
    
    this.loadingBricks.delete(key)
    
    if (this.onLoadProgress) {
      this.onLoadProgress({
        loaded: this.ramCache.size,
        total: this.gridSize.x * this.gridSize.y * this.gridSize.z,
        current: key
      })
    }
    
    return ramEntry
  }

  async loadBrickToGpu(key) {
    if (this.bricks.has(key)) {
      this._touchLRU(key)
      return this.bricks.get(key)
    }

    const ramEntry = this.ramCache.get(key)
    if (!ramEntry) {
      const parsed = this.parseBrickKey(key)
      await this.loadBrickToRam(key, parsed.bx, parsed.by, parsed.bz, parsed.lod)
      return this.loadBrickToGpu(key)
    }

    if (this.bricks.size >= MAX_BRICKS_IN_GPU) {
      this._evictLRU()
    }

    const texture = this.createBrickTexture(ramEntry.data, ramEntry.size)
    
    const gpuEntry = {
      texture,
      size: ramEntry.size,
      lod: ramEntry.lod,
      lastUsed: performance.now()
    }
    
    this.bricks.set(key, gpuEntry)
    this._touchLRU(key)
    
    return gpuEntry
  }

  async loadBricks(keys, priority = 'visible') {
    const sortedKeys = priority === 'visible' 
      ? this._sortByDistanceToCenter(keys)
      : keys

    for (let i = 0; i < sortedKeys.length; i += PROGRESSIVE_LOAD_BATCH) {
      const batch = sortedKeys.slice(i, i + PROGRESSIVE_LOAD_BATCH)
      await Promise.all(batch.map(key => this._ensureBrickLoaded(key)))
      await this._yieldToMainThread()
    }
  }

  async _ensureBrickLoaded(key) {
    if (!this.bricks.has(key)) {
      const parsed = this.parseBrickKey(key)
      await this.loadBrickToRam(key, parsed.bx, parsed.by, parsed.bz, parsed.lod)
      await this.loadBrickToGpu(key)
    }
    return this.bricks.get(key)
  }

  getNeighborBricks(bx, by, bz, radius = PRELOAD_NEIGHBOR_RADIUS) {
    const neighbors = []
    for (let dz = -radius; dz <= radius; dz++) {
      for (let dy = -radius; dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
          if (dx === 0 && dy === 0 && dz === 0) continue
          const nx = bx + dx
          const ny = by + dy
          const nz = bz + dz
          if (nx >= 0 && nx < this.gridSize.x &&
              ny >= 0 && ny < this.gridSize.y &&
              nz >= 0 && nz < this.gridSize.z) {
            neighbors.push({ bx: nx, by: ny, bz: nz, key: this.createBrickKey(nx, ny, nz) })
          }
        }
      }
    }
    return neighbors
  }

  _sortByDistanceToCenter(keys) {
    const cx = this.gridSize.x / 2
    const cy = this.gridSize.y / 2
    const cz = this.gridSize.z / 2
    
    return [...keys].sort((a, b) => {
      const pa = this.parseBrickKey(a)
      const pb = this.parseBrickKey(b)
      const distA = Math.sqrt((pa.bx - cx) ** 2 + (pa.by - cy) ** 2 + (pa.bz - cz) ** 2)
      const distB = Math.sqrt((pb.bx - cx) ** 2 + (pb.by - cy) ** 2 + (pb.bz - cz) ** 2)
      return distA - distB
    })
  }

  computeVisibleBricks(camera) {
    this.visibleBricks.clear()
    const frustum = new THREE.Frustum()
    const projScreenMatrix = new THREE.Matrix4()
    projScreenMatrix.multiplyMatrices(
      camera.projectionMatrix,
      camera.matrixWorldInverse
    )
    frustum.setFromProjectionMatrix(projScreenMatrix)

    const bs = this.brickSize
    const gs = this.gridSize
    const dims = this.volumeDimensions

    const toPreload = []

    for (let bz = 0; bz < gs.z; bz++) {
      for (let by = 0; by < gs.y; by++) {
        for (let bx = 0; bx < gs.x; bx++) {
          const key = this.createBrickKey(bx, by, bz)
          
          if (this.emptyBricks.has(key)) continue

          const brickIdx = bz * gs.y * gs.x + by * gs.x + bx
          if (this.hierarchyMax && this.hierarchyMax[brickIdx] <= 0.001) continue

          const bounds = this._getBrickBounds(bx, by, bz, dims, bs)

          if (frustum.intersectsBox(bounds)) {
            this.visibleBricks.add(key)
            
            const neighbors = this.getNeighborBricks(bx, by, bz)
            for (const n of neighbors) {
              if (!this.visibleBricks.has(n.key) && !this.emptyBricks.has(n.key)) {
                toPreload.push(n.key)
              }
            }
          }
        }
      }
    }

    this._schedulePreload([...new Set(toPreload)])

    return this.visibleBricks
  }

  _getBrickBounds(bx, by, bz, dims, bs) {
    const min = new THREE.Vector3(
      (bx * bs) / dims.x - 0.5,
      (by * bs) / dims.y - 0.5,
      (bz * bs) / dims.z - 0.5
    )
    const max = new THREE.Vector3(
      Math.min((bx + 1) * bs, dims.x) / dims.x - 0.5,
      Math.min((by + 1) * bs, dims.y) / dims.y - 0.5,
      Math.min((bz + 1) * bs, dims.z) / dims.z - 0.5
    )
    return new THREE.Box3(min, max)
  }

  async _schedulePreload(keys) {
    const toLoad = keys.filter(k => !this.bricks.has(k) && !this.loadingBricks.has(k))
    
    if (toLoad.length === 0) return

    toLoad.sort((a, b) => {
      const pa = this.parseBrickKey(a)
      const pb = this.parseBrickKey(b)
      const aVisible = this.visibleBricks.has(a) ? 0 : 1
      const bVisible = this.visibleBricks.has(b) ? 0 : 1
      return aVisible - bVisible
    })

    for (const key of toLoad.slice(0, 16)) {
      const parsed = this.parseBrickKey(key)
      this.loadBrickToRam(key, parsed.bx, parsed.by, parsed.bz, parsed.lod)
    }
  }

  unloadBrick(key) {
    const brick = this.bricks.get(key)
    if (brick) {
      brick.texture.dispose()
      this.bricks.delete(key)
      const lruIdx = this.lruCache.indexOf(key)
      if (lruIdx >= 0) this.lruCache.splice(lruIdx, 1)
    }
  }

  _touchLRU(key) {
    const idx = this.lruCache.indexOf(key)
    if (idx >= 0) this.lruCache.splice(idx, 1)
    this.lruCache.push(key)
  }

  _touchRamLRU(key) {
    const idx = this.ramLruCache.indexOf(key)
    if (idx >= 0) this.ramLruCache.splice(idx, 1)
    this.ramLruCache.push(key)
  }

  _evictLRU() {
    while (this.bricks.size >= MAX_BRICKS_IN_GPU && this.lruCache.length > 0) {
      const oldestKey = this.lruCache.shift()
      if (this.visibleBricks.has(oldestKey)) continue
      this.unloadBrick(oldestKey)
      break
    }
  }

  _evictRamLRU() {
    while (this.ramCache.size >= MAX_BRICKS_IN_RAM && this.ramLruCache.length > 0) {
      const oldestKey = this.ramLruCache.shift()
      if (this.bricks.has(oldestKey) || this.loadingBricks.has(oldestKey)) continue
      this.ramCache.delete(oldestKey)
      break
    }
  }

  _yieldToMainThread() {
    return new Promise(resolve => setTimeout(resolve, 0))
  }

  isBrickLoaded(key) {
    return this.bricks.has(key)
  }

  isBrickInRam(key) {
    return this.ramCache.has(key)
  }

  getBrick(bx, by, bz, lod = 0) {
    const key = this.createBrickKey(bx, by, bz, lod)
    const brick = this.bricks.get(key)
    if (brick) {
      brick.lastUsed = performance.now()
      this._touchLRU(key)
    }
    return brick
  }

  getBrickWorldBounds(bx, by, bz, lod = 0) {
    const scaleFactor = Math.pow(2, lod)
    const bs = this.brickSize * scaleFactor
    const dims = this.volumeDimensions
    
    return {
      min: new THREE.Vector3(
        (bx * bs) / dims.x - 0.5,
        (by * bs) / dims.y - 0.5,
        (bz * bs) / dims.z - 0.5
      ),
      max: new THREE.Vector3(
        Math.min((bx + 1) * bs, dims.x) / dims.x - 0.5,
        Math.min((by + 1) * bs, dims.y) / dims.y - 0.5,
        Math.min((bz + 1) * bs, dims.z) / dims.z - 0.5
      )
    }
  }

  setLODLevel(level) {
    this.lodLevel = Math.max(0, Math.min(3, level))
  }

  getStats() {
    return {
      gpuLoaded: this.bricks.size,
      ramLoaded: this.ramCache.size,
      visible: this.visibleBricks.size,
      loading: this.loadingBricks.size,
      totalGrid: this.gridSize.x * this.gridSize.y * this.gridSize.z,
      empty: this.emptyBricks.size,
      maxGpu: MAX_BRICKS_IN_GPU,
      maxRam: MAX_BRICKS_IN_RAM
    }
  }

  dispose() {
    for (const [key, brick] of this.bricks) {
      brick.texture.dispose()
    }
    this.bricks.clear()
    this.ramCache.clear()
    this.lruCache = []
    this.ramLruCache = []
    this.visibleBricks.clear()
    this.loadingBricks.clear()
    this.preloadQueue = []
  }
}
