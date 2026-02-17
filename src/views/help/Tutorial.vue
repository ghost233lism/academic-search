<template>
  <InfoPageTemplate :icon="Guide" title="使用教程" desc="图文式讲解核心功能（检索、分析、工具使用），降低新手使用门槛。">
    <div class="section-title"><div class="dot"></div><div>快速上手</div></div>
    <el-steps :active="2" align-center>
      <el-step title="输入检索词" description="在首页大检索框输入主题/作者/关键词" />
      <el-step title="使用高级检索" description="按类型/年份/领域/来源库精筛" />
      <el-step title="一键智能分析" description="生成热点主题、研究空白与推荐阅读" />
      <el-step title="沉淀资产" description="收藏、报告、历史在个人中心统一管理" />
    </el-steps>

    <div style="margin-top:14px;">
      <div class="section-title"><div class="dot"></div><div>常见操作</div></div>
      <el-collapse>
        <el-collapse-item name="1" title="如何做高质量检索？">
          <ul>
            <li>先宽后窄：用通用关键词召回，再用年份/领域/来源库精筛。</li>
            <li>用标准术语：同义词/缩写尽量归一，提高检索一致性。</li>
            <li>关注代表性：优先阅读被引高、口碑好、近期综述/基准论文。</li>
          </ul>
        </el-collapse-item>
        <el-collapse-item name="2" title="如何解读热点趋势？">
          <ul>
            <li>观察多个主题的相对变化，而非单一曲线高低。</li>
            <li>结合里程碑事件：新基准、新数据集、新模型范式。</li>
          </ul>
        </el-collapse-item>
        <el-collapse-item name="3" title="如何利用报告模板？">
          <ul>
            <li>项目申报：强调研究空白与可行路线，输出可量化指标。</li>
            <li>学术研究：强调方法谱系、代表性论文与复现要点。</li>
          </ul>
        </el-collapse-item>
      </el-collapse>
    </div>
  </InfoPageTemplate>
</template>

<script setup>
import InfoPageTemplate from '../../components/InfoPageTemplate.vue'
import { Guide } from '@element-plus/icons-vue'
</script>
