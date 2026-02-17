<template>
  <InfoPageTemplate :icon="Document" title="报告模板" desc="提供不同场景的文献分析报告模板（学术研究 / 项目申报），一键套用生成报告。">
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
  { name:'学术研究模板', desc:'适用于开题调研/综述写作：主题聚类、代表性论文、方法对比。', tags:['综述','主题聚类','引文网络'] },
  { name:'项目申报模板', desc:'适用于立项/基金/招标：研究现状、痛点与机会点、技术路线建议。', tags:['机会点','路线','指标'] },
  { name:'团队周报模板', desc:'适用于组会/周报：新增阅读、关键结论、后续计划。', tags:['简洁','可追溯'] },
  { name:'竞品/领域扫描模板', desc:'适用于产业扫描：专利与论文联动、机构/作者图谱、趋势判断。', tags:['产业','专利','机构'] },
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
