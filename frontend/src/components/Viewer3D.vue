<template>
  <div class="canvas-container" ref="containerRef">
    <canvas ref="canvasRef" id="three-canvas"></canvas>
    <div class="toolbar">
      <button class="btn btn-primary" @click="resetView">重置视角</button>
      <button class="btn btn-secondary" @click="toggleAutoRotate">自动旋转</button>
      <button class="btn btn-secondary" @click="addSourceMode = !addSourceMode">
        {{ addSourceMode ? '取消标记' : '添加源' }}
      </button>
    </div>
    <div class="status-bar">
      <span>坐标: {{ mouseCoords }}</span>
      <span style="margin-left: 20px;">强度: {{ currentIntensity }}</span>
      <span style="margin-left: 20px;">帧率: {{ fps }} FPS</span>
      <span style="margin-left: 20px;">砖块: {{ loadedBrickCount }}/{{ totalBrickCount }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { useDataStore } from '../stores/dataStore'
import { VolumeBrickManager } from '../utils/VolumeBrickManager'
import vertexShader from '../shaders/volumeVertex.glsl'
import fragmentShader from '../shaders/volumeFragment.glsl'

const store = useDataStore()
const containerRef = ref(null)
const canvasRef = ref(null)
const mouseCoords = ref('0, 0, 0')
const currentIntensity = ref('0.000')
const fps = ref(0)
const addSourceMode = ref(false)
const loadedBrickCount = ref(0)
const totalBrickCount = ref(0)

let scene, camera, renderer, controls
let animationId
let frameCount = 0
let lastTime = performance.now()
let raycaster, mouse
let brickManager
let brickMeshes = new Map()
let transferTexture
let volumeData = null
let volumeDimensions = { x: 0, y: 0, z: 0 }

onMounted(() => {
  initThree()
  generateTestData()
  animate()
})

onUnmounted(() => {
  if (animationId) cancelAnimationFrame(animationId)
  if (brickManager) brickManager.dispose()
  for (const [, mesh] of brickMeshes) {
    mesh.geometry.dispose()
    mesh.material.dispose()
  }
  if (renderer) renderer.dispose()
})

function initThree() {
  scene = new THREE.Scene()
  scene.background = new THREE.Color(0x000000)

  const { clientWidth, clientHeight } = containerRef.value
  
  camera = new THREE.PerspectiveCamera(60, clientWidth / clientHeight, 0.1, 1000)
  camera.position.set(2, 2, 2)

  renderer = new THREE.WebGLRenderer({
    canvas: canvasRef.value,
    antialias: true,
    alpha: true
  })
  renderer.setSize(clientWidth, clientHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.dampingFactor = 0.05

  raycaster = new THREE.Raycaster()
  mouse = new THREE.Vector2()

  brickManager = new VolumeBrickManager(renderer)

  addCoordinateAxes()
  addBoundingBox()

  transferTexture = createTransferFunctionTexture()

  window.addEventListener('resize', onResize)
  renderer.domElement.addEventListener('mousemove', onMouseMove)
  renderer.domElement.addEventListener('click', onClick)
}

function addCoordinateAxes() {
  const axesHelper = new THREE.AxesHelper(1.5)
  scene.add(axesHelper)
}

function addBoundingBox() {
  const geometry = new THREE.BoxGeometry(1, 1, 1)
  const edges = new THREE.EdgesGeometry(geometry)
  const line = new THREE.LineSegments(
    edges,
    new THREE.LineBasicMaterial({ color: 0x3d5a80, opacity: 0.5, transparent: true })
  )
  scene.add(line)
}

function createTransferFunctionTexture() {
  const size = 256
  const data = new Uint8Array(size * 4)
  
  for (let i = 0; i < size; i++) {
    const t = i / (size - 1)
    const r = interpolateTF(store.transferFunction.r, t)
    const g = interpolateTF(store.transferFunction.g, t)
    const b = interpolateTF(store.transferFunction.b, t)
    const a = interpolateTF(store.transferFunction.a, t)
    data[i * 4] = Math.floor(r * 255)
    data[i * 4 + 1] = Math.floor(g * 255)
    data[i * 4 + 2] = Math.floor(b * 255)
    data[i * 4 + 3] = Math.floor(a * 255)
  }
  
  const texture = new THREE.DataTexture(data, size, 1, THREE.RGBAFormat)
  texture.needsUpdate = true
  return texture
}

function interpolateTF(points, t) {
  if (points.length < 2) return points[0]?.val || 0
  for (let i = 0; i < points.length - 1; i++) {
    if (t >= points[i].pos && t <= points[i + 1].pos) {
      const range = points[i + 1].pos - points[i].pos
      const localT = (t - points[i].pos) / range
      return points[i].val + localT * (points[i + 1].val - points[i].val)
    }
  }
  return t < points[0].pos ? points[0].val : points[points.length - 1].val
}

function generateTestData() {
  const dimensions = { x: 128, y: 128, z: 128 }
  const data = new Float32Array(dimensions.x * dimensions.y * dimensions.z)
  
  for (let z = 0; z < dimensions.z; z++) {
    for (let y = 0; y < dimensions.y; y++) {
      for (let x = 0; x < dimensions.x; x++) {
        const idx = z * dimensions.y * dimensions.x + y * dimensions.x + x
        const fx = x / (dimensions.x - 1) - 0.5
        const fy = y / (dimensions.y - 1) - 0.5
        const fz = z / (dimensions.z - 1) - 0.5
        const dist1 = Math.sqrt(fx * fx + fy * fy + fz * fz)
        const gaussian1 = Math.exp(-dist1 * dist1 * 20)
        const fx2 = fx + 0.2
        const fy2 = fy - 0.15
        const fz2 = fz + 0.1
        const dist2 = Math.sqrt(fx2 * fx2 + fy2 * fy2 + fz2 * fz2)
        const gaussian2 = 0.7 * Math.exp(-dist2 * dist2 * 30)
        const noise = (Math.sin(x * 0.5) * Math.sin(y * 0.3) * Math.sin(z * 0.4) + 1) * 0.05
        data[idx] = Math.min(1, Math.max(0, gaussian1 + gaussian2 + noise))
      }
    }
  }
  
  loadVolumeData(data, dimensions)
}

function loadVolumeData(data, dimensions) {
  volumeData = data
  volumeDimensions = { ...dimensions }

  for (const [, mesh] of brickMeshes) {
    scene.remove(mesh)
    mesh.geometry.dispose()
    mesh.material.dispose()
  }
  brickMeshes.clear()

  brickManager.setSourceData(data, dimensions)
  const gridInfo = brickManager.computeGrid(dimensions)
  totalBrickCount.value = gridInfo.totalBricks

  const visibleKeys = brickManager.computeVisibleBricks(camera)
  
  requestAnimationFrame(() => {
    loadVisibleBricksProgressively(visibleKeys)
  })
}

async function loadVisibleBricksProgressively(keys) {
  const sortedKeys = brickManager._sortByDistanceToCenter(Array.from(keys))
  const BATCH_SIZE = 4
  let loaded = 0

  for (let i = 0; i < sortedKeys.length; i += BATCH_SIZE) {
    const batch = sortedKeys.slice(i, i + BATCH_SIZE)
    
    await Promise.all(batch.map(async (key) => {
      const parsed = brickManager.parseBrickKey(key)
      const { bx, by, bz } = parsed
      
      if (brickManager.emptyBricks.has(key)) return
      if (brickMeshes.has(key)) return
      
      try {
        const gpuEntry = await brickManager.loadBrickToGpu(key)
        if (gpuEntry) {
          const brickBounds = brickManager.getBrickWorldBounds(bx, by, bz)
          createBrickMesh(bx, by, bz, gpuEntry.texture, brickBounds)
        }
      } catch (e) {
        console.warn('Failed to load brick', key, e)
      }
    }))
    
    loaded += batch.length
    loadedBrickCount.value = brickManager.bricks.size
    
    await new Promise(resolve => setTimeout(resolve, 16))
  }
}

function createBrickMesh(bx, by, bz, brickTexture, brickBounds) {
  const key = brickManager.createBrickKey(bx, by, bz)
  
  if (brickMeshes.has(key)) {
    const oldMesh = brickMeshes.get(key)
    scene.remove(oldMesh)
    oldMesh.geometry.dispose()
    oldMesh.material.dispose()
  }

  const size = new THREE.Vector3()
  brickBounds.max.sub(brickBounds.min)
  size.copy(brickBounds.max)

  const center = new THREE.Vector3()
  center.addVectors(brickBounds.min, brickBounds.max).multiplyScalar(0.5)

  const geometry = new THREE.BoxGeometry(size.x, size.y, size.z)

  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      uVolumeData: { value: brickTexture },
      uTransferFunc: { value: transferTexture },
      uVolumeSize: { value: new THREE.Vector3(1, 1, 1) },
      uSampleRate: { value: store.renderSettings.sampleRate },
      uBrightness: { value: store.renderSettings.brightness },
      uDensity: { value: store.renderSettings.density },
      uThreshold: { value: store.renderSettings.threshold },
      uChannelMix: { value: new THREE.Vector3(
        store.renderSettings.channelMix.r,
        store.renderSettings.channelMix.g,
        store.renderSettings.channelMix.b
      )},
      uBrickOffset: { value: brickBounds.min },
      uBrickScale: { value: new THREE.Vector3(1/size.x, 1/size.y, 1/size.z) },
      uBrickMin: { value: brickBounds.min },
      uBrickMax: { value: brickBounds.max }
    },
    transparent: true,
    side: THREE.BackSide,
    depthWrite: false
  })

  const mesh = new THREE.Mesh(geometry, material)
  mesh.position.copy(center)
  mesh.userData.brickKey = key
  mesh.userData.brickCoords = { bx, by, bz }
  scene.add(mesh)
  brickMeshes.set(key, mesh)
}

function updateVisibleBricks() {
  if (!brickManager || !camera) return

  const visibleBricks = brickManager.computeVisibleBricks(camera)

  for (const [key, mesh] of brickMeshes) {
    mesh.visible = visibleBricks.has(key)
  }

  for (const key of visibleBricks) {
    if (!brickMeshes.has(key)) {
      const parts = key.split('_')
      const bx = parseInt(parts[0])
      const by = parseInt(parts[1])
      const bz = parseInt(parts[2])

      if (!brickManager.bricks.has(key) && volumeData) {
        const brickData = brickManager.extractBrickDataUint8(
          volumeData, volumeDimensions, bx, by, bz
        )
        const texture = brickManager.createBrickTexture(brickData)
        brickManager.loadBrick(key, texture)
      }

      const brick = brickManager.bricks.get(key)
      if (brick) {
        const brickBounds = brickManager.getBrickWorldBounds(bx, by, bz)
        createBrickMesh(bx, by, bz, brick.texture, brickBounds)
      }
    }
  }

  loadedBrickCount.value = brickManager.bricks.size
}

function onResize() {
  const { clientWidth, clientHeight } = containerRef.value
  camera.aspect = clientWidth / clientHeight
  camera.updateProjectionMatrix()
  renderer.setSize(clientWidth, clientHeight)
}

function onMouseMove(event) {
  const rect = renderer.domElement.getBoundingClientRect()
  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1

  raycaster.setFromCamera(mouse, camera)

  const meshes = Array.from(brickMeshes.values()).filter(m => m.visible)
  if (meshes.length > 0) {
    const intersects = raycaster.intersectObjects(meshes)
    if (intersects.length > 0) {
      const point = intersects[0].point
      mouseCoords.value = `${(point.x + 0.5).toFixed(3)}, ${(point.y + 0.5).toFixed(3)}, ${(point.z + 0.5).toFixed(3)}`
      currentIntensity.value = '0.500'
    }
  }
}

function onClick(event) {
  if (!addSourceMode.value) return
  
  const rect = renderer.domElement.getBoundingClientRect()
  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
  
  raycaster.setFromCamera(mouse, camera)
  
  const meshes = Array.from(brickMeshes.values()).filter(m => m.visible)
  if (meshes.length > 0) {
    const intersects = raycaster.intersectObjects(meshes)
    if (intersects.length > 0) {
      const point = intersects[0].point
      store.addSource({
        position: { x: point.x + 0.5, y: point.y + 0.5, z: point.z + 0.5 },
        worldPosition: { x: point.x, y: point.y, z: point.z },
        name: `Source_${store.sources.length + 1}`,
        type: 'galaxy',
        redshift: 0.0
      })
    }
  }
}

function resetView() {
  camera.position.set(2, 2, 2)
  controls.reset()
}

function toggleAutoRotate() {
  controls.autoRotate = !controls.autoRotate
}

let frameCounter = 0

function animate() {
  animationId = requestAnimationFrame(animate)
  controls.update()

  frameCounter++
  if (frameCounter % 10 === 0) {
    updateVisibleBricks()
  }

  renderer.render(scene, camera)
  
  frameCount++
  const now = performance.now()
  if (now - lastTime >= 1000) {
    fps.value = frameCount
    frameCount = 0
    lastTime = now
  }
}

watch(() => store.transferFunction, () => {
  transferTexture = createTransferFunctionTexture()
  for (const [, mesh] of brickMeshes) {
    mesh.material.uniforms.uTransferFunc.value = transferTexture
  }
}, { deep: true })

watch(() => store.renderSettings, (newSettings) => {
  for (const [, mesh] of brickMeshes) {
    mesh.material.uniforms.uSampleRate.value = newSettings.sampleRate
    mesh.material.uniforms.uBrightness.value = newSettings.brightness
    mesh.material.uniforms.uDensity.value = newSettings.density
    mesh.material.uniforms.uThreshold.value = newSettings.threshold
  }
}, { deep: true })
</script>
