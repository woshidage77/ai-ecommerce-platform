<template>
  <div class="product-detail">
    <el-page-header @back="$router.back()" content="商品详情" style="margin-bottom:20px" />

    <el-card v-if="product">
      <template #header>
        <div style="display:flex;align-items:center;gap:12px">
          <span style="font-size:18px;font-weight:600">{{ product.name }}</span>
          <el-tag :type="product.status === 1 ? 'success' : 'info'">{{ product.status === 1 ? '上架' : '下架' }}</el-tag>
        </div>
      </template>

      <el-descriptions :column="2" border>
        <el-descriptions-item label="商品 ID">{{ product.id }}</el-descriptions-item>
        <el-descriptions-item label="品牌">{{ product.brand || '-' }}</el-descriptions-item>
        <el-descriptions-item label="价格">¥{{ Number(product.price).toFixed(2) }}</el-descriptions-item>
        <el-descriptions-item label="库存">{{ product.stock }} 件</el-descriptions-item>
        <el-descriptions-item label="分类">数码电子</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ product.createTime || '-' }}</el-descriptions-item>
        <el-descriptions-item label="参数" :span="2">
          <div v-if="params" class="param-tags">
            <el-tag v-for="(v, k) in params" :key="k" type="info" size="small" style="margin-right:6px;margin-bottom:4px">
              {{ k }}: {{ v }}
            </el-tag>
          </div>
          <span v-else>-</span>
        </el-descriptions-item>
        <el-descriptions-item label="描述" :span="2">{{ product.description || '-' }}</el-descriptions-item>
      </el-descriptions>

      <div style="margin-top:24px">
        <el-button type="primary" @click="generateCopy" :loading="genLoading">
          <el-icon><MagicStick /></el-icon> AI 生成文案
        </el-button>
      </div>

      <el-divider v-if="aiResult" />

      <div v-if="aiResult" class="ai-result">
        <h4>AI 生成结果</h4>
        <div class="ai-field">
          <span class="ai-label">标题</span>
          <p class="ai-value title">{{ aiResult.title }}</p>
        </div>
        <div class="ai-field">
          <span class="ai-label">卖点</span>
          <div class="selling-points">
            <el-tag v-for="(sp, i) in aiResult.selling_points" :key="i" effect="dark" type="success" style="margin-right:6px;margin-bottom:6px">{{ sp }}</el-tag>
          </div>
        </div>
        <div class="ai-field">
          <span class="ai-label">描述</span>
          <p class="ai-value desc">{{ aiResult.description }}</p>
        </div>
        <el-button type="primary" size="small" @click="copyResult" style="margin-top:12px">
          <el-icon><CopyDocument /></el-icon> 复制文案
        </el-button>
      </div>
    </el-card>

    <el-empty v-else description="商品不存在" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useProductStore } from '../../store/product'
import { productApi } from '../../api'

const route = useRoute()
const store = useProductStore()
const genLoading = ref(false)
const aiResult = ref(null)

const product = computed(() => store.getById(route.params.id))

const params = computed(() => {
  if (!product.value?.parameters) return null
  try { return JSON.parse(product.value.parameters) } catch { return null }
})

const generateCopy = async () => {
  genLoading.value = true
  try {
    const res = await productApi.aiCopy(product.value.name, product.value.parameters || '')
    aiResult.value = res.data
  } catch (e) { ElMessage.error('AI 服务调用失败，请确认 AI 服务已启动') }
  finally { genLoading.value = false }
}

const copyResult = () => {
  if (!aiResult.value) return
  const text = `【${aiResult.value.title}】\n\n核心卖点：\n${aiResult.value.selling_points.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n${aiResult.value.description}`
  navigator.clipboard.writeText(text)
  ElMessage.success('已复制到剪贴板')
}
</script>

<style scoped>
.param-tags { display: flex; flex-wrap: wrap; }
.ai-result { background: #f9fafc; padding: 20px; border-radius: 8px; }
.ai-result h4 { margin-bottom: 16px; color: #722ed1; }
.ai-field { margin-bottom: 16px; }
.ai-label { display: inline-block; font-weight: 600; color: #606266; width: 50px; }
.ai-value { color: #303133; margin-top: 4px; }
.ai-value.title { font-size: 18px; font-weight: 600; }
.ai-value.desc { line-height: 1.8; }
</style>