<template>
  <div class="sidebar">
    <div class="panel">
      <div class="panel-title">📊 数据加载</div>
      <select class="data-select" v-model="selectedCube">
        <option value="">选择数据立方体...</option>
        <option value="cube1">M81 星系团 - HI 波段</option>
        <option value="cube2">Orion 星云 - CO 波段</option>
        <option value="cube3">模拟数据立方体</option>
      </select>
      <button class="btn btn-primary" style="width: 100%; margin-top: 8px;" @click="loadData">
        {{ store.isLoading ? '加载中...' : '加载数据' }}
      </button>
    </div>

    <div class="panel">
      <div class="panel-title">🎨 渲染设置</div>
      
      <div class="slider-container">
        <div class="slider-label">
          <span>采样率</span>
          <span>{{ store.renderSettings.sampleRate.toFixed(2) }}</span>
        </div>
        <input type="range" v-model.number="store.renderSettings.sampleRate" min="0.1" max="2" step="0.1">
      </div>

      <div class="slider-container">
        <div class="slider-label">
          <span>亮度</span>
          <span>{{ store.renderSettings.brightness.toFixed(2) }}</span>
        </div>
        <input type="range" v-model.number="store.renderSettings.brightness" min="0.1" max="3" step="0.1">
      </div>

      <div class="slider-container">
        <div class="slider-label">
          <span>密度</span>
          <span>{{ store.renderSettings.density.toFixed(2) }}</span>
        </div>
        <input type="range" v-model.number="store.renderSettings.density" min="0.1" max="2" step="0.1">
      </div>

      <div class="slider-container">
        <div class="slider-label">
          <span>阈值</span>
          <span>{{ store.renderSettings.threshold.toFixed(3) }}</span>
        </div>
        <input type="range" v-model.number="store.renderSettings.threshold" min="0" max="0.5" step="0.01">
      </div>
    </div>

    <div class="panel">
      <div class="panel-title">🌈 传输函数</div>
      <div class="channel-selector">
        <button 
          class="channel-btn red" 
          :class="{ active: activeChannel === 'r' }"
          @click="activeChannel = 'r'"
        >R</button>
        <button 
          class="channel-btn green" 
          :class="{ active: activeChannel === 'g' }"
          @click="activeChannel = 'g'"
        >G</button>
        <button 
          class="channel-btn blue" 
          :class="{ active: activeChannel === 'b' }"
          @click="activeChannel = 'b'"
        >B</button>
        <button 
          class="channel-btn" 
          :class="{ active: activeChannel === 'a' }"
          @click="activeChannel = 'a'"
        >α</button>
      </div>
      <div class="tf-editor">
        <canvas ref="tfCanvas" class="tf-canvas" @mousedown="onTFMouseDown" @mousemove="onTFMouseMove" @mouseup="onTFMouseUp"></canvas>
      </div>
    </div>

    <div class="panel">
      <div class="panel-title">🔭 RGB 通道混合</div>
      <div class="slider-container">
        <div class="slider-label">
          <span style="color: #ff6b6b">红通道波段</span>
          <span>{{ store.renderSettings.channelMix.r }}</span>
        </div>
        <input type="range" v-model.number="store.renderSettings.channelMix.r" min="0" max="2" step="1">
      </div>
      <div class="slider-container">
        <div class="slider-label">
          <span style="color: #4ecdc4">绿通道波段</span>
          <span>{{ store.renderSettings.channelMix.g }}</span>
        </div>
        <input type="range" v-model.number="store.renderSettings.channelMix.g" min="0" max="2" step="1">
      </div>
      <div class="slider-container">
        <div class="slider-label">
          <span style="color: #45b7d1">蓝通道波段</span>
          <span>{{ store.renderSettings.channelMix.b }}</span>
        </div>
        <input type="range" v-model.number="store.renderSettings.channelMix.b" min="0" max="2" step="1">
      </div>
    </div>

    <div class="panel">
      <div class="panel-title">⭐ 源目标列表 ({{ store.sources.length }})</div>
      <div class="source-list">
        <div 
          v-for="source in store.sources" 
          :key="source.id || source.name"
          class="source-item"
          @click="selectSource(source)"
        >
          <span class="source-name">{{ source.name }}</span>
          <span class="source-type">{{ source.type }}</span>
        </div>
        <div v-if="store.sources.length === 0" style="color: #888; font-size: 12px;">
          暂无标记源，在 3D 视图中点击添加
        </div>
      </div>
      <button class="btn btn-secondary" style="width: 100%; margin-top: 8px;" @click="exportSources">
        导出 VO Table
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useDataStore } from '../stores/dataStore'

const store = useDataStore()
const selectedCube = ref('')
const activeChannel = ref('a')
const tfCanvas = ref(null)
const isDragging = ref(false)
const dragIndex = ref(-1)

onMounted(() => {
  drawTransferFunction()
})

watch(() => store.transferFunction, () => {
  drawTransferFunction()
}, { deep: true })

watch(activeChannel, () => {
  drawTransferFunction()
})

function drawTransferFunction() {
  const canvas = tfCanvas.value
  if (!canvas) return
  
  const ctx = canvas.getContext('2d')
  const rect = canvas.getBoundingClientRect()
  canvas.width = rect.width * window.devicePixelRatio
  canvas.height = rect.height * window.devicePixelRatio
  ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
  
  const width = rect.width
  const height = rect.height
  const padding = 10
  
  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, width, height)
  
  ctx.strokeStyle = '#333'
  ctx.lineWidth = 1
  for (let i = 0; i <= 4; i++) {
    const y = padding + (height - 2 * padding) * (i / 4)
    ctx.beginPath()
    ctx.moveTo(padding, y)
    ctx.lineTo(width - padding, y)
    ctx.stroke()
  }
  
  const points = store.transferFunction[activeChannel.value]
  
  const gradient = ctx.createLinearGradient(padding, 0, width - padding, 0)
  if (activeChannel.value === 'r') {
    gradient.addColorStop(0, '#000')
    gradient.addColorStop(1, '#ff6b6b')
  } else if (activeChannel.value === 'g') {
    gradient.addColorStop(0, '#000')
    gradient.addColorStop(1, '#4ecdc4')
  } else if (activeChannel.value === 'b') {
    gradient.addColorStop(0, '#000')
    gradient.addColorStop(1, '#45b7d1')
  } else {
    gradient.addColorStop(0, '#333')
    gradient.addColorStop(1, '#fff')
  }
  
  ctx.fillStyle = gradient
  ctx.fillRect(padding, height - padding, width - 2 * padding, 4)
  
  ctx.strokeStyle = activeChannel.value === 'r' ? '#ff6b6b' : 
                    activeChannel.value === 'g' ? '#4ecdc4' :
                    activeChannel.value === 'b' ? '#45b7d1' : '#fff'
  ctx.lineWidth = 2
  ctx.beginPath()
  
  points.forEach((p, i) => {
    const x = padding + p.pos * (width - 2 * padding)
    const y = height - padding - p.val * (height - 2 * padding)
    if (i === 0) {
      ctx.moveTo(x, y)
    } else {
      ctx.lineTo(x, y)
    }
  })
  ctx.stroke()
  
  points.forEach((p, i) => {
    const x = padding + p.pos * (width - 2 * padding)
    const y = height - padding - p.val * (height - 2 * padding)
    
    ctx.beginPath()
    ctx.arc(x, y, 6, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(233, 69, 96, 0.8)'
    ctx.fill()
    ctx.strokeStyle = '#fff'
    ctx.lineWidth = 1
    ctx.stroke()
  })
}

function onTFMouseDown(event) {
  const rect = tfCanvas.value.getBoundingClientRect()
  const x = event.clientX - rect.left
  const y = event.clientY - rect.top
  
  const points = store.transferFunction[activeChannel.value]
  const padding = 10
  const width = rect.width
  const height = rect.height
  
  for (let i = 0; i < points.length; i++) {
    const px = padding + points[i].pos * (width - 2 * padding)
    const py = height - padding - points[i].val * (height - 2 * padding)
    const dist = Math.sqrt((x - px) ** 2 + (y - py) ** 2)
    
    if (dist < 15) {
      isDragging.value = true
      dragIndex.value = i
      return
    }
  }
}

function onTFMouseMove(event) {
  if (!isDragging.value || dragIndex.value < 0) return
  
  const rect = tfCanvas.value.getBoundingClientRect()
  const x = Math.max(0, Math.min(1, (event.clientX - rect.left - 10) / (rect.width - 20)))
  const y = Math.max(0, Math.min(1, 1 - (event.clientY - rect.top - 10) / (rect.height - 20)))
  
  const points = [...store.transferFunction[activeChannel.value]]
  points[dragIndex.value] = { pos: x, val: y }
  
  if (dragIndex.value > 0) {
    points[dragIndex.value].pos = Math.max(points[dragIndex.value - 1].pos + 0.01, x)
  }
  if (dragIndex.value < points.length - 1) {
    points[dragIndex.value].pos = Math.min(points[dragIndex.value + 1].pos - 0.01, points[dragIndex.value].pos)
  }
  
  store.updateTransferFunction(activeChannel.value, points)
}

function onTFMouseUp() {
  isDragging.value = false
  dragIndex.value = -1
}

function loadData() {
  if (selectedCube.value) {
    store.loadCubeData(selectedCube.value)
  }
}

function selectSource(source) {
  store.selectedSource = source
}

function exportSources() {
  console.log('导出源目标列表...')
}
</script>

<style scoped>
.data-select {
  width: 100%;
  padding: 8px;
  background: var(--primary-color);
  border: 1px solid var(--border-color);
  border-radius: 4px;
  color: white;
  font-size: 13px;
}

.source-list {
  max-height: 150px;
  overflow-y: auto;
}

.source-item {
  padding: 8px;
  background: var(--primary-color);
  border-radius: 4px;
  margin-bottom: 4px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.source-item:hover {
  background: var(--border-color);
}

.source-name {
  font-size: 13px;
  font-weight: 500;
}

.source-type {
  font-size: 11px;
  color: #aaa;
  background: rgba(0,0,0,0.3);
  padding: 2px 6px;
  border-radius: 3px;
}
</style>
