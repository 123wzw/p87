<template>
  <div class="spectrum-popup">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
      <span style="font-weight: 600; font-size: 13px;">📈 光谱剖面 - {{ position }}</span>
      <button @click="$emit('close')" style="background: none; border: none; color: #aaa; cursor: pointer; font-size: 18px;">×</button>
    </div>
    <div style="height: calc(100% - 30px); position: relative;">
      <canvas ref="chartCanvas" style="width: 100%; height: 100%;"></canvas>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'

const props = defineProps({
  data: Object,
  position: {
    type: String,
    default: '0, 0, 0'
  }
})

defineEmits(['close'])

const chartCanvas = ref(null)

onMounted(() => {
  drawChart()
})

watch(() => props.data, () => {
  drawChart()
})

function drawChart() {
  const canvas = chartCanvas.value
  if (!canvas) return
  
  const ctx = canvas.getContext('2d')
  const rect = canvas.getBoundingClientRect()
  canvas.width = rect.width * window.devicePixelRatio
  canvas.height = rect.height * window.devicePixelRatio
  ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
  
  const width = rect.width
  const height = rect.height
  const padding = { top: 20, right: 20, bottom: 30, left: 50 }
  
  ctx.fillStyle = 'transparent'
  ctx.fillRect(0, 0, width, height)
  
  ctx.strokeStyle = '#333'
  ctx.lineWidth = 1
  ctx.strokeRect(padding.left, padding.top, width - padding.left - padding.right, height - padding.top - padding.bottom)
  
  ctx.strokeStyle = '#2a2a2a'
  for (let i = 0; i <= 4; i++) {
    const x = padding.left + (width - padding.left - padding.right) * (i / 4)
    const y = padding.top + (height - padding.top - padding.bottom) * (i / 4)
    ctx.beginPath()
    ctx.moveTo(x, padding.top)
    ctx.lineTo(x, height - padding.bottom)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(padding.left, y)
    ctx.lineTo(width - padding.right, y)
    ctx.stroke()
  }
  
  const points = generateSpectrumData(100)
  
  const xScale = (v) => padding.left + v * (width - padding.left - padding.right)
  const yScale = (v) => height - padding.bottom - v * (height - padding.top - padding.bottom)
  
  const gradient = ctx.createLinearGradient(0, padding.top, 0, height - padding.bottom)
  gradient.addColorStop(0, 'rgba(233, 69, 96, 0.5)')
  gradient.addColorStop(1, 'rgba(233, 69, 96, 0.1)')
  
  ctx.beginPath()
  ctx.moveTo(xScale(0), yScale(0))
  points.forEach((p, i) => {
    ctx.lineTo(xScale(i / (points.length - 1)), yScale(p))
  })
  ctx.lineTo(xScale(1), yScale(0))
  ctx.closePath()
  ctx.fillStyle = gradient
  ctx.fill()
  
  ctx.beginPath()
  points.forEach((p, i) => {
    const x = xScale(i / (points.length - 1))
    const y = yScale(p)
    if (i === 0) {
      ctx.moveTo(x, y)
    } else {
      ctx.lineTo(x, y)
    }
  })
  ctx.strokeStyle = '#e94560'
  ctx.lineWidth = 2
  ctx.stroke()
  
  ctx.fillStyle = '#888'
  ctx.font = '10px monospace'
  ctx.textAlign = 'center'
  for (let i = 0; i <= 4; i++) {
    const x = padding.left + (width - padding.left - padding.right) * (i / 4)
    ctx.fillText(`${(i * 25).toFixed(0)}`, x, height - 10)
  }
  
  ctx.textAlign = 'right'
  for (let i = 0; i <= 4; i++) {
    const y = padding.top + (height - padding.top - padding.bottom) * (i / 4)
    ctx.fillText(`${((4 - i) * 0.25).toFixed(2)}`, padding.left - 5, y + 3)
  }
  
  ctx.fillStyle = '#aaa'
  ctx.font = '11px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('波长通道 (λ)', width / 2, height - 5)
  
  ctx.save()
  ctx.translate(15, height / 2)
  ctx.rotate(-Math.PI / 2)
  ctx.fillText('相对强度', 0, 0)
  ctx.restore()
}

function generateSpectrumData(n) {
  const data = []
  for (let i = 0; i < n; i++) {
    const x = i / (n - 1)
    const peak1 = Math.exp(-((x - 0.3) ** 2) / 0.01) * 0.8
    const peak2 = Math.exp(-((x - 0.55) ** 2) / 0.02) * 0.5
    const peak3 = Math.exp(-((x - 0.8) ** 2) / 0.005) * 0.6
    const noise = (Math.random() - 0.5) * 0.05
    data.push(Math.max(0, Math.min(1, peak1 + peak2 + peak3 + noise)))
  }
  return data
}
</script>
