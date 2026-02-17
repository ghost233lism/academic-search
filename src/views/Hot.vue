<template>
  <InfoPageTemplate :icon="TrendCharts" title="热门检索" desc="展示平台高频检索主题，点击可直接触发检索，提升使用效率。">
    <div class="section-title"><div class="dot"></div><div>热门主题</div></div>
    <el-space wrap>
      <el-button v-for="k in keys" :key="k" @click="go(k)" type="primary" plain>{{ k }}</el-button>
    </el-space>

    <div style="margin-top:14px;">
      <div class="section-title"><div class="dot"></div><div>说明</div></div>
      <ul>
        <li>热门主题通常来自：检索频次、收藏/下载、引用增长、学科热点讨论等信号。</li>
        <li>可扩展：按学科过滤、按时间窗口切换、热点原因解释（关键词/代表论文）。</li>
      </ul>
    </div>
  </InfoPageTemplate>
</template>

<script setup>
import InfoPageTemplate from '../components/InfoPageTemplate.vue'
import { TrendCharts } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const keys = ['多模态大模型','AI for Science','联邦学习 医疗','可解释AI','遥感解译','碳中和 能源','知识图谱','因果推断','图神经网络']
function go(q){ router.push({ path:'/search', query:{ q, t:'full' } }) }
</script>
