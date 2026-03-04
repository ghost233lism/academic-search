<template>
  <section class="block">
    <!-- <div class="block-head">
      <div class="name">高价值文献推荐</div>
      <el-button text type="primary" @click="goSearch">去检索页查看</el-button>
    </div> -->

    <div class="list">
      <div class="item" v-for="r in recos" :key="r.title">
        <div class="title">{{ r.title }}</div>
        <div class="meta">
          <div class="meta-left">
            <el-tag v-for="t in r.tags" :key="t" size="small" effect="plain">{{ t }}</el-tag>
          </div>
          <div class="meta-right muted">
            被引：{{ r.cites }}
          </div>
        </div>
        <div class="actions">
          <el-button size="small" @click.stop="toggleFav(r.title)" :type="isFav(r.title) ? 'success' : 'primary'" plain>
            {{ isFav(r.title) ? '已收藏' : '收藏' }}
          </el-button>
          <el-button size="small" @click.stop="openIntro(r.title)">查看介绍</el-button>
        </div>
      </div>
    </div>

    <el-dialog v-model="introOpen" title="文献简介" width="560px">
      <div style="line-height:1.8;">
        <div style="font-weight:800; margin-bottom:6px;">{{ introTitle }}</div>
        <div class="muted">
          该页面为 Demo 文字介绍：推荐专利通常依据被引情况、技术相关度、法律状态与申请人重要性进行综合排序，
          用于帮助你在正式检索前快速了解已有布局与代表性方案。
        </div>
        <ul style="margin-top:10px;">
          <li>适用场景：低空经济项目立项 / 专利布局规划 / 方案查新。</li>
          <li>建议操作：先收藏潜在冲突或参考专利，再进入检索页做更细筛选。</li>
          <li>后续可扩展：同族/引证网络、技术要点抽取、相似专利推荐等。</li>
        </ul>
      </div>
      <template #footer>
        <el-button @click="introOpen=false">关闭</el-button>
        <el-button type="primary" @click="goSearch">去检索</el-button>
      </template>
    </el-dialog>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import recos from '../../mock/recommendations.json'
import { useUserStore } from '../../store/user'

const router = useRouter()
const user = useUserStore()

const introOpen = ref(false)
const introTitle = ref('')

function goSearch(){ router.push('/search') }
function isFav(title){ return user.favorites.includes(title) }
function toggleFav(title){ user.toggleFavorite(title) }
function openIntro(title){ introTitle.value = title; introOpen.value = true }
</script>

<style scoped lang="scss">
.block{
  border: none;
  border-radius: 0;
  background: transparent;
  padding: 0;
}
.block-head{ display:flex; align-items:center; justify-content: space-between; gap: 10px; margin-bottom: 6px; }
.name{ font-weight: 900; letter-spacing: .2px; }
.list{ display:grid; grid-template-columns: 1fr; gap: 10px; margin-top: 10px; }
.item{
  border: 1px solid rgba(0,0,0,.06);
  border-radius: 0;
  padding: 12px;
  background: #fff;
}
.title{ font-weight: 800; line-height: 1.35; }
.meta{
  margin-top: 8px;
  display:flex;
  align-items:center;
  justify-content: space-between;
  gap: 8px;
}
.meta-left{
  display:flex;
  flex-wrap: wrap;
  gap: 8px;
}
.meta-right{
  font-size: 13px;
  white-space: nowrap;
}
.actions{
  margin-top: 10px;
  display:flex;
  gap: 4px;
}
</style>
