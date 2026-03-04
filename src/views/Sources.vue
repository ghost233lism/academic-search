<template>
  <InfoPageTemplate :icon="Collection" title="专利库速查" desc="汇总低空经济相关的主要专利库与检索平台，了解可用数据来源与覆盖范围。">
    <div class="section-title"><div class="dot"></div><div>资源覆盖（示例表）</div></div>

    <el-table :data="rows" size="small" border style="width:100%;">
      <el-table-column prop="name" label="专利库 / 平台" width="180" />
      <el-table-column prop="scope" label="覆盖范围" min-width="320" />
      <el-table-column prop="count" label="规模（约）" width="140" />
      <el-table-column prop="update" label="更新频率" width="120" />
    </el-table>

    <div style="margin-top:14px;">
      <div class="section-title"><div class="dot"></div><div>说明</div></div>
      <ul>
        <li>真实系统可补充：法律状态（有效/审中/无权）、可用检索字段、全文可见性、导出上限等信息。</li>
        <li>还可配置多库检索策略：跨库去重、同族合并、申请人名称标准化、CPC/IPC 分类映射等。</li>
      </ul>
    </div>
  </InfoPageTemplate>
</template>

<script setup>
import InfoPageTemplate from '../components/InfoPageTemplate.vue'
import { Collection } from '@element-plus/icons-vue'

const rows = [
  { name:'国家知识产权局专利检索及分析系统', scope:'中国专利 + 部分外观设计，支持高级检索/分析/同族/引证', count:'约 4,000万+', update:'官方实时' },
  { name:'WIPO PATENTSCOPE', scope:'PCT 国际申请 + 多国专利数据，适合全球布局检索', count:'约 9,000万+', update:'每日' },
  { name:'Espacenet（欧洲专利局）', scope:'全球专利公开文本，CPC 分类强，适合技术挖掘', count:'约 1.4亿+', update:'每日' },
  { name:'Google Patents', scope:'聚合多国专利，支持跨语言检索，界面友好', count:'约 1.2亿+', update:'每日' },
  { name:'SooPat / 智慧芽 等商用平台', scope:'在官方数据基础上提供语义检索、可视化分析与团队协作', count:'视套餐而定', update:'厂商维护' },
]
</script>
