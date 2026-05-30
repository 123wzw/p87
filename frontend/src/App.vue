<template>
  <div class="app-container">
    <Sidebar />
    <div class="main-content">
      <Viewer3D />
      <SpectrumPopup v-if="showSpectrum" :data="spectrumData" @close="showSpectrum = false" />
      <SourceInfoPanel v-if="selectedSource" :source="selectedSource" @close="selectedSource = null" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useDataStore } from './stores/dataStore'
import Sidebar from './components/Sidebar.vue'
import Viewer3D from './components/Viewer3D.vue'
import SpectrumPopup from './components/SpectrumPopup.vue'
import SourceInfoPanel from './components/SourceInfoPanel.vue'

const store = useDataStore()
const showSpectrum = ref(false)
const spectrumData = ref(null)
const selectedSource = ref(null)
</script>
