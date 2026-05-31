import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const SEED_ORDERS = [
  {
    id: 1, orderNo: 'AD20260528001', userId: 1, totalAmount: 648.00, payAmount: 648.00, status: 3,
    receiverName: '张伟', receiverPhone: '13800001111', receiverAddress: '浙江省杭州市西湖区文三路 138 号',
    remark: '请尽快发货',
    createTime: '2026-05-28 09:15:30',
    items: [
      { id: 1, productId: 1, productName: '无线蓝牙耳机 Pro Max', productImage: '', price: 299.00, quantity: 1, totalPrice: 299.00 },
      { id: 2, productId: 4, productName: '机械键盘 K87 热插拔版', productImage: '', price: 349.00, quantity: 1, totalPrice: 349.00 },
    ]
  },
  {
    id: 2, orderNo: 'AD20260529002', userId: 1, totalAmount: 659.00, payAmount: 659.00, status: 1,
    receiverName: '李娜', receiverPhone: '13800002222', receiverAddress: '上海市浦东新区张江高科技园区博云路 2 号',
    remark: '',
    createTime: '2026-05-29 14:22:10',
    items: [
      { id: 3, productId: 2, productName: '夏季飞织运动跑鞋', productImage: '', price: 459.00, quantity: 1, totalPrice: 459.00 },
      { id: 4, productId: 7, productName: '男士轻薄防晒皮肤衣', productImage: '', price: 199.00, quantity: 1, totalPrice: 199.00 },
    ]
  },
  {
    id: 3, orderNo: 'AD20260529003', userId: 1, totalAmount: 189.00, payAmount: 189.00, status: 2,
    receiverName: '王磊', receiverPhone: '13800003333', receiverAddress: '北京市海淀区中关村大街 1 号',
    remark: '工作日送货',
    createTime: '2026-05-29 16:05:00',
    items: [
      { id: 5, productId: 3, productName: '智能护眼台灯 Pro', productImage: '', price: 189.00, quantity: 1, totalPrice: 189.00 },
    ]
  },
  {
    id: 4, orderNo: 'AD20260530004', userId: 1, totalAmount: 308.00, payAmount: 0, status: 0,
    receiverName: '赵敏', receiverPhone: '13800004444', receiverAddress: '广东省深圳市南山区科技园南路 88 号',
    remark: '',
    createTime: '2026-05-30 08:40:00',
    items: [
      { id: 6, productId: 12, productName: '有机绿茶 明前龙井', productImage: '', price: 89.00, quantity: 2, totalPrice: 178.00 },
      { id: 7, productId: 5, productName: '316不锈钢真空保温杯', productImage: '', price: 129.00, quantity: 1, totalPrice: 129.00 },
    ]
  },
  {
    id: 5, orderNo: 'AD20260530005', userId: 1, totalAmount: 1299.00, payAmount: 1299.00, status: 1,
    receiverName: '陈静', receiverPhone: '13800005555', receiverAddress: '成都市武侯区天府大道 999 号',
    remark: '加急',
    createTime: '2026-05-30 10:15:00',
    items: [
      { id: 8, productId: 6, productName: '4K超清便携显示器', productImage: '', price: 1299.00, quantity: 1, totalPrice: 1299.00 },
    ]
  },
]

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch { return fallback }
}

function save(key, data) {
  localStorage.setItem(key, JSON.stringify(data))
}

export const useOrderStore = defineStore('order', () => {
  const orders = ref(load('aidian_orders', SEED_ORDERS))
  let nextId = orders.value.reduce((max, o) => Math.max(max, o.id), 0) + 1
  let nextItemId = orders.value.reduce((max, o) => o.items.reduce((m, i) => Math.max(m, i.id), max), 0) + 1

  const persist = () => save('aidian_orders', orders.value)

  const stats = computed(() => ({
    orderCount: orders.value.length,
    totalRevenue: orders.value.filter(o => o.status >= 1).reduce((s, o) => s + o.payAmount, 0),
    pendingCount: orders.value.filter(o => o.status === 0).length,
    paidCount: orders.value.filter(o => o.status === 1).length,
    shippedCount: orders.value.filter(o => o.status === 2).length,
    completedCount: orders.value.filter(o => o.status === 3).length,
  }))

  function getById(id) { return orders.value.find(o => o.id == id) }

  function add(order) {
    order.id = nextId++
    order.orderNo = 'AD' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + String(nextId).padStart(3, '0')
    order.status = order.status ?? 0
    order.createTime = new Date().toLocaleString('zh-CN')
    if (order.items) {
      order.items.forEach(item => { item.id = nextItemId++ })
    }
    orders.value.unshift(order)
    persist()
    return order
  }

  function updateStatus(id, status) {
    const order = orders.value.find(o => o.id == id)
    if (order) {
      order.status = status
      if (status === 1 && !order.payAmount) order.payAmount = order.totalAmount
      persist()
    }
  }

  function cancel(id) {
    updateStatus(id, -1)
  }

  function reset() {
    orders.value = JSON.parse(JSON.stringify(SEED_ORDERS))
    nextId = orders.value.reduce((max, o) => Math.max(max, o.id), 0) + 1
    nextItemId = orders.value.reduce((max, o) => o.items.reduce((m, i) => Math.max(m, i.id), max), 0) + 1
    persist()
  }

  return { orders, stats, getById, add, updateStatus, cancel, reset }
})