<template>
  <div class="wrap">
    <div class="chart-area">
      <section class="block">
        <div class="block-head">
          <div class="name">低空经济技术热点趋势</div>
          <el-tabs v-model="trendMode" class="tabs" @tab-change="buildTrend">
            <el-tab-pane label="折线图" name="line" />
            <el-tab-pane label="柱状图" name="bar" />
          </el-tabs>
        </div>
        <EChart :option="trendOption" />
        <div class="muted foot">示例：近一段时间内，无人机系统、eVTOL、低空通信等方向的专利热度变化。</div>
      </section>

      <section class="block">
        <div class="block-head">
          <div class="name">低空经济专利分布</div>
          <div class="muted">类型 / 技术方向</div>
        </div>
        <EChart :option="pieOption" />
        <div class="muted foot">示例：不同专利类型（发明/实用新型等）与低空经济各技术方向的大致占比。</div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import EChart from '../../components/EChart.vue'
import trends from '../../mock/hot_trends.json'
import dist from '../../mock/resource_dist.json'

const trendMode = ref('line')
const trendOption = ref({})
const pieOption = ref({})

function buildTrend(){
  const x = ['近7天-6','-5','-4','-3','-2','-1','今天']
  const series = trends.map(t => ({
    name: t.name,
    type: trendMode.value,
    data: t.value,
    smooth: trendMode.value === 'line',
  }))
  trendOption.value = {
    tooltip: { trigger: 'axis' },
    legend: { top: 6, left: 6 },
    grid: { left: 36, right: 18, top: 54, bottom: 26 },
    xAxis: { type: 'category', data: x },
    yAxis: { type: 'value' },
    series
  }
}
buildTrend()

pieOption.value = {
  tooltip: { trigger: 'item' },
  legend: { top: 6, left: 6 },
  series: [
    { name:'文献类型', type:'pie', radius: ['22%','42%'], center: ['28%','58%'], data: dist.types, label: { formatter: '{b}\n{d}%' } },
    { name:'学科领域', type:'pie', radius: ['22%','42%'], center: ['74%','58%'], data: dist.fields, label: { formatter: '{b}\n{d}%' } }
  ]
}
</script>

<style scoped lang="scss">
.wrap{ display: block; }
.chart-area{
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  align-items: start;
}
.block{
  border: none;
  border-radius: 0;
  background: transparent;
  padding: 0;
}
.block-head{ display:flex; align-items:center; justify-content: space-between; gap: 10px; margin-bottom: 6px; }
.name{ font-weight: 900; letter-spacing: .2px; }
.tabs{ margin-left:auto; }
.foot{ margin-top: 8px; font-size: 12px; }
@media (max-width: 980px){
  .chart-area{ grid-template-columns: 1fr; gap: 12px; }
}
</style>
