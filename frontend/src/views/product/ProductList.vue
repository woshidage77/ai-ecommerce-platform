<template>
  <div class="product-list">
    <el-card>
      <div class="toolbar">
        <el-button type="primary" @click="openAddDialog">
          <el-icon><Plus /></el-icon> 新增商品
        </el-button>
        <el-input v-model="searchKey" placeholder="搜索商品名称或品牌" clearable style="width:280px;margin-left:16px" prefix-icon="Search" />
        <el-button style="margin-left:auto" @click="store.reset" text>
          <el-icon><RefreshRight /></el-icon> 重置数据
        </el-button>
      </div>

      <el-table :data="filteredProducts" stripe style="margin-top:16px" @row-click="goDetail" row-style="cursor:pointer">
        <el-table-column prop="id" label="ID" width="70" />
        <el-table-column prop="name" label="商品名称" min-width="200" />
        <el-table-column prop="brand" label="品牌" width="110" />
        <el-table-column prop="price" label="价格" width="110">
          <template #default="{ row }">¥{{ Number(row.price).toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="stock" label="库存" width="90" />
        <el-table-column prop="status" label="状态" width="90">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'info'" size="small">
              {{ row.status === 1 ? '上架' : '下架' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button text type="primary" @click.stop="goDetail(row)">详情</el-button>
            <el-button text type="warning" @click.stop="openEditDialog(row)">编辑</el-button>
            <el-button text type="danger" @click.stop="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="table-footer">
        共 {{ filteredProducts.length }} 件商品
      </div>
    </el-card>

    <el-dialog v-model="showDialog" :title="editing ? '编辑商品' : '新增商品'" width="620px">
      <el-form :model="form" label-width="90px">
        <el-row :gutter="16">
          <el-col :span="14">
            <el-form-item label="商品名称"><el-input v-model="form.name" /></el-form-item>
          </el-col>
          <el-col :span="10">
            <el-form-item label="品牌"><el-input v-model="form.brand" /></el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="8">
            <el-form-item label="价格"><el-input-number v-model="form.price" :min="0" :precision="2" style="width:100%" /></el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="库存"><el-input-number v-model="form.stock" :min="0" style="width:100%" /></el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="状态">
              <el-switch v-model="form.statusBool" active-text="上架" inactive-text="下架" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="参数">
          <el-input v-model="form.parameters" type="textarea" :rows="2" placeholder='JSON格式, 如: {"颜色":"黑色","尺码":"L"}' />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="form.description" type="textarea" :rows="3" placeholder="商品详细描述" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showDialog = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useProductStore } from '../../store/product'

const router = useRouter()
const store = useProductStore()
const searchKey = ref('')
const showDialog = ref(false)
const editing = ref(false)
const editingId = ref(null)

const form = reactive({
  name: '', brand: '', price: 0, stock: 0, description: '', parameters: '', categoryId: 1, statusBool: true,
})

const filteredProducts = computed(() => {
  if (!searchKey.value) return store.products
  const kw = searchKey.value.toLowerCase()
  return store.products.filter(p => p.name.toLowerCase().includes(kw) || p.brand.toLowerCase().includes(kw))
})

const resetForm = () => {
  form.name = ''; form.brand = ''; form.price = 0; form.stock = 0
  form.description = ''; form.parameters = ''; form.statusBool = true
  editingId.value = null; editing.value = false
}

const openAddDialog = () => { resetForm(); showDialog.value = true }
const openEditDialog = (row) => {
  editing.value = true; editingId.value = row.id
  form.name = row.name; form.brand = row.brand; form.price = row.price
  form.stock = row.stock; form.description = row.description || ''
  form.parameters = row.parameters || ''; form.statusBool = row.status === 1
  showDialog.value = true
}

const handleSave = () => {
  if (!form.name.trim()) return ElMessage.warning('请输入商品名称')
  const data = {
    name: form.name, brand: form.brand, price: form.price, stock: form.stock,
    description: form.description, parameters: form.parameters, status: form.statusBool ? 1 : 0, categoryId: 1,
  }
  if (editing.value) {
    store.update(editingId.value, data)
    ElMessage.success('编辑成功')
  } else {
    store.add(data)
    ElMessage.success('新增成功')
  }
  showDialog.value = false
}

const handleDelete = async (row) => {
  await ElMessageBox.confirm(`确定要删除「${row.name}」吗？`, '提示', { type: 'warning' })
  store.remove(row.id)
  ElMessage.success('已删除')
}

const goDetail = (row) => router.push(`/product/${row.id}`)
</script>

<style scoped>
.toolbar { display: flex; align-items: center; }
.table-footer { margin-top: 12px; color: #909399; font-size: 13px; }
</style>