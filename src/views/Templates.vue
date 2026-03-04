<template>
  <InfoPageTemplate :icon="Document" title="专利报告模板" desc="提供不同场景的低空经济专利分析报告模板示例，支持一键套用结构框架。">
    <div class="section-title"><div class="dot"></div><div>模板列表</div></div>

    <el-row :gutter="12">
      <el-col :xs="24" :sm="12" v-for="t in templates" :key="t.name">
        <el-card class="card hover-lift temp">
          <div class="name">{{ t.name }}</div>
          <div class="muted" style="margin-top:6px;">{{ t.desc }}</div>
          <div style="margin-top:10px;">
            <el-tag v-for="x in t.tags" :key="x" effect="plain" size="small" style="margin-right:6px;">{{ x }}</el-tag>
          </div>
          <div class="actions">
            <el-button type="primary" plain @click="use(t.name)">套用生成</el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-dialog v-model="dlg" title="已套用模板" width="560px">
      <div style="line-height:1.8;">
        <div style="font-weight:800;">{{ picked }}</div>
        <div class="muted" style="margin-top:6px;">
          你可以在这里展示模板章节：背景/相关工作/方法谱系/热点与空白/路线建议/引用列表等。
        </div>
      </div>
      <template #footer>
        <el-button @click="dlg=false">关闭</el-button>
        <el-button type="primary" @click="goAnalysis">去智能分析</el-button>
      </template>
    </el-dialog>
  </InfoPageTemplate>
</template>

<script setup>
import InfoPageTemplate from '../components/InfoPageTemplate.vue'
import { Document } from '@element-plus/icons-vue'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const templates = [
  { name:'低空经济专利查新报告', desc:'适用于项目立项/技术路线评审：检索策略、现有专利概况、相似方案比对与空白分析。', tags:['查新','立项','比对'] },
  { name:'低空经济专利布局分析', desc:'适用于企业/研究院布局规划：申请趋势、主要申请人与地区分布、重点技术方向解析。', tags:['布局','趋势','申请人'] },
  { name:'低空经济监管与安全专利盘点', desc:'聚焦空域管理、反无人机、电子围栏等方向的专利汇总与风险提示。', tags:['监管','安全','空域管理'] },
  { name:'低空经济基础设施与机巢专利综述', desc:'面向起降场/机巢/充换电等基础设施的技术路线与专利分布。', tags:['基础设施','机巢','充换电'] },
]

const dlg = ref(false)
const picked = ref('')
function use(name){ picked.value = name; dlg.value = true }
function goAnalysis(){ dlg.value = false; router.push('/analysis') }
</script>

<style scoped lang="scss">
.temp{ border: 1px solid rgba(0,0,0,.06); }
.name{ font-weight: 900; letter-spacing:.2px; }
.actions{ margin-top: 12px; display:flex; justify-content:flex-end; }
</style>
