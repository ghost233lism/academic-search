<template>
  <InfoPageTemplate :icon="MagicStick" title="智能分析" desc="一键生成文献分析报告：热点主题、研究空白、方法脉络与代表性文献。">
    <template #actions>
      <el-button type="primary" @click="gen">生成示例报告</el-button>
    </template>

    <el-alert type="success" show-icon title="说明">
      <template #default>
        本页面为 Demo：点击“生成示例报告”会在个人中心写入一条“报告资产”，用于演示报告管理流程。
      </template>
    </el-alert>

    <div style="margin-top:14px;">
      <div class="section-title"><div class="dot"></div><div>报告结构（建议）</div></div>
      <el-steps :active="3" align-center>
        <el-step title="数据准备" description="检索结果去重、术语标准化、元数据校验" />
        <el-step title="主题洞察" description="热点主题、主题演化、关键方法/数据集" />
        <el-step title="研究空白" description="不足与机会点、跨域迁移、可复现性问题" />
        <el-step title="输出报告" description="可下载、可分享、可追溯引用" />
      </el-steps>
    </div>

    <div style="margin-top:14px;">
      <div class="section-title"><div class="dot"></div><div>示例内容</div></div>
      <el-collapse>
        <el-collapse-item name="1" title="1) 热点主题">
          <ul>
            <li>多模态大模型：跨模态对齐与检索增强生成</li>
            <li>AI for Science：材料/药物发现中的代理与自动化实验</li>
            <li>隐私与治理：联邦学习、差分隐私、合规审计</li>
          </ul>
        </el-collapse-item>
        <el-collapse-item name="2" title="2) 研究空白">
          <ul>
            <li>数据集偏差与评测缺口：跨域泛化能力不足</li>
            <li>可解释性与可复现性：缺少统一的可追溯链路</li>
            <li>落地成本：算力/标注/流程集成门槛较高</li>
          </ul>
        </el-collapse-item>
        <el-collapse-item name="3" title="3) 推荐阅读">
          <div class="muted">可按被引/相关度/新颖度排序，并支持一键收藏。</div>
        </el-collapse-item>
      </el-collapse>
    </div>
  </InfoPageTemplate>
</template>

<script setup>
import InfoPageTemplate from '../components/InfoPageTemplate.vue'
import { MagicStick } from '@element-plus/icons-vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '../store/user'
import { ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()
const user = useUserStore()

function gen(){
  const q = String(route.query.q || '未指定检索词').trim()
  const id = user.addReport(`文献分析报告：${q}`)
  ElMessage.success('已生成示例报告，并写入个人中心')
  router.push({ path:'/me', query:{ tab:'reports', focus:id } })
}
</script>
