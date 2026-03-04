<template>
  <div class="hero-search">
    <div class="row">
      <el-radio-group v-model="type" size="large" class="search-type">
        <el-radio-button label="full">全文检索</el-radio-button>
        <el-radio-button label="title">名称检索</el-radio-button>
        <el-radio-button label="author">申请人检索</el-radio-button>
      </el-radio-group>

      <el-button type="primary" class="adv-btn" @click="advOpen = true">高级检索</el-button>
    </div>

    <el-autocomplete
      v-model="q"
      class="big"
      :fetch-suggestions="querySearch"
      placeholder="输入低空经济相关专利关键词，如“无人机 机巢”“eVTOL 飞控”“低空雷达 监视”等…"
      clearable
      :trigger-on-focus="false"
      @keyup.enter="doSearch"
    >
      <template #append>
        <el-button type="primary" class="search-btn" @click="doSearch" :icon="Search">查一下</el-button>
      </template>
      <template #default="{ item }">
        <div class="sug">
          <div class="sug-title">{{ item.value }}</div>
          <div class="muted sug-sub">标准化术语联想</div>
        </div>
      </template>
    </el-autocomplete>

    <!-- <div class="muted tip">
      例：<el-link type="primary" @click="q='多模态大模型 遥感'">多模态大模型 遥感</el-link>
      · <el-link type="primary" @click="q='联邦学习 医疗'">联邦学习 医疗</el-link>
      · <el-link type="primary" @click="q='张三 2023'">作者 + 年份</el-link>
    </div> -->

      <el-drawer v-model="advOpen" title="高级专利检索" size="420px">
      <el-form label-position="top" class="adv-form">
        <el-form-item label="专利类型">
          <el-select v-model="filters.type" placeholder="请选择" multiple>
            <el-option label="期刊论文" value="journal" />
            <el-option label="会议论文" value="conf" />
            <el-option label="专利" value="patent" />
            <el-option label="硕博论文" value="thesis" />
          </el-select>
        </el-form-item>

        <el-form-item label="发表年份">
          <el-slider v-model="filters.year" range :min="2000" :max="2026" />
          <div class="muted" style="margin-top:6px;">{{ filters.year[0] }} - {{ filters.year[1] }}</div>
        </el-form-item>

        <el-form-item label="技术方向">
          <el-select v-model="filters.field" placeholder="请选择" multiple>
            <el-option label="计算机" value="cs" />
            <el-option label="医学" value="med" />
            <el-option label="材料" value="mat" />
            <el-option label="社科" value="soc" />
            <el-option label="地学/遥感" value="geo" />
            <el-option label="其他" value="other" />
          </el-select>
        </el-form-item>

        <el-form-item label="数据来源">
          <el-checkbox-group v-model="filters.source">
            <el-checkbox label="知网" />
            <el-checkbox label="万方" />
            <el-checkbox label="维普" />
            <el-checkbox label="PubMed" />
            <el-checkbox label="arXiv" />
          </el-checkbox-group>
        </el-form-item>

        <el-alert
          type="info"
          show-icon
          title="提示"
          description="该 Demo 不接后端，高级检索条件将以 query 参数形式带到“专利检索”页面用于展示；真实系统可对接国知局/WIPO/Espacenet 等数据源。"
        />

        <div class="actions">
          <el-button @click="reset">重置</el-button>
          <el-button type="primary" @click="apply">应用并检索</el-button>
        </div>
      </el-form>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Search } from '@element-plus/icons-vue'
import terms from '../../mock/terms.json'
import { useUserStore } from '../../store/user'

const router = useRouter()
const user = useUserStore()

const q = ref('')
const type = ref('full')
const advOpen = ref(false)

const filters = ref({
  type: [],
  year: [2016, 2026],
  field: [],
  source: ['知网','万方','arXiv']
})

function querySearch(queryString, cb) {
  const s = String(queryString || '').trim()
  if (!s) return cb([])
  const res = terms
    .filter(t => t.includes(s))
    .slice(0, 8)
    .map(v => ({ value: v }))
  cb(res.length ? res : [{ value: s }])
}

function doSearch(){
  const text = String(q.value || '').trim()
  if (!text) return
  user.addHistory(text)
  router.push({ path:'/search', query: { q: text, t: type.value } })
}

function reset(){
  filters.value = { type: [], year: [2016, 2026], field: [], source: ['知网','万方','arXiv'] }
}
function apply(){
  const text = String(q.value || '').trim()
  if (text) user.addHistory(text)
  advOpen.value = false
  router.push({ path:'/search', query: {
    q: text, t: type.value,
    ft: filters.value.type.join(','),
    y0: filters.value.year[0], y1: filters.value.year[1],
    fd: filters.value.field.join(','),
    src: filters.value.source.join(',')
  }})
}
</script>

<style scoped lang="scss">
.hero-search{ width: 100%; }
.row{
  display:flex;
  align-items:center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}
.search-type :deep(.el-radio-button__inner){
  min-width: 112px;
  font-weight: 700;
}
.adv-btn{
  font-weight: 600;
  border-radius: 999px;
  padding: 0 18px;
  height: 32px;
  background: rgba(255,255,255,.18);
  border-color: transparent;
  color: #fff !important;
  text-decoration: none !important;
  box-shadow: 0 0 0 1px rgba(255,255,255,.18) inset;
}
.adv-btn:hover{
  background: rgba(255,255,255,.26);
  border-color: transparent;
  color: #fff !important;
}
.big{ width: 100%; }
.big :deep(.el-input-group){
  border-radius: 12px;
  overflow: hidden;
}
.big :deep(.el-input){
  font-size: 18px;
}
.big :deep(.el-input__wrapper){
  min-height: 58px;
  border-radius: 12px 0 0 12px !important;
  box-shadow: none !important;
  background: rgba(255,255,255,.92);
}
.big :deep(.el-input__inner){
  font-size: 18px;
}
.big :deep(.el-input-group__append){
  border-radius: 0 !important;
  padding: 0;
  box-shadow: none !important;
  border: none !important;
  background: linear-gradient(135deg, var(--brand), var(--brand-2)) !important;
  overflow: hidden;
}
.big :deep(.el-input-group__append .el-button){
  margin: 0 !important;
  height: 100%;
  width: 100%;
  border: none !important;
  border-radius: 0 !important;
}
.search-btn{
  min-height: 58px;
  min-width: 148px;
  border-radius: 0;
  border-color: transparent !important;
  background: linear-gradient(135deg, var(--brand), var(--brand-2)) !important;
  color: #fff !important;
  font-size: 18px;
  font-weight: 700;
  box-shadow: none;
}
.search-btn :deep(.el-icon){
  color: #fff !important;
}
.search-btn:hover{
  border-color: transparent !important;
  background: linear-gradient(135deg, #235de0, #3d75f4) !important;
  color: #fff !important;
}
.tip{
  margin-top: 12px;
  font-size: 13px;
  color: rgba(255,255,255,.78);
}
.tip :deep(.el-link){
  --el-link-text-color: rgba(255,255,255,.95);
  --el-link-hover-text-color: #fff;
}
.sug{ display:flex; flex-direction:column; }
.sug-title{ font-weight: 700; }
.sug-sub{ font-size: 12px; margin-top: 2px; }
.adv-form{ padding-right: 6px; }
.actions{ margin-top: 14px; display:flex; gap: 10px; justify-content: flex-end; }

@media (max-width: 760px){
  .row{ align-items: flex-start; flex-direction: column; }
  .search-type :deep(.el-radio-button__inner){ min-width: 98px; }
  .search-btn{
    min-width: 116px;
    font-size: 16px;
  }
  .big :deep(.el-input), .big :deep(.el-input__inner){ font-size: 16px; }
}
</style>
