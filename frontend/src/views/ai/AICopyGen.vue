<template>
  <div class="ai-copy">
    <el-card>
      <template #header>
        <div class="card-header">
          <span><el-icon><MagicStick /></el-icon> AI 商品文案生成</span>
          <el-tag type="warning" size="small">DeepSeek 驱动</el-tag>
        </div>
      </template>

      <el-form :model="form" label-width="100px" style="max-width:640px">
        <el-form-item label="商品名称">
          <el-input v-model="form.name" placeholder="例如：无线蓝牙耳机 Pro" size="large" />
        </el-form-item>
        <el-form-item label="商品参数">
          <el-input v-model="form.parameters" type="textarea" :rows="3" placeholder="例如：蓝牙5.3、40小时续航、主动降噪" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" size="large" @click="generate" :loading="loading">
            <el-icon><MagicStick /></el-icon> 生成文案
          </el-button>
        </el-form-item>
      </el-form>

      <el-divider v-if="result" />

      <div v-if="result" class="result-card">
        <div class="result-section">
          <div class="section-label">标题</div>
          <div class="title-text">{{ result.title }}</div>
        </div>

        <div class="result-section">
          <div class="section-label">核心卖点</div>
          <div class="selling-points">
            <el-tag v-for="(sp, i) in result.selling_points" :key="i" effect="dark" type="success" size="large" style="margin-right:8px;margin-bottom:8px">
              {{ sp }}
            </el-tag>
          </div>
        </div>

        <div class="result-section">
          <div class="section-label">商品描述</div>
          <div class="desc-text">{{ result.description }}</div>
        </div>

        <div class="actions">
          <el-button type="primary" @click="copyAll">
            <el-icon><CopyDocument /></el-icon> 一键复制
          </el-button>
        </div>
      </div>
    </el-card>

    <!-- Quick examples -->
    <el-card style="margin-top:16px">
      <template #header><span>快速示例</span></template>
      <div class="examples">
        <el-tag v-for="ex in examples" :key="ex.name" class="example-tag" @click="useExample(ex)" type="info">
          {{ ex.name }}
        </el-tag>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { productApi } from '../../api'

const form = reactive({ name: '', parameters: '' })
const result = ref(null)
const loading = ref(false)

const examples = [
  { name: '机械键盘', params: '87键、热插拔、红轴、RGB背光、PBT键帽' },
  { name: '夏季运动跑鞋', params: '飞织面料、橡胶防滑底、轻便透气、39-45码' },
  { name: '智能护眼台灯', params: '12W、无级调光、3000K-6500K色温、APP控制' },
  { name: '保温杯', params: '316不锈钢、500ml、24小时保温、真空双层' },
]

const generate = async () => {
  if (!form.name.trim()) {
    ElMessage.warning('请输入商品名称')
    return
  }
  loading.value = true
  try {
    const res = await productApi.aiCopy(form.name, form.parameters)
    result.value = res.data
  } finally {
    loading.value = false
  }
}

const useExample = (ex) => {
  form.name = ex.name
  form.parameters = ex.params
}

const copyAll = () => {
  if (!result.value) return
  const text = `【${result.value.title}】\n\n卖点：\n${result.value.selling_points.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n${result.value.description}`
  navigator.clipboard.writeText(text)
  ElMessage.success('已复制到剪贴板')
}
</script>

<style scoped>
.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
}
.result-card {
  background: #f9fafc;
  padding: 24px;
  border-radius: 8px;
}
.result-section {
  margin-bottom: 20px;
}
.section-label {
  font-size: 13px;
  font-weight: 600;
  color: #909399;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 1px;
}
.title-text {
  font-size: 20px;
  font-weight: 600;
  color: #303133;
}
.desc-text {
  color: #606266;
  line-height: 1.8;
  white-space: pre-wrap;
}
.actions {
  margin-top: 24px;
}
.examples {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.example-tag {
  cursor: pointer;
}
.example-tag:hover {
  opacity: 0.8;
}
</style>
