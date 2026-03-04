<template>
  <div class="entry-list">
    <div class="entry" v-for="i in items" :key="i.title" @click="go(i.path)">
      <div class="top">
        <el-icon class="ic"><component :is="i.icon" /></el-icon>
        <div class="meta">
          <div class="t">{{ i.title }}</div>
          <div class="muted d">{{ i.desc }}</div>
        </div>
      </div>
      <div class="cta">
        <el-button type="primary" plain size="small">进入</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { TrendCharts, Collection, Document, RefreshRight } from '@element-plus/icons-vue'

const router = useRouter()
const items = [
  { title:'热门专利检索', desc:'低空经济高频主题一键触发检索，提高查新效率', path:'/hot', icon: TrendCharts },
  { title:'专利库速查', desc:'查看低空经济相关专利库覆盖范围与更新频率', path:'/sources', icon: Collection },
  { title:'专利报告模板', desc:'面向立项/申报/竞品的专利分析报告模板示例', path:'/templates', icon: Document },
  { title:'最近更新', desc:'低空经济专利数据与功能更新记录示例', path:'/updates', icon: RefreshRight },
]
function go(p){ router.push(p) }
</script>

<style scoped lang="scss">
.entry-list{ display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 18px; }
.entry{
  cursor: pointer;
  padding: 14px 4px;
  border-bottom: 1px dashed rgba(0,0,0,.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}
.entry:nth-last-child(-n + 2){ border-bottom: none; }
.top{ display:flex; gap: 12px; min-width: 0; }
.ic{
  width: 40px; height: 40px;
  display:flex; align-items:center; justify-content:center;
  border-radius: 12px;
  background: rgba(31,111,235,.10);
  color: var(--brand);
  flex-shrink: 0;
}
.t{ font-weight: 900; letter-spacing:.2px; }
.d{ margin-top: 4px; font-size: 12px; line-height: 1.5; }
.cta{ flex-shrink: 0; }
@media (max-width: 980px){
  .entry-list{ grid-template-columns: 1fr; }
  .entry{ border-bottom: 1px dashed rgba(0,0,0,.1); }
  .entry:last-child{ border-bottom: none; }
}
</style>
