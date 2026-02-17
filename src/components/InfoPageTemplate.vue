<template>
  <div class="container">
    <el-card class="card page-card">
      <div class="head">
        <div class="title-row">
          <el-icon class="icon"><component :is="icon" /></el-icon>
          <div>
            <div class="title">{{ title }}</div>
            <div class="muted desc">{{ desc }}</div>
          </div>
        </div>
        <div class="actions">
          <slot name="actions" />
        </div>
      </div>

      <div class="soft-divider" style="margin: 14px 0;"></div>

      <div class="content">
        <slot />
      </div>
    </el-card>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  desc: { type: String, default: '' },
  icon: { type: [Object, Function], default: null }
})
</script>

<style scoped lang="scss">
.page-card{ padding: 6px 4px; }
.head{ display:flex; align-items:flex-start; justify-content: space-between; gap: 12px; }
.title-row{ display:flex; align-items:flex-start; gap: 12px; }
.icon{ margin-top: 2px; font-size: 18px; color: var(--brand); }
.title{ font-size: 18px; font-weight: 900; letter-spacing: .2px; }
.desc{ margin-top: 4px; }
.content{ line-height: 1.75; }
</style>
