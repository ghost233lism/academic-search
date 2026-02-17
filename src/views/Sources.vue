<template>
  <InfoPageTemplate :icon="Collection" title="文献库速查" desc="快速查看平台收录的文献库、文献总量、更新情况，了解资源覆盖范围。">
    <div class="section-title"><div class="dot"></div><div>资源覆盖（示例表）</div></div>

    <el-table :data="rows" size="small" border style="width:100%;">
      <el-table-column prop="name" label="文献库" width="140" />
      <el-table-column prop="scope" label="覆盖范围" min-width="320" />
      <el-table-column prop="count" label="规模" width="140" />
      <el-table-column prop="update" label="更新频率" width="140" />
    </el-table>

    <div style="margin-top:14px;">
      <div class="section-title"><div class="dot"></div><div>说明</div></div>
      <ul>
        <li>真实系统可增加：授权状态、可用字段、下载限制、同步延迟等信息。</li>
        <li>可扩展：跨库去重策略、统一作者机构消歧、引用/基金信息补全。</li>
      </ul>
    </div>
  </InfoPageTemplate>
</template>

<script setup>
import InfoPageTemplate from '../components/InfoPageTemplate.vue'
import { Collection } from '@element-plus/icons-vue'

const rows = [
  { name:'知网', scope:'中文期刊/会议/硕博论文', count:'约 5,000万+', update:'每日' },
  { name:'万方', scope:'中文期刊/学位/科技报告', count:'约 3,000万+', update:'每日' },
  { name:'维普', scope:'中文期刊/文献引证', count:'约 2,000万+', update:'每周' },
  { name:'PubMed', scope:'生物医学论文', count:'约 3,600万+', update:'每日' },
  { name:'arXiv', scope:'预印本', count:'约 200万+', update:'每日' },
]
</script>
