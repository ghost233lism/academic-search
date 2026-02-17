<template>
  <div ref="el" class="chart"></div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import * as echarts from 'echarts'

const props = defineProps({ option: { type: Object, required: true } })
const el = ref(null)
let chart

function render(){
  if (!chart && el.value) chart = echarts.init(el.value)
  chart && chart.setOption(props.option, true)
}

function onResize(){ chart && chart.resize() }

onMounted(() => {
  render()
  window.addEventListener('resize', onResize)
})

watch(() => props.option, () => render(), { deep: true })

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize)
  chart && chart.dispose()
  chart = null
})
</script>

<style scoped>
.chart{ width: 100%; height: 320px; }
</style>
