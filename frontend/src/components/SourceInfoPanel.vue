<template>
  <div class="info-panel">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
      <span style="font-weight: 600;">⭐ {{ source.name }}</span>
      <button @click="$emit('close')" style="background: none; border: none; color: #aaa; cursor: pointer; font-size: 18px;">×</button>
    </div>
    
    <div class="info-row">
      <span class="info-label">类型</span>
      <span class="info-value">{{ source.type }}</span>
    </div>
    
    <div class="info-row">
      <span class="info-label">红移 z</span>
      <span class="info-value">{{ source.redshift?.toFixed(4) || '0.0000' }}</span>
    </div>
    
    <div class="info-row">
      <span class="info-label">位置 X</span>
      <span class="info-value coords-display">{{ source.position?.x?.toFixed(3) || '0.000' }}</span>
    </div>
    
    <div class="info-row">
      <span class="info-label">位置 Y</span>
      <span class="info-value coords-display">{{ source.position?.y?.toFixed(3) || '0.000' }}</span>
    </div>
    
    <div class="info-row">
      <span class="info-label">位置 Z</span>
      <span class="info-value coords-display">{{ source.position?.z?.toFixed(3) || '0.000' }}</span>
    </div>
    
    <div class="info-row">
      <span class="info-label">视星等</span>
      <span class="info-value">{{ source.magnitude?.toFixed(2) || '--' }}</span>
    </div>
    
    <div class="info-row">
      <span class="info-label">信噪比</span>
      <span class="info-value">{{ source.snr?.toFixed(1) || '--' }}</span>
    </div>
    
    <div style="margin-top: 12px;">
      <div style="font-size: 12px; color: #888; margin-bottom: 8px;">光谱特征</div>
      <canvas ref="miniSpectrum" style="width: 100%; height: 60px; background: #000; border-radius: 4px;"></canvas>
    </div>
    
    <div style="margin-top: 12px; display: flex; gap: 8px;">
      <button class="btn btn-secondary" style="flex: 1;" @click="viewSpectrum">查看光谱</button>
      <button class="btn btn-primary" style="flex: 1;" @click="editSource">编辑</button>
    </div>
    
    <div style="margin-top: 12px;">
      <div style="font-size: 12px; color: #888; margin-bottom: 8px;">备注</div>
      <textarea 
        v-model="source.notes" 
        style="width: 100%; height: 60px; background: #000; border: 1px solid #3d5a80; border-radius: 4px; color: #fff; padding: 8px; font-size: 12px; resize: none;"
        placeholder="添加备注..."
      ></textarea>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'

const props = defineProps({
  source: {
    type: Object,
    required: true
  }
})

defineEmits(['close'])

const miniSpectrum = ref(null)

onMounted(() => {
  drawMiniSpectrum()
})

watch(() => props.source, () => {
  drawMiniSpectrum()
})

function drawMiniSpectrum() {
  const canvas = miniSpectrum.value
  if (!canvas) return
  
  const ctx = canvas.getContext('2d')
  const rect = canvas.getBoundingClientRect()
  canvas.width = rect.width * window.devicePixelRatio
  canvas.height = rect.height * window.devicePixelRatio
  ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
  
  const width = rect.width
  const height = rect.height
  
  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, width, height)
  
  const points = generateSpectrumData(50)
  
  ctx.beginPath()
  points.forEach((p, i) => {
    const x = (i / (points.length - 1)) * width
    const y = height - p * height * 0.8 - height * 0.1
    if (i === 0) {
      ctx.moveTo(x, y)
    } else {
      ctx.lineTo(x, y)
    }
  })
  ctx.strokeStyle = '#4ecdc4'
  ctx.lineWidth = 1.5
  ctx.stroke()
}

function generateSpectrumData(n) {
  const data = []
  for (let i = 0; i < n; i++) {
    const x = i / (n - 1)
    const peak1 = Math.exp(-((x - 0.35) ** 2) / 0.005) * 0.9
    const peak2 = Math.exp(-((x - 0.6) ** 2) / 0.01) * 0.6
    const noise = (Math.random() - 0.5) * 0.05
    data.push(Math.max(0.1, Math.min(1, peak1 + peak2 + noise)))
  }
  return data
}

function viewSpectrum() {
  console.log('查看完整光谱:', props.source.name)
}

function editSource() {
  console.log('编辑源:', props.source.name)
}
</script>

<style scoped>
.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0;
  border-bottom: 1px solid rgba(61, 90, 128, 0.3);
}

.info-label {
  font-size: 12px;
  color: #888;
}

.info-value {
  font-size: 12px;
  font-family: monospace;
}
</style>
