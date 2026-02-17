<template>
  <InfoPageTemplate :icon="ToolsIcon" title="工具中心" desc="聚合术语标准化、文献去重、引用格式生成等实用工具，辅助文献处理。">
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
          {{ dlgTitle }} 为 Demo 说明页：真实系统可在此接入规则/模型/外部 API，实现批量处理与可追溯日志。
        </div>
        <ul style="margin-top:10px;">
          <li>输入：文本 / BibTeX / RIS / DOI / 批量文件</li>
          <li>处理：清洗、归一化、去重、格式化、校验</li>
          <li>输出：引用格式、去重报告、标准术语映射表</li>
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
  { name:'术语标准化', desc:'同义词合并、缩写扩展、领域词表映射', icon: Brush },
  { name:'文献去重', desc:'按标题/作者等规则去重与合并', icon: Files },
  { name:'引用格式生成', desc:'生成 BibTeX / GB/T 7714 等引用格式', icon: DocumentCopy },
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
