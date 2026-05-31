<template>
  <div class="ai-search">
    <el-card>
      <template #header>
        <div class="card-header">
          <span><el-icon><Search /></el-icon> AI 智能语义搜索</span>
          <el-tag type="warning" size="small">DeepSeek 驱动</el-tag>
        </div>
      </template>

      <div class="search-hero">
        <p class="hero-desc">不是关键词匹配，而是真正理解你的需求。试试用自然语言描述你想要的东西。</p>
        <el-input v-model="query" size="large" placeholder='例如："适合学生党的平价机械键盘"' clearable
          @keyup.enter="search" class="search-input">
          <template #prefix><el-icon><Search /></el-icon></template>
          <template #append>
            <el-button type="primary" @click="search" :loading="loading" :icon="Search">
              智能搜索
            </el-button>
          </template>
        </el-input>
      </div>

      <div v-if="result" class="search-result" v-loading="loading">
        <el-divider />

        <div class="result-section">
          <div class="section-label">🔍 识别关键词</div>
          <div class="keyword-tags">
            <el-tag v-for="kw in result.matched_keywords" :key="kw" effect="dark" size="large" style="margin-right:8px;margin-bottom:8px">
              {{ kw }}
            </el-tag>
          </div>
        </div>

        <div class="result-section">
          <div class="section-label">💡 推荐思路</div>
          <div class="recommendation">{{ result.recommendations }}</div>
        </div>

        <div class="result-section" v-if="result.suggested_filters?.length">
          <div class="section-label">🎯 建议筛选</div>
          <div class="filter-tags">
            <el-tag v-for="f in result.suggested_filters" :key="f" type="success" size="large" effect="plain" style="margin-right:8px;margin-bottom:8px">
              {{ f }}
            </el-tag>
          </div>
        </div>
      </div>
    </el-card>

    <el-card style="margin-top:16px">
      <template #header><span>试试这些搜索</span></template>
      <div class="try-searches">
        <el-tag v-for="s in suggestions" :key="s" class="try-tag" @click="query = s; search()" type="info">
          {{ s }}
        </el-tag>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { productApi } from '../../api'

const query = ref('')
const result = ref(null)
const loading = ref(false)

const suggestions = [
  '适合学生党的平价机械键盘',
  '夏天通勤穿的透气运动鞋',
  '送给父母的健康礼物',
  '办公用的静音鼠标',
  '百元以内的高颜值水杯',
  '适合新手玩家的游戏耳机',
]

const search = async () => {
  if (!query.value.trim()) return
  loading.value = true
  result.value = null
  try {
    const res = await productApi.aiSearch(query.value)
    if (res.data?.results?.length) {
      result.value = res.data.results[0]
    } else if (res.data) {
      result.value = res.data
    }
  } catch {
    // handled
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
}
.search-hero {
  text-align: center;
  padding: 32px 0 16px;
}
.hero-desc {
  color: #909399;
  font-size: 14px;
  margin-bottom: 24px;
}
.search-input {
  max-width: 640px;
}
.search-result {
  padding: 16px 0;
}
.result-section {
  margin-bottom: 24px;
}
.section-label {
  font-weight: 600;
  color: #303133;
  margin-bottom: 12px;
  font-size: 15px;
}
.recommendation {
  color: #606266;
  line-height: 1.8;
  background: #f9fafc;
  padding: 16px;
  border-radius: 8px;
}
.try-searches {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.try-tag {
  cursor: pointer;
}
.try-tag:hover {
  opacity: 0.8;
}
</style>
