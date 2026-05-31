<template>
  <div class="order-list">
    <el-card>
      <div class="toolbar">
        <el-button type="primary" @click="openCreateDialog">
          <el-icon><Plus /></el-icon> 新建订单
        </el-button>
        <el-select v-model="statusFilter" placeholder="订单状态" clearable style="width:140px;margin-left:12px">
          <el-option label="待支付" :value="0" />
          <el-option label="已支付" :value="1" />
          <el-option label="已发货" :value="2" />
          <el-option label="已完成" :value="3" />
          <el-option label="已取消" :value="-1" />
        </el-select>
        <el-button style="margin-left:auto" @click="store.reset" text>
          <el-icon><RefreshRight /></el-icon> 重置数据
        </el-button>
      </div>

      <el-table :data="filteredOrders" stripe style="margin-top:16px">
        <el-table-column prop="id" label="ID" width="70" />
        <el-table-column prop="orderNo" label="订单号" width="160" />
        <el-table-column prop="receiverName" label="收货人" width="100" />
        <el-table-column prop="totalAmount" label="金额" width="110">
          <template #default="{ row }">¥{{ Number(row.totalAmount).toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="statusType(row.status)" size="small">{{ statusText(row.status) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="receiverAddress" label="收货地址" min-width="200" show-overflow-tooltip />
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column label="操作" width="220" fixed="right">
          <template #default="{ row }">
            <el-button v-if="row.status === 0" text type="primary" @click="pay(row)">支付</el-button>
            <el-button v-if="row.status === 1" text type="success" @click="ship(row)">发货</el-button>
            <el-button v-if="row.status === 2" text type="primary" @click="complete(row)">完成</el-button>
            <el-button v-if="row.status === 0 || row.status === 1" text type="danger" @click="cancel(row)">取消</el-button>
            <el-button text @click="showDetail(row)">详情</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="table-footer">共 {{ filteredOrders.length }} 笔订单</div>
    </el-card>

    <!-- 订单详情弹窗 -->
    <el-dialog v-model="detailVisible" title="订单详情" width="600px">
      <template v-if="detailOrder">
        <el-descriptions :column="2" border size="small">
          <el-descriptions-item label="订单号">{{ detailOrder.orderNo }}</el-descriptions-item>
          <el-descriptions-item label="状态"><el-tag :type="statusType(detailOrder.status)" size="small">{{ statusText(detailOrder.status) }}</el-tag></el-descriptions-item>
          <el-descriptions-item label="收货人">{{ detailOrder.receiverName }}</el-descriptions-item>
          <el-descriptions-item label="电话">{{ detailOrder.receiverPhone }}</el-descriptions-item>
          <el-descriptions-item label="地址" :span="2">{{ detailOrder.receiverAddress }}</el-descriptions-item>
          <el-descriptions-item label="总金额">¥{{ Number(detailOrder.totalAmount).toFixed(2) }}</el-descriptions-item>
          <el-descriptions-item label="实付">¥{{ Number(detailOrder.payAmount || 0).toFixed(2) }}</el-descriptions-item>
          <el-descriptions-item label="创建时间" :span="2">{{ detailOrder.createTime }}</el-descriptions-item>
        </el-descriptions>
        <div style="margin-top:16px">
          <h4 style="margin-bottom:8px">商品明细</h4>
          <el-table :data="detailOrder.items" size="small" border>
            <el-table-column prop="productName" label="商品" />
            <el-table-column prop="price" label="单价" width="100"><template #default="{ row }">¥{{ row.price }}</template></el-table-column>
            <el-table-column prop="quantity" label="数量" width="70" />
            <el-table-column prop="totalPrice" label="小计" width="100"><template #default="{ row }">¥{{ row.totalPrice }}</template></el-table-column>
          </el-table>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useOrderStore } from '../../store/order'

const store = useOrderStore()
const statusFilter = ref(null)
const detailVisible = ref(false)
const detailOrder = ref(null)

const statusMap = { 0: '待支付', 1: '已支付', 2: '已发货', 3: '已完成', '-1': '已取消' }
const statusType = (s) => ({ 0: 'warning', 1: 'primary', 2: 'success', 3: 'success', '-1': 'info' }[s])
const statusText = (s) => statusMap[s] || '未知'

const filteredOrders = computed(() => {
  if (statusFilter.value === null || statusFilter.value === '') return store.orders
  return store.orders.filter(o => o.status === statusFilter.value)
})

const pay = (row) => { store.updateStatus(row.id, 1); ElMessage.success('已支付') }
const ship = (row) => { store.updateStatus(row.id, 2); ElMessage.success('已发货') }
const complete = (row) => { store.updateStatus(row.id, 3); ElMessage.success('已完成') }
const cancel = async (row) => {
  await ElMessageBox.confirm('确定取消该订单？', '提示', { type: 'warning' })
  store.cancel(row.id)
  ElMessage.success('已取消')
}

const showDetail = (row) => { detailOrder.value = row; detailVisible.value = true }
const openCreateDialog = () => {
  ElMessage.info('新建订单功能：选择商品后自动生成。当前演示模式下可在商品详情页体验。')
}
</script>

<style scoped>
.toolbar { display: flex; align-items: center; }
.table-footer { margin-top: 12px; color: #909399; font-size: 13px; }
</style>