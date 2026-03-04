<template>
  <InfoPageTemplate :icon="User" title="个人中心" desc="集中管理低空经济专利检索历史、收藏清单与分析报告等个人资产，并支持基础账号信息设置。">
    <template #actions>
      <el-button type="primary" plain @click="seed++ ; user.avatarSeed = seed; user.persist()">换一个头像色</el-button>
    </template>

    <el-tabs v-model="tab">
      <el-tab-pane label="检索历史" name="history">
        <div v-if="!user.searchHistory.length" class="muted">暂无历史。你可以从首页进行一次低空经济专利检索。</div>
        <el-space wrap>
          <el-tag v-for="h in user.searchHistory" :key="h" effect="plain" @click="goSearch(h)" style="cursor:pointer;">
            {{ h }}
          </el-tag>
        </el-space>
      </el-tab-pane>

      <el-tab-pane label="收藏专利" name="favorites">
        <div v-if="!user.favorites.length" class="muted">暂无收藏。你可以在“低空经济专利洞察/检索结果”中点击收藏。</div>
        <el-table v-else :data="favRows" size="small" border style="width:100%;">
          <el-table-column prop="title" label="标题" min-width="360" />
          <el-table-column label="操作" width="160">
            <template #default="{ row }">
              <el-button size="small" type="danger" plain @click="user.toggleFavorite(row.title)">取消</el-button>
              <el-button size="small" @click="goSearch(row.title)">检索</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>

      <el-tab-pane label="分析报告" name="reports">
        <div v-if="!user.reports.length" class="muted">暂无报告。你可以在“专利智能分析”中生成示例报告。</div>
        <el-timeline v-else>
          <el-timeline-item v-for="r in user.reports" :key="r.id" :timestamp="format(r.createdAt)">
            <div style="font-weight:800;">{{ r.name }}</div>
            <div class="muted" style="margin-top:4px;">可扩展：下载、分享、追溯引用、版本管理</div>
          </el-timeline-item>
        </el-timeline>
      </el-tab-pane>

      <el-tab-pane label="账号设置" name="settings">
        <el-form label-position="top" style="max-width:520px;">
          <el-form-item label="显示名称">
            <el-input v-model="user.displayName" placeholder="例如：W" @change="user.persist()" />
          </el-form-item>
        </el-form>
      </el-tab-pane>
    </el-tabs>
  </InfoPageTemplate>
</template>

<script setup>
import InfoPageTemplate from '../components/InfoPageTemplate.vue'
import { User } from '@element-plus/icons-vue'
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '../store/user'

const user = useUserStore()
const route = useRoute()
const router = useRouter()

const tab = ref(route.query.tab || 'history')
const seed = ref(Number(user.avatarSeed || 42))

const favRows = computed(() => user.favorites.map(t => ({ title: t })))

function goSearch(q){ router.push({ path:'/search', query:{ q, t:'full' } }) }

function format(iso){
  try{ return new Date(iso).toLocaleString('zh-CN') }catch{ return iso }
}
</script>
