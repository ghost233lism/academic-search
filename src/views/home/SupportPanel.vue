<template>
  <div class="support-list">
    <div class="sup" v-for="i in items" :key="i.title" @click="go(i.path)">
      <div class="top">
        <el-icon class="ic"><component :is="i.icon" /></el-icon>
        <div class="meta">
          <div class="t">{{ i.title }}</div>
          <div class="muted d">{{ i.desc }}</div>
        </div>
      </div>
      <div class="cta">
        <el-button size="small" type="primary" plain>查看</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { Guide, Service, ChatLineSquare } from '@element-plus/icons-vue'

const router = useRouter()
const items = [
  { title:'使用教程', desc:'以低空经济专利查新为例，说明如何发起检索与查看分析结果', path:'/help/tutorial', icon: Guide },
  { title:'在线客服', desc:'遇到检索异常、结果不全或判定冲突不清晰时，可在线咨询', path:'/help/support', icon: Service },
  { title:'意见反馈', desc:'提交关于低空经济专利检索与分析体验的建议，持续优化平台', path:'/help/feedback', icon: ChatLineSquare },
]
function go(p){ router.push(p) }
</script>

<style scoped lang="scss">
.support-list{
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}
.sup{
  cursor: pointer;
  border: 1px solid rgba(0,0,0,.08);
  border-radius: 10px;
  background: #f9fbff;
  padding: 14px 12px;
  display: flex;
  justify-content: space-between;
  gap: 12px;
}
.top{ display:flex; gap: 12px; min-width: 0; }
.ic{
  width: 40px; height: 40px;
  display:flex; align-items:center; justify-content:center;
  border-radius: 12px;
  background: rgba(31,111,235,.10);
  color: var(--brand);
  flex-shrink: 0;
}
.t{ font-weight: 900; }
.d{ margin-top: 4px; font-size: 12px; line-height: 1.5; }
.cta{ flex-shrink: 0; }
@media (max-width: 980px){ .support-list{ grid-template-columns: 1fr; } }
</style>
