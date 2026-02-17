<template>
  <InfoPageTemplate :icon="RefreshRight" title="最近更新" desc="展示最新上线的文献资源、功能优化、学科热点，保持平台信息时效性。">
    <div class="section-title"><div class="dot"></div><div>更新日志</div></div>

    <el-timeline>
      <el-timeline-item timestamp="2026-02-10" placement="top">
        <div style="font-weight:800;">新增：热点趋势可视化（折线/柱状切换）</div>
        <div class="muted" style="margin-top:4px;">优化图表交互与自适应布局，提升数据洞察体验。</div>
      </el-timeline-item>
      <el-timeline-item timestamp="2026-02-03" placement="top">
        <div style="font-weight:800;">新增：报告模板中心（学术研究/项目申报）</div>
        <div class="muted" style="margin-top:4px;">支持一键套用模板并跳转智能分析生成报告。</div>
      </el-timeline-item>
      <el-timeline-item timestamp="2026-01-26" placement="top">
        <div style="font-weight:800;">优化：术语联想与高级检索面板</div>
        <div class="muted" style="margin-top:4px;">提升输入联想速度与筛选项可读性。</div>
      </el-timeline-item>
    </el-timeline>

    <div style="margin-top:14px;">
      <div class="section-title"><div class="dot"></div><div>说明</div></div>
      <ul>
        <li>真实系统可关联：版本号、影响范围、回滚策略、公告推送等。</li>
        <li>可扩展：按学科订阅更新、热点自动播报、更新对比与迁移指南。</li>
      </ul>
    </div>
  </InfoPageTemplate>
</template>

<script setup>
import InfoPageTemplate from '../components/InfoPageTemplate.vue'
import { RefreshRight } from '@element-plus/icons-vue'
</script>
