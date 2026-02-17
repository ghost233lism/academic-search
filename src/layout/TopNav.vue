<template>
  <div class="container nav">
    <div class="left" @click="go('/')">
      <img class="logo" src="../assets/logo.svg" alt="logo" />
      <div class="slogan">
        <div class="title">文献智检平台</div>
        <div class="sub muted">智能检索 · 热点洞察 · 一键报告</div>
      </div>
    </div>

    <el-menu
      class="menu"
      mode="horizontal"
      :default-active="activePath"
      :ellipsis="false"
      @select="onSelect"
    >
      <el-menu-item index="/">首页</el-menu-item>
      <el-menu-item index="/search">文献检索</el-menu-item>
      <el-menu-item index="/analysis">智能分析</el-menu-item>
      <el-menu-item index="/tools">工具中心</el-menu-item>
      <el-menu-item index="/me">个人中心</el-menu-item>
    </el-menu>

    <div class="right">
      <el-dropdown trigger="click">
        <div class="user">
          <div class="avatar" :style="avatarStyle">{{ initials }}</div>
          <div class="name">{{ user.displayName }}</div>
          <el-icon class="chev"><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="go('/me')">进入个人中心</el-dropdown-item>
            <el-dropdown-item divided @click="go('/help/tutorial')">使用教程</el-dropdown-item>
            <el-dropdown-item @click="go('/help/support')">在线客服</el-dropdown-item>
            <el-dropdown-item @click="go('/help/feedback')">意见反馈</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '../store/user'
import { ArrowDown } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const user = useUserStore()

const activePath = computed(() => {
  const p = route.path
  if (p.startsWith('/help')) return '/me'
  return p
})

const initials = computed(() => String(user.displayName || 'U').slice(0,1).toUpperCase())

const avatarStyle = computed(() => {
  const seed = Number(user.avatarSeed || 1)
  const hue = (seed * 47) % 360
  return {
    background: `linear-gradient(135deg, hsl(${hue} 92% 55% / .95), hsl(${(hue+35)%360} 92% 50% / .92))`
  }
})

function onSelect(index){ router.push(index) }
function go(p){ router.push(p) }
</script>

<style scoped lang="scss">
.nav{
  height: 64px;
  display:flex;
  align-items:center;
  justify-content: space-between;
  gap: 14px;
}
.left{
  display:flex;
  align-items:center;
  gap: 10px;
  cursor: pointer;
  user-select: none;
}
.logo{ height: 28px; width: auto; }
.slogan .title{ font-weight: 800; font-size: 14px; line-height: 1.1; }
.slogan .sub{ font-size: 12px; line-height: 1.1; margin-top: 2px; }

.menu{
  flex: 1;
  min-width: 420px;
  background: transparent;
  border-bottom: none;
  justify-content: center;
}
:global(.el-menu--horizontal.el-menu){ border-bottom: none; }
.right{
  display:flex;
  align-items:center;
  gap: 12px;
}
.user{
  display:flex;
  align-items:center;
  gap: 10px;
  cursor: pointer;
}
.avatar{
  width: 34px; height: 34px;
  border-radius: 12px;
  display:flex; align-items:center; justify-content:center;
  color: white;
  font-weight: 800;
  letter-spacing: .5px;
  box-shadow: 0 10px 24px rgba(0,0,0,.12);
}
.name{ font-weight: 700; font-size: 13px; }
.chev{ font-size: 12px; opacity: .7; }

@media (max-width: 980px){
  .slogan{ display:none; }
  .menu{ min-width: 0; }
}
@media (max-width: 760px){
  .menu{ display:none; }
}
</style>
