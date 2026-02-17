<template>
  <div class="home-page">
    <section class="hero-band">
      <img class="hero-bg" src="../assets/hero-bg.svg" alt="" />
      <div class="container hero-inner">
        <div class="hero-copy">
          <!-- <div class="kicker">文献智检平台</div> -->
          <h1 class="headline">一站式文献智能检索与热点洞察</h1>
          <div class="lead">
            支持多维检索（标题 / 关键词 / 作者），实时术语联想，快速生成热点主题与研究空白的分析报告。
          </div>
        </div>
        <HomeHeroSearch />
      </div>
    </section>

    <section class="content-band">
      <div class="container content-inner">
        <div class="section-panel">
          <div class="section-title">
            <div class="dot"></div><div>常用功能</div>
            <div class="muted section-sub">快速进入高频模块</div>
          </div>
          <QuickEntryGrid />
        </div>

        <div class="section-panel">
          <div class="section-title">
            <div class="dot"></div><div>数据洞察</div>
            <div class="muted section-sub">趋势 · 分布</div>
          </div>
          <InsightsPanel />
        </div>

        <div class="section-panel">
          <div class="section-title">
            <div class="dot"></div><div>高价值文献推荐</div>
            <div class="muted section-sub">收藏 · 介绍 </div>
          </div>
          <RecommendationPanel />
        </div>

        <div class="section-panel">
          <div class="section-title">
            <div class="dot"></div><div>服务支持</div>
            <div class="muted section-sub">教程 · 客服 · 反馈</div>
          </div>
          <SupportPanel />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import HomeHeroSearch from './home/HomeHeroSearch.vue'
import QuickEntryGrid from './home/QuickEntryGrid.vue'
import InsightsPanel from './home/InsightsPanel.vue'
import RecommendationPanel from './home/RecommendationPanel.vue'
import SupportPanel from './home/SupportPanel.vue'
</script>

<style scoped lang="scss">
.home-page{
  margin: -18px 0 -26px;
}
.hero-band{
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, #1366de 0%, #1e73ea 55%, #247bf0 100%);
  padding: 34px 0 30px;
}
.hero-bg{
  position: absolute;
  inset: 0;
  width: 100%; height: 100%;
  object-fit: cover;
  opacity: .25;
  pointer-events: none;
}

.hero-inner{
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.hero-copy{ text-align: center; }
.kicker{
  display:inline-flex;
  padding: 6px 12px;
  border-radius: 99px;
  background: rgba(255,255,255,.16);
  color: rgba(255,255,255,.92);
  font-weight: 700;
  font-size: 12px;
}
.headline{
  margin: 12px 0 10px;
  font-size: 38px;
  letter-spacing: .2px;
  color: #fff;
}
.lead{
  max-width: 900px;
  margin: 0 auto;
  color: rgba(255,255,255,.86);
}

.content-band{
  background: #f2f4f8;
  padding: 20px 0 32px;
}
.content-inner{
  display: grid;
  gap: 14px;
}
.section-panel{
  background: #fff;
  border-radius: 12px;
  padding: 14px 16px 16px;
  border: 1px solid rgba(0,0,0,.06);
}
.section-panel :deep(.section-title){
  margin: 0 0 12px;
}
.section-sub{ margin-left: auto; }

@media (max-width: 980px){
  .home-page{ margin: -18px 0 -26px; }
  .hero-band{ padding: 24px 0 22px; }
  .hero-copy{ text-align: left; }
  .headline{ font-size: 30px; }
  .lead{ margin: 0; }
  .section-sub{ display: none; }
}
</style>
