<template>
  <InfoPageTemplate :icon="ChatLineSquare" title="意见反馈" desc="支持提交功能建议、问题反馈，持续优化平台体验。">
    <el-form label-position="top" class="feedback-form">
      <el-form-item label="反馈类型" class="half">
        <el-select v-model="form.type" placeholder="请选择">
          <el-option label="功能建议" value="feature" />
          <el-option label="问题反馈" value="bug" />
          <el-option label="数据问题" value="data" />
          <el-option label="其他" value="other" />
        </el-select>
      </el-form-item>
      <el-form-item label="标题" class="half">
        <el-input v-model="form.title" placeholder="一句话概括你的反馈" />
      </el-form-item>
      <el-form-item label="详细描述" class="full">
        <el-input v-model="form.detail" type="textarea" :rows="6" placeholder="描述复现步骤、期望行为、实际行为等…" />
      </el-form-item>
      <el-form-item label="联系方式（可选）" class="full">
        <el-input v-model="form.contact" placeholder="邮箱/微信/手机号（仅演示，不会发送）" />
      </el-form-item>

      <el-alert type="info" show-icon title="隐私提示" class="full">
        <template #default>该页面仅做前端演示，不会上传任何数据。接入后端后可加入脱敏与权限控制。</template>
      </el-alert>

      <div class="form-actions full">
        <el-button @click="reset">重置</el-button>
        <el-button type="primary" @click="submit">提交</el-button>
      </div>
    </el-form>
  </InfoPageTemplate>
</template>

<script setup>
import InfoPageTemplate from '../../components/InfoPageTemplate.vue'
import { ChatLineSquare } from '@element-plus/icons-vue'
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'

const form = reactive({ type: 'feature', title: '', detail: '', contact: '' })
function reset(){ form.type='feature'; form.title=''; form.detail=''; form.contact='' }
function submit(){ ElMessage.success('已提交。感谢你的反馈！'); reset() }
</script>

<style scoped lang="scss">
.feedback-form{
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 14px;
  width: 100%;
}
.half{ grid-column: span 1; }
.full{ grid-column: 1 / -1; }
.form-actions{
  margin-top: 6px;
  display:flex;
  justify-content: flex-end;
  gap:10px;
}
@media (max-width: 760px){
  .feedback-form{ grid-template-columns: 1fr; }
  .half{ grid-column: 1 / -1; }
}
</style>
