<template>
  <InfoPageTemplate :icon="ToolsIcon" title="工具中心" desc="聚合术语标准化、专利去重、清单与引用导出等实用工具，辅助低空经济专利检索与比对。">
    <div class="grid">
      <el-card class="card tool hover-lift" v-for="t in tools" :key="t.name">
        <div class="head">
          <el-icon class="ic"><component :is="t.icon" /></el-icon>
          <div>
            <div class="name">{{ t.name }}</div>
            <div class="muted desc">{{ t.desc }}</div>
          </div>
        </div>
        <!-- <div class="muted" style="margin-top:10px;">进入后仅展示文字说明，可扩展真实处理流程。</div> -->
        <div class="actions">
          <el-button type="primary" plain @click="open(t)">进入</el-button>
        </div>
      </el-card>
    </div>

    <el-dialog v-model="dlg" :title="dlgTitle" width="620px">
      <div style="line-height:1.8;">
        <div class="muted">
          {{ dlgTitle }} 为 Demo 说明页：真实系统可在此接入规则/模型/外部 API，对专利数据做批量处理与可追溯日志记录。
        </div>
        <ul style="margin-top:10px;">
          <li>输入：专利号/申请号列表、检索结果导出文件、文本关键词等。</li>
          <li>处理：清洗、归一化、同族合并、去重、分类与标签补全。</li>
          <li>输出：专利清单（支持导出 Excel/CSV）、去重报告、标准术语与分类映射表。</li>
        </ul>
      </div>
      <template #footer>
        <el-button @click="dlg=false">关闭</el-button>
      </template>
    </el-dialog>
  </InfoPageTemplate>
</template>

<script setup>
import InfoPageTemplate from '../components/InfoPageTemplate.vue'
import { Tools as ToolsIcon, Brush, Files, DocumentCopy } from '@element-plus/icons-vue'
import { ref } from 'vue'

const tools = [
  { name:'低空经济术语标准化', desc:'统一无人机/eVTOL/UTM 等术语表达，合并同义词与缩写，便于稳定检索。', icon: Brush },
  { name:'专利去重与同族合并', desc:'按专利号/标题/申请人等规则去重，将同族专利合并为一条记录。', icon: Files },
  { name:'专利清单与引用导出', desc:'将检索结果导出为 Excel/CSV 清单，并生成引用/附录所需的编号列表。', icon: DocumentCopy },
]

const dlg = ref(false)
const dlgTitle = ref('')
function open(t){ dlgTitle.value = t.name; dlg.value = true }
</script>

<style scoped lang="scss">
.grid{ display:grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 8px; align-items: stretch; }
.tool{
  border: 1px solid rgba(0,0,0,.06);
  height: 100%;
  display: flex;
  flex-direction: column;
}
.head{ display:flex; gap: 12px; align-items:flex-start; }
.ic{
  width: 42px; height: 42px;
  display:flex; align-items:center; justify-content:center;
  border-radius: 14px;
  background: rgba(31,111,235,.10);
  color: var(--brand);
}
.name{ font-weight: 900; }
.actions{ margin-top: auto; padding-top: 12px; display:flex; justify-content:flex-end; }
@media (max-width: 980px){ .grid{ grid-template-columns: 1fr; } }
</style>
