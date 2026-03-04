<template>
  <InfoPageTemplate :icon="MagicStick" title="专利智能分析" desc="围绕低空经济领域，一键生成专利分析概览：申请趋势、技术热点、竞争布局与潜在空白。">
    <template #actions>
      <el-button type="primary" @click="gen">生成示例报告</el-button>
    </template>

    <el-alert type="success" show-icon title="说明">
      <template #default>
        本页面为 Demo：点击“生成示例报告”会在个人中心写入一条“专利分析报告”资产，用于演示报告管理流程。
      </template>
    </el-alert>

    <div style="margin-top:14px;">
      <div class="section-title"><div class="dot"></div><div>报告结构（建议）</div></div>
      <el-steps :active="3" align-center>
        <el-step title="数据准备" description="多库专利去重、同族合并、申请人名称与分类号清洗" />
        <el-step title="技术与布局洞察" description="申请趋势、技术方向分布、主要申请人/地区对比" />
        <el-step title="潜在空白与风险" description="尚未被大量布局的细分方向、可能的侵权风险提示" />
        <el-step title="输出报告" description="支持导出分析报告与专利清单，便于立项/申报引用" />
      </el-steps>
    </div>

    <div style="margin-top:14px;">
      <div class="section-title"><div class="dot"></div><div>示例内容</div></div>
      <el-collapse>
        <el-collapse-item name="1" title="1) 技术热点与布局方向">
          <ul>
            <li>无人机系统：多旋翼/固定翼/垂直起降（VTOL）、任务载荷一体化设计。</li>
            <li>eVTOL 与城市空中交通：动力系统冗余、噪声控制、适航与安全冗余设计。</li>
            <li>飞控与感知：飞行控制算法、低空监视雷达、视觉/雷达/IMU 融合避障。</li>
            <li>低空通信与 UTM：5G-A/数传链路、空地一体化网络、低空交通管理平台。</li>
          </ul>
        </el-collapse-item>
        <el-collapse-item name="2" title="2) 可能的空白与机会点">
          <ul>
            <li>特定场景（如海岛/山区/极端气象）的低空物流与应急救援解决方案布局较少。</li>
            <li>低空基础设施（机巢、起降场）标准化设计、维护与运维管理类专利相对稀缺。</li>
            <li>监管与安全（电子围栏、反无人机、适航合规）的系统化解决方案仍有空间。</li>
          </ul>
        </el-collapse-item>
        <el-collapse-item name="3" title="3) 推荐专利与后续动作">
          <div class="muted">
            可按法律状态/相关度/新颖度排序，结合同族与引证关系，支持一键收藏与导出清单，便于撰写方案或规避现有专利。
          </div>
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
