import { createRouter, createWebHistory } from 'vue-router'

const Home = () => import('../views/Home.vue')
const Search = () => import('../views/Search.vue')
const Analysis = () => import('../views/Analysis.vue')
const Tools = () => import('../views/Tools.vue')
const Me = () => import('../views/Me.vue')

const Hot = () => import('../views/Hot.vue')
const Sources = () => import('../views/Sources.vue')
const Templates = () => import('../views/Templates.vue')
const Updates = () => import('../views/Updates.vue')

const Tutorial = () => import('../views/help/Tutorial.vue')
const Support = () => import('../views/help/Support.vue')
const Feedback = () => import('../views/help/Feedback.vue')

export default createRouter({
  // 使用 Vite 注入的 BASE_URL，确保部署在 /academic-search/ 下时路由正确
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(){ return { top: 0 } },
  routes: [
    // 根路径重定向到 /home，保证首页是 /academic-search/home
    { path: '/', redirect: '/home' },
    { path: '/home', name: 'home', component: Home, meta:{ title:'首页' } },
    { path: '/search', name: 'search', component: Search, meta:{ title:'文献检索' } },
    { path: '/analysis', name: 'analysis', component: Analysis, meta:{ title:'智能分析' } },
    { path: '/tools', name: 'tools', component: Tools, meta:{ title:'工具中心' } },
    { path: '/me', name: 'me', component: Me, meta:{ title:'个人中心' } },

    { path: '/hot', name:'hot', component: Hot, meta:{ title:'热门检索' } },
    { path: '/sources', name:'sources', component: Sources, meta:{ title:'文献库速查' } },
    { path: '/templates', name:'templates', component: Templates, meta:{ title:'报告模板' } },
    { path: '/updates', name:'updates', component: Updates, meta:{ title:'最近更新' } },

    { path: '/help/tutorial', name:'tutorial', component: Tutorial, meta:{ title:'使用教程' } },
    { path: '/help/support', name:'support', component: Support, meta:{ title:'在线客服' } },
    { path: '/help/feedback', name:'feedback', component: Feedback, meta:{ title:'意见反馈' } },
  ],
})
