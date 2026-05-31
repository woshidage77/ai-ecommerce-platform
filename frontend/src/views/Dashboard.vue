<template>
  <div class="dashboard">
    <el-row :gutter="20" class="stat-row">
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-inner">
            <div class="stat-icon" style="background:#e6f7ff;"><el-icon :size="28" color="#1890ff"><Goods /></el-icon></div>
            <div class="stat-info">
              <div class="stat-value">{{ productStats.productCount }}</div>
              <div class="stat-label">商品总数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-inner">
            <div class="stat-icon" style="background:#f6ffed;"><el-icon :size="28" color="#52c41a"><Tickets /></el-icon></div>
            <div class="stat-info">
              <div class="stat-value">{{ orderStats.orderCount }}</div>
              <div class="stat-label">订单总数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-inner">
            <div class="stat-icon" style="background:#fff7e6;"><el-icon :size="28" color="#fa8c16"><Money /></el-icon></div>
            <div class="stat-info">
              <div class="stat-value">¥{{ orderStats.totalRevenue.toFixed(2) }}</div>
              <div class="stat-label">总营收</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-inner">
            <div class="stat-icon" style="background:#f9f0ff;"><el-icon :size="28" color="#722ed1"><Warning /></el-icon></div>
            <div class="stat-info">
              <div class="stat-value">{{ orderStats.pendingCount }}</div>
              <div class="stat-label">待处理订单</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top:20px">
      <el-col :span="14">
        <el-card>
          <template #header><span style="font-weight:600">热门商品</span></template>
          <el-table :data="productStore.hotProducts" stripe size="small">
            <el-table-column prop="name" label="商品名称" min-width="180" />
            <el-table-column prop="brand" label="品牌" width="100" />
            <el-table-column prop="price" label="价格" width="100">
              <template #default="{ row }">¥{{ row.price }}</template>
            </el-table-column>
            <el-table-column prop="stock" label="库存" width="80" />
            <el-table-column prop="status" label="状态" width="80">
              <template #default="{ row }">
                <el-tag :type="row.status === 1 ? 'success' : 'info'" size="small">
                  {{ row.status === 1 ? '上架' : '下架' }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
      <el-col :span="10">
        <el-card>
          <template #header><span style="font-weight:600">订单概览</span></template>
          <div class="order-overview">
            <div class="overview-item" v-for="o in orderStore.orders.slice(0,5)" :key="o.id" @click="$router.push('/order')">
              <div class="ov-left">
                <span class="ov-no">{{ o.orderNo }}</span>
                <span class="ov-name">{{ o.receiverName }}</span>
              </div>
              <div class="ov-right">
                <span class="ov-amount">¥{{ o.totalAmount }}</span>
                <el-tag :type="statusType(o.status)" size="small">{{ statusText(o.status) }}</el-tag>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top:20px">
      <el-col :span="24">
        <el-card>
          <template #header><span style="font-weight:600">AI 工具</span></template>
          <div class="ai-tools">
            <el-button type="primary" size="large" @click="$router.push('/ai/copy')" style="margin-right:16px">
              <el-icon><MagicStick /></el-icon> AI 生成商品文案
            </el-button>
            <el-button type="success" size="large" @click="$router.push('/ai/service')" style="margin-right:16px">
              <el-icon><ChatDotRound /></el-icon> AI 客服对话
            </el-button>
            <el-button type="warning" size="large" @click="$router.push('/ai/search')">
              <el-icon><Search /></el-icon> AI 智能搜索
            </el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { useProductStore } from '../store/product'
import { useOrderStore } from '../store/order'
import { computed } from 'vue'

const productStore = useProductStore()
const orderStore = useOrderStore()

const productStats = computed(() => productStore.stats)
const orderStats = computed(() => orderStore.stats)

const statusMap = { 0: '待支付', 1: '已支付', 2: '已发货', 3: '已完成', '-1': '已取消' }
const statusType = (s) => ({ 0: 'warning', 1: 'primary', 2: 'success', 3: 'success', '-1': 'info' }[s])
const statusText = (s) => statusMap[s] || '未知'
</script>

<style scoped>
.stat-row { margin-bottom: 0; }
.stat-card { cursor: default; }
.stat-inner { display: flex; align-items: center; gap: 16px; }
.stat-icon { width: 56px; height: 56px; display: flex; align-items: center; justify-content: center; border-radius: 8px; }
.stat-value { font-size: 24px; font-weight: 600; color: #303133; }
.stat-label { font-size: 13px; color: #909399; margin-top: 2px; }
.ai-tools { padding: 8px 0; display: flex; }
.order-overview { display: flex; flex-direction: column; gap: 4px; }
.overview-item { display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; border-radius: 6px; cursor: pointer; transition: background 0.2s; }
.overview-item:hover { background: #f5f7fa; }
.ov-left { display: flex; flex-direction: column; }
.ov-no { font-size: 13px; font-weight: 600; color: #303133; }
.ov-name { font-size: 12px; color: #909399; }
.ov-right { display: flex; align-items: center; gap: 8px; }
.ov-amount { font-size: 14px; font-weight: 600; color: #e6a23c; }
</style>