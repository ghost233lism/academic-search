<template>
  <div class="layout-wrap">
    <el-container class="app-shell">
      <el-header class="app-header">
        <TopNav />
      </el-header>
      <el-main class="app-main">
        <router-view />
      </el-main>
      <el-footer class="app-footer">
        <div class="container footer-inner">
          <div class="muted">© {{ year }} 文献智检平台</div>
          <!-- <div class="muted">资源：示例数据为前端 mock，仅用于界面演示</div> -->
        </div>
      </el-footer>
    </el-container>

    <div class="side-float">
      <button class="side-item" type="button" @click="showDemo('小程序')">
        <el-icon><Link /></el-icon>
        <span>小程序</span>
      </button>
      <button class="side-item" type="button" @click="showDemo('公众号')">
        <el-icon><Camera /></el-icon>
        <span>公众号</span>
      </button>
      <button class="side-item" type="button" @click="showDemo('APP')">
        <el-icon><Iphone /></el-icon>
        <span>APP</span>
      </button>
      <button class="side-item" type="button" @click="go('/help/feedback')">
        <el-icon><EditPen /></el-icon>
        <span>反馈</span>
      </button>
      <button class="side-item" type="button" @click="go('/help/support')">
        <el-icon><Headset /></el-icon>
        <span>客服中心</span>
      </button>
      <button class="side-item" type="button" @click="go('/help/support')">
        <el-icon><ChatDotRound /></el-icon>
        <span>立即咨询</span>
      </button>
      <button v-show="showBackTop" class="side-item top-item" type="button" @click="toTop">
        <el-icon><Top /></el-icon>
        <span>顶部</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Link, Camera, Iphone, EditPen, Headset, ChatDotRound, Top } from '@element-plus/icons-vue'
import TopNav from './TopNav.vue'

const year = new Date().getFullYear()
const router = useRouter()
const showBackTop = ref(false)

function onScroll(){
  showBackTop.value = window.scrollY > 360
}

function toTop(){
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function go(path){
  router.push(path)
}

function showDemo(name){
  ElMessage.info(`${name}入口为演示位`)
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped lang="scss">
.layout-wrap{
  position: relative;
}
.app-shell{ min-height: 100vh; }
.app-header{
  position: sticky;
  top: 0;
  z-index: 50;
  padding: 0;
  backdrop-filter: saturate(1.2) blur(10px);
  background: rgba(247,250,255,.72);
  border-bottom: 1px solid rgba(79,128,224,.12);
}
.app-main{ padding: 18px 0 26px; }
.app-footer{
  padding: 16px 0;
  border-top: 1px solid rgba(79,128,224,.12);
  background: rgba(247,250,255,.56);
}
.footer-inner{
  display:flex;
  align-items:center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.side-float{
  position: fixed;
  right: 12px;
  top: 54%;
  transform: translateY(-50%);
  z-index: 90;
  background: #fff;
  border: 1px solid rgba(0,0,0,.08);
  box-shadow: 0 10px 30px rgba(26,45,90,.12);
}
.side-item{
  width: 68px;
  min-height: 68px;
  border: none;
  border-bottom: 1px solid rgba(0,0,0,.08);
  background: #fff;
  color: #4a4a4a;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  cursor: pointer;
  font-size: 14px;
}
.side-item:last-child{ border-bottom: none; }
.side-item .el-icon{ font-size: 26px; }
.side-item:hover{
  color: var(--brand);
  background: #f4f8ff;
}
.top-item{
  background: #f7fbff;
  color: #2f6ff3;
  font-weight: 600;
}

@media (max-width: 980px){
  .side-float{ right: 6px; }
  .side-item{
    width: 60px;
    min-height: 62px;
    font-size: 13px;
  }
}
@media (max-width: 1280px){
  .side-float{ display: none; }
}
</style>
