<template>
  <el-container class="layout-container">
    <el-aside width="220px" class="aside">
      <div class="logo">
        <el-icon :size="24"><Shop /></el-icon>
        <span>AI 电商平台</span>
      </div>
      <el-menu
        :default-active="activeMenu"
        router
        background-color="#1d1e2c"
        text-color="#a0a8c0"
        active-text-color="#fff"
      >
        <el-menu-item index="/dashboard">
          <el-icon><Odometer /></el-icon>
          <span>仪表盘</span>
        </el-menu-item>
        <el-sub-menu index="product-group">
          <template #title>
            <el-icon><Goods /></el-icon>
            <span>商品管理</span>
          </template>
          <el-menu-item index="/product">商品列表</el-menu-item>
        </el-sub-menu>
        <el-menu-item index="/order">
          <el-icon><Tickets /></el-icon>
          <span>订单管理</span>
        </el-menu-item>
        <el-sub-menu index="ai-group">
          <template #title>
            <el-icon><MagicStick /></el-icon>
            <span>AI 智能工具</span>
          </template>
          <el-menu-item index="/ai/copy">文案生成</el-menu-item>
          <el-menu-item index="/ai/service">AI 客服</el-menu-item>
          <el-menu-item index="/ai/search">智能搜索</el-menu-item>
        </el-sub-menu>
      </el-menu>
      <div class="aside-footer">
        <el-button text style="color:#a0a8c0;width:100%" @click="handleReset">
          <el-icon><RefreshRight /></el-icon> 重置演示数据
        </el-button>
      </div>
    </el-aside>
    <el-container>
      <el-header class="header">
        <div class="header-left">
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item>{{ route.meta.title }}</el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        <div class="header-right">
          <el-tag type="success" size="small" effect="plain">AI 已连接</el-tag>
          <span class="username">{{ userStore.username || 'admin' }}</span>
          <el-button text @click="handleLogout">退出</el-button>
        </div>
      </el-header>
      <el-main class="main-content">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessageBox, ElMessage } from 'element-plus'
import { useUserStore } from '../store/user'
import { useProductStore } from '../store/product'
import { useOrderStore } from '../store/order'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const productStore = useProductStore()
const orderStore = useOrderStore()

const activeMenu = computed(() => route.path)

const handleLogout = () => {
  userStore.logout()
  router.push('/login')
}

const handleReset = async () => {
  try {
    await ElMessageBox.confirm('将恢复所有商品和订单为初始演示数据，当前修改将丢失。', '重置确认', { type: 'warning' })
    productStore.reset()
    orderStore.reset()
    ElMessage.success('数据已重置为演示状态')
  } catch {}
}
</script>

<style scoped>
.layout-container { height: 100vh; }
.aside { background: #1d1e2c; display: flex; flex-direction: column; }
.logo { height: 56px; display: flex; align-items: center; gap: 10px; padding: 0 20px; color: #fff; font-size: 16px; font-weight: 600; border-bottom: 1px solid #2a2b3d; }
.aside-footer { margin-top: auto; padding: 16px; border-top: 1px solid #2a2b3d; }
.header { background: #fff; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e4e7ed; padding: 0 20px; }
.header-left { display: flex; align-items: center; gap: 12px; }
.header-right { display: flex; align-items: center; gap: 16px; }
.username { color: #303133; font-size: 14px; }
.main-content { background: #f5f7fa; padding: 20px; overflow-y: auto; }
</style>