<template>
  <InfoPageTemplate :icon="RefreshRight" title="最近更新" desc="示例展示近期与低空经济专利检索与分析相关的功能与数据更新，保持平台信息时效性。">
    <div class="section-title"><div class="dot"></div><div>更新日志</div></div>

    <el-timeline>
      <el-timeline-item timestamp="2026-02-10" placement="top">
        <div style="font-weight:800;">新增：低空经济技术热点趋势图（折线/柱状切换）</div>
        <div class="muted" style="margin-top:4px;">以无人机系统、eVTOL、低空通信等为示例，展示专利热度随时间变化的趋势。 </div>
      </el-timeline-item>
      <el-timeline-item timestamp="2026-02-03" placement="top">
        <div style="font-weight:800;">新增：低空经济专利报告模板中心</div>
        <div class="muted" style="margin-top:4px;">支持一键套用“查新报告/布局分析”等模板，并跳转至专利智能分析页面完善内容。</div>
      </el-timeline-item>
      <el-timeline-item timestamp="2026-01-26" placement="top">
        <div style="font-weight:800;">优化：低空经济术语联想与高级检索面板</div>
        <div class="muted" style="margin-top:4px;">预置无人机/eVTOL/UTM 等关键词组示例，提升检索表达清晰度与联想效率。</div>
      </el-timeline-item>
    </el-timeline>

    <div style="margin-top:14px;">
      <div class="section-title"><div class="dot"></div><div>说明</div></div>
      <ul>
        <li>真实系统可关联：版本号、影响的检索/分析模块、数据更新时间及公告推送等信息。</li>
        <li>可扩展：按技术方向订阅更新、低空经济重点领域自动播报、更新前后规则对比与迁移指南。</li>
      </ul>
    </div>
  </InfoPageTemplate>
</template>

<script setup>
import InfoPageTemplate from '../components/InfoPageTemplate.vue'
import { RefreshRight } from '@element-plus/icons-vue'
</script>
