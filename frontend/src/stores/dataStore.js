import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { AnnotationCRDT } from '../utils/AnnotationCRDT'

export const useDataStore = defineStore('data', () => {
  const volumeData = ref(null)
  const dataDimensions = ref({ x: 0, y: 0, z: 0 })
  const wcsInfo = ref(null)
  const sources = ref([])
  const selectedSource = ref(null)
  const currentSpectrum = ref(null)
  const isLoading = ref(false)
  const error = ref(null)
  const conflictEvents = ref([])

  let crdt = null
  const userId = crypto.randomUUID()

  const transferFunction = ref({
    r: [{ pos: 0, val: 0 }, { pos: 0.5, val: 0.5 }, { pos: 1, val: 1 }],
    g: [{ pos: 0, val: 0 }, { pos: 0.5, val: 0.5 }, { pos: 1, val: 1 }],
    b: [{ pos: 0, val: 0 }, { pos: 0.5, val: 0.5 }, { pos: 1, val: 1 }],
    a: [{ pos: 0, val: 0 }, { pos: 0.3, val: 0.1 }, { pos: 0.7, val: 0.3 }, { pos: 1, val: 0.8 }]
  })

  const renderSettings = ref({
    sampleRate: 0.5,
    brightness: 1.0,
    density: 1.0,
    threshold: 0.05,
    channelMix: { r: 0, g: 1, b: 2 }
  })

  const viewState = ref({
    cameraPosition: { x: 0, y: 0, z: 3 },
    rotation: { x: 0, y: 0, z: 0 },
    zoom: 1
  })

  function initCRDT(cubeId) {
    if (crdt) {
      crdt.disconnect()
    }

    crdt = new AnnotationCRDT(cubeId, userId)

    crdt.onRemoteAdd = (source) => {
      const existing = sources.value.find(s => s.id === source.id)
      if (!existing) {
        sources.value.push(source)
      }
    }

    crdt.onRemoteUpdate = (source) => {
      const idx = sources.value.findIndex(s => s.id === source.id)
      if (idx >= 0) {
        sources.value[idx] = source
      }
    }

    crdt.onRemoteDelete = (id) => {
      const idx = sources.value.findIndex(s => s.id === id)
      if (idx >= 0) {
        sources.value.splice(idx, 1)
      }
    }

    crdt.onConflict = (conflict) => {
      conflictEvents.value.push({
        ...conflict,
        timestamp: new Date().toISOString()
      })
      syncSourcesFromCRDT()
    }

    crdt.connect('ws://localhost:8080/ws')
  }

  function syncSourcesFromCRDT() {
    if (!crdt) return
    sources.value = crdt.getAllSources()
  }

  async function loadCubeData(cubeId) {
    isLoading.value = true
    error.value = null
    try {
      const response = await fetch(`/api/cube/${cubeId}`)
      const data = await response.json()
      volumeData.value = data.data
      dataDimensions.value = data.dimensions
      wcsInfo.value = data.wcs
      sources.value = data.sources || []

      initCRDT(cubeId)
      for (const source of sources.value) {
        crdt.addSource(source)
      }
    } catch (e) {
      error.value = e.message
    } finally {
      isLoading.value = false
    }
  }

  async function loadSpectrum(x, y, z) {
    try {
      const response = await fetch(`/api/spectrum?x=${x}&y=${y}&z=${z}`)
      currentSpectrum.value = await response.json()
      return currentSpectrum.value
    } catch (e) {
      error.value = e.message
      return null
    }
  }

  async function addSource(source) {
    try {
      let crdtResult = null
      if (crdt) {
        crdtResult = crdt.addSource(source)
        
        if (crdtResult.status === 'rejected') {
          error.value = '该位置附近已存在标记，操作被拒绝（空间去重）'
          return null
        }
        
        if (crdtResult.status === 'merged') {
          syncSourcesFromCRDT()
          const mergedSource = crdt.getSourceById(crdtResult.id)
          if (mergedSource) {
            try {
              await fetch(`/api/sources`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  ...mergedSource,
                  cube_id: 'default',
                  status: 'merged'
                })
              })
            } catch (e) {
              console.warn('Failed to sync merged source to server:', e)
            }
          }
          return crdtResult
        }
      }

      const response = await fetch('/api/sources', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...source,
          cube_id: 'default',
          userId: userId
        })
      })
      const newSource = await response.json()
      
      if (!crdt && newSource) {
        sources.value.push(newSource)
      } else if (crdt) {
        syncSourcesFromCRDT()
      }
      
      return newSource
    } catch (e) {
      error.value = e.message
      return null
    }
  }

  async function updateSource(id, updates) {
    if (crdt) {
      crdt.updateSource(id, updates)
      syncSourcesFromCRDT()
    }
    
    try {
      await fetch(`/api/sources/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      })
    } catch (e) {
      error.value = e.message
    }
  }

  async function deleteSource(id) {
    if (crdt) {
      crdt.deleteSource(id)
      syncSourcesFromCRDT()
    } else {
      const idx = sources.value.findIndex(s => s.id === id)
      if (idx >= 0) {
        sources.value.splice(idx, 1)
      }
    }
    
    try {
      await fetch(`/api/sources/${id}`, { method: 'DELETE' })
    } catch (e) {
      error.value = e.message
    }
  }

  function updateTransferFunction(channel, points) {
    transferFunction.value[channel] = points
  }

  function updateRenderSettings(settings) {
    Object.assign(renderSettings.value, settings)
  }

  return {
    volumeData,
    dataDimensions,
    wcsInfo,
    sources,
    selectedSource,
    currentSpectrum,
    isLoading,
    error,
    conflictEvents,
    transferFunction,
    renderSettings,
    viewState,
    loadCubeData,
    loadSpectrum,
    addSource,
    updateSource,
    deleteSource,
    updateTransferFunction,
    updateRenderSettings,
    initCRDT
  }
})
