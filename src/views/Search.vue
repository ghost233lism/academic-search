<template>
  <InfoPageTemplate :icon="Search" title="专利检索" desc="核心检索入口：面向低空经济领域，支持按关键词/技术方向/申请人等多维检索，辅助判断是否存在相近专利。">
    <template #actions>
      <el-button type="primary" @click="mockSearch">模拟检索</el-button>
    </template>

    <el-alert type="info" show-icon>
      <template #title>当前参数（来自首页/地址栏）</template>
      <template #default>
        <div class="muted" style="margin-top:4px;">
          q = <b>{{ qp.q || '（空）' }}</b> ，t = <b>{{ typeName }}</b>
          <span v-if="qp.ft">，专利类型：{{ qp.ft }}</span>
          <span v-if="qp.y0">，年份：{{ qp.y0 }}-{{ qp.y1 }}</span>
          <span v-if="qp.fd">，技术方向：{{ qp.fd }}</span>
          <span v-if="qp.src">，数据来源：{{ qp.src }}</span>
        </div>
      </template>
    </el-alert>

    <div style="margin-top:14px;">
      <div class="section-title"><div class="dot"></div><div>说明</div></div>
      <ul>
        <li>真实系统可接入多专利库：国家知识产权局、WIPO PATENTSCOPE、Espacenet、Google Patents 等，通过统一索引与去重策略融合结果。</li>
        <li>“低空经济术语标准化”可预置无人机/eVTOL/UTM/低空雷达等词表，自动扩展同义词，减少检索遗漏。</li>
        <li>结果页可扩展：按法律状态/申请人/国家过滤，一键导出 Excel 专利清单，用于立项/申报附件。</li>
      </ul>
    </div>

    <div style="margin-top:14px;">
      <div class="section-title"><div class="dot"></div><div>示例结果</div></div>
      <el-table :data="rows" size="small" style="width: 100%" border>
        <el-table-column prop="title" label="专利名称" min-width="320" />
        <el-table-column prop="authors" label="申请人" width="180" />
        <el-table-column prop="year" label="申请年" width="90" />
        <el-table-column prop="source" label="公开号/来源" width="150" />
        <el-table-column label="操作" width="220">
          <template #default="{ row }">
            <el-button size="small" @click="fav(row.title)" :type="isFav(row.title) ? 'success' : 'primary'" plain>
              {{ isFav(row.title) ? '已收藏' : '收藏' }}
            </el-button>
            <el-button size="small" @click="open(row.title)">简介</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="openIntro" title="专利简介" width="560px">
      <div style="line-height:1.8;">
        <div style="font-weight:800;">{{ introTitle }}</div>
        <div class="muted" style="margin-top:6px;">
          这里是文字介绍占位：你可以在真实系统中展示摘要、主权项、法律状态、同族专利与引证关系等信息，辅助判断与现有方案的重合度。
        </div>
        <ul style="margin-top:10px;">
          <li>推荐展示：技术方案要点、关键结构或流程、适用场景。</li>
          <li>辅助判断：现有技术对比、与自身方案的差异点提示。</li>
          <li>进一步分析：申请人/国家分布、时间趋势、与低空经济其他板块的关联度。</li>
        </ul>
      </div>
      <template #footer>
        <el-button @click="openIntro=false">关闭</el-button>
        <el-button type="primary" @click="goAnalysis">一键生成专利分析概览</el-button>
      </template>
    </el-dialog>
  </InfoPageTemplate>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Search } from '@element-plus/icons-vue'
import InfoPageTemplate from '../components/InfoPageTemplate.vue'
import { useUserStore } from '../store/user'

const route = useRoute()
const router = useRouter()
const user = useUserStore()

const qp = computed(() => route.query || {})
const typeName = computed(() => {
  const t = qp.value.t
  if (t === 'title') return '标题检索'
  if (t === 'author') return '作者检索'
  return '全文检索'
})

const rows = ref([
  { title:'一种面向低空物流的多旋翼无人机机巢系统及其控制方法', authors:'某科技有限公司', year:2023, source:'CNXXXXXXXA' },
  { title:'用于 eVTOL 飞行器的冗余飞控系统及低空交通管理方法', authors:'某航空工业集团', year:2024, source:'CNXXXXXXXB' },
  { title:'基于低空监视雷达的城市空中交通协同调度系统', authors:'某研究院', year:2022, source:'CNXXXXXXXC' },
  { title:'一种面向输电线路巡检的低空无人机编队控制方法', authors:'某电力公司', year:2021, source:'CNXXXXXXXD' },
])

const openIntro = ref(false)
const introTitle = ref('')

function mockSearch(){
  const q = String(qp.value.q || '').trim()
  if (q) user.addHistory(q)
}

function open(title){ introTitle.value = title; openIntro.value = true }
function goAnalysis(){ openIntro.value = false; router.push({ path:'/analysis', query: { from:'search', q: qp.value.q || '' } }) }

function isFav(t){ return user.favorites.includes(t) }
function fav(t){ user.toggleFavorite(t) }
</script>
