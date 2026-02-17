<template>
  <InfoPageTemplate :icon="Service" title="在线客服" desc="提供即时咨询入口，解答检索异常、报告生成等使用问题。">
    <el-alert type="info" show-icon title="说明">
      <template #default>
        该 Demo 不接入真实客服系统。
      </template>
    </el-alert>

    <div style="margin-top:14px;">
      <div class="section-title"><div class="dot"></div><div>常见问题入口</div></div>
      <el-row :gutter="12">
        <el-col :xs="24" :sm="12" v-for="q in qs" :key="q.t">
          <el-card class="card hover-lift qa" @click="open(q)">
            <div style="font-weight:900;">{{ q.t }}</div>
            <div class="muted" style="margin-top:6px;">{{ q.d }}</div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <el-dialog v-model="dlg" title="客服说明" width="560px">
      <div style="line-height:1.8;">
        <div style="font-weight:800;">{{ picked?.t }}</div>
        <div class="muted" style="margin-top:6px;">{{ picked?.d }}</div>
        <ul style="margin-top:10px;">
          <li>建议提供：报错截图、检索词、时间范围、浏览器信息</li>
          <li>平台侧可记录：请求链路、检索耗时、召回/排序日志</li>
          <li>支持策略：快速定位问题并给出解决方案/临时绕过</li>
        </ul>
      </div>
      <template #footer><el-button @click="dlg=false">关闭</el-button></template>
    </el-dialog>
  </InfoPageTemplate>
</template>

<script setup>
import InfoPageTemplate from '../../components/InfoPageTemplate.vue'
import { Service } from '@element-plus/icons-vue'
import { ref } from 'vue'

const qs = [
  { t:'检索无结果怎么办？', d:'检查关键词/同义词；放宽年份/来源库；尝试标题/作者检索。' },
  { t:'报告生成失败？', d:'检查筛选条件是否过窄；确认数据权限；重试并查看日志。' },
  { t:'引用导出格式不对？', d:'选择正确的目标格式（BibTeX/GB/T）；检查作者/年份字段。' },
  { t:'去重后丢文献？', d:'调整去重阈值；优先用 DOI/标题精确匹配；保留冲突记录。' },
]

const dlg = ref(false)
const picked = ref(null)
function open(q){ picked.value = q; dlg.value = true }
</script>

<style scoped lang="scss">
.qa{ cursor:pointer; border: 1px solid rgba(0,0,0,.06); }
</style>
