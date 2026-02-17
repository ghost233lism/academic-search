<template>
  <InfoPageTemplate :icon="Search" title="文献检索" desc="核心检索入口：快速检索 + 高级检索，支持标题/关键词/作者等多维检索。">
    <template #actions>
      <el-button type="primary" @click="mockSearch">模拟检索</el-button>
    </template>

    <el-alert type="info" show-icon>
      <template #title>当前参数（来自首页/地址栏）</template>
      <template #default>
        <div class="muted" style="margin-top:4px;">
          q = <b>{{ qp.q || '（空）' }}</b> ，t = <b>{{ typeName }}</b>
          <span v-if="qp.ft">，文献类型：{{ qp.ft }}</span>
          <span v-if="qp.y0">，年份：{{ qp.y0 }}-{{ qp.y1 }}</span>
          <span v-if="qp.fd">，学科：{{ qp.fd }}</span>
          <span v-if="qp.src">，来源：{{ qp.src }}</span>
        </div>
      </template>
    </el-alert>

    <div style="margin-top:14px;">
      <div class="section-title"><div class="dot"></div><div>说明</div></div>
      <ul>
        <li>真实系统可接入多文献库：知网 / 万方 / 维普 / PubMed / arXiv 等，通过统一索引与去重策略融合结果。</li>
        <li>“术语标准化”可用于同义词合并、领域词表映射、缩写扩展，提升召回与可解释性。</li>
        <li>结果页可扩展：摘要解析、关键词聚类、相似文献推荐、引用导出（BibTeX/GB/T 7714）等。</li>
      </ul>
    </div>

    <div style="margin-top:14px;">
      <div class="section-title"><div class="dot"></div><div>示例结果</div></div>
      <el-table :data="rows" size="small" style="width: 100%" border>
        <el-table-column prop="title" label="标题" min-width="320" />
        <el-table-column prop="authors" label="作者" width="180" />
        <el-table-column prop="year" label="年份" width="90" />
        <el-table-column prop="source" label="来源" width="120" />
        <el-table-column label="操作" width="180">
          <template #default="{ row }">
            <el-button size="small" @click="fav(row.title)" :type="isFav(row.title) ? 'success' : 'primary'" plain>
              {{ isFav(row.title) ? '已收藏' : '收藏' }}
            </el-button>
            <el-button size="small" @click="open(row.title)">介绍</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="openIntro" title="文献介绍" width="560px">
      <div style="line-height:1.8;">
        <div style="font-weight:800;">{{ introTitle }}</div>
        <div class="muted" style="margin-top:6px;">
          这里是文字介绍占位：你可以在真实系统中展示摘要、关键词、DOI、引用格式与相似文献等信息。
        </div>
        <ul style="margin-top:10px;">
          <li>推荐展示：核心贡献、方法框架、数据集/实验设置</li>
          <li>辅助阅读：关键图表提取、章节要点摘要</li>
          <li>进一步分析：引用网络、主题演化、研究空白定位</li>
        </ul>
      </div>
      <template #footer>
        <el-button @click="openIntro=false">关闭</el-button>
        <el-button type="primary" @click="goAnalysis">一键智能分析</el-button>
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
  { title:'检索增强生成在学术搜索中的应用研究', authors:'Li et al.', year:2024, source:'arXiv' },
  { title:'多模态语义理解与跨域检索框架', authors:'Wang et al.', year:2023, source:'知网' },
  { title:'研究热点演化：主题模型与引文网络联合分析', authors:'Zhang et al.', year:2022, source:'万方' },
  { title:'隐私保护下的协作学习与数据治理', authors:'Chen et al.', year:2021, source:'PubMed' },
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
