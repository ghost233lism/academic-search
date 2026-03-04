<template>
  <InfoPageTemplate :icon="TrendCharts" title="热门专利检索" desc="聚焦低空经济领域的高频专利主题，点击即可发起检索，快速查看是否已有相近布局。">
    <div class="section-title"><div class="dot"></div><div>热门主题</div></div>
    <el-space wrap>
      <el-button v-for="k in keys" :key="k" @click="go(k)" type="primary" plain>{{ k }}</el-button>
    </el-space>

    <div style="margin-top:14px;">
      <div class="section-title"><div class="dot"></div><div>说明</div></div>
      <ul>
        <li>热门主题示例：围绕无人机整机、eVTOL、飞控/导航、低空通信、低空物流、UTM 管理等核心板块。</li>
        <li>真实系统可按时间窗口、国家/地区、申请人类型（企业/高校/科研院所）等维度过滤与排序。</li>
      </ul>
    </div>
  </InfoPageTemplate>
</template>

<script setup>
import InfoPageTemplate from '../components/InfoPageTemplate.vue'
import { TrendCharts } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const keys = [
  '低空经济 无人机 系统',
  'eVTOL 城市空中交通',
  '低空飞控 与导航',
  '低空监视雷达 与感知',
  '低空物流 与机巢',
  '低空交通管理 UTM'
]
function go(q){ router.push({ path:'/search', query:{ q, t:'full' } }) }
</script>
