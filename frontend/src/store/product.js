import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const SEED_PRODUCTS = [
  { id: 1, name: '无线蓝牙耳机 Pro Max', categoryId: 1, brand: 'SoundMax', price: 299.00, stock: 520, mainImage: '', description: '旗舰级无线蓝牙耳机，支持主动降噪与空间音频，40小时超长续航，IPX5防水，适合运动与通勤。', parameters: '{"颜色":"午夜色/星光色","续航":"40小时","连接":"蓝牙5.3","防水":"IPX5","驱动单元":"11mm"}', status: 1, createTime: '2026-05-15 10:30:00' },
  { id: 2, name: '夏季飞织运动跑鞋', categoryId: 2, brand: 'SpeedRun', price: 459.00, stock: 320, mainImage: '', description: '超轻飞织鞋面搭配橡胶防滑大底，透气不闷脚，适合夏季户外跑步与日常通勤。', parameters: '{"尺码":"39-45","面料":"飞织","鞋底":"橡胶防滑","重量":"230g(42码)","适用季节":"春夏"}', status: 1, createTime: '2026-05-14 14:20:00' },
  { id: 3, name: '智能护眼台灯 Pro', categoryId: 3, brand: 'BrightLife', price: 189.00, stock: 180, mainImage: '', description: '国AA级照度，无级调光调色温，支持APP远程控制和语音助手联动，保护视力。', parameters: '{"功率":"12W","色温":"3000K-6500K","照度":"国AA级","控制":"APP+触控+语音","灯珠":"72颗LED"}', status: 1, createTime: '2026-05-13 09:15:00' },
  { id: 4, name: '机械键盘 K87 热插拔版', categoryId: 1, brand: 'KeyCraft', price: 349.00, stock: 150, mainImage: '', description: '87键紧凑布局，全键热插拔，Gasket结构，RGB幻彩背光，PBT双色键帽，游戏办公两相宜。', parameters: '{"轴体":"红轴","布局":"87键","连接":"有线/蓝牙5.0","键帽":"PBT双色","背光":"RGB幻彩"}', status: 1, createTime: '2026-05-16 16:45:00' },
  { id: 5, name: '316不锈钢真空保温杯', categoryId: 4, brand: 'ThermoLife', price: 129.00, stock: 680, mainImage: '', description: '316医用级不锈钢内胆，500ml大容量，真空双层隔热，24小时保温保冷，食品级硅胶密封圈。', parameters: '{"材质":"316不锈钢","容量":"500ml","保温":"24h>55℃","保冷":"12h<8℃","重量":"280g"}', status: 1, createTime: '2026-05-12 11:00:00' },
  { id: 6, name: '4K超清便携显示器', categoryId: 1, brand: 'ViewPro', price: 1299.00, stock: 75, mainImage: '', description: '15.6英寸4K分辨率，100%sRGB色域，Type-C一线直连，磁吸支架保护壳，设计师与程序员利器。', parameters: '{"尺寸":"15.6英寸","分辨率":"3840×2160","色域":"100%sRGB","接口":"Type-C×2+Mini HDMI","重量":"860g"}', status: 1, createTime: '2026-05-10 08:30:00' },
  { id: 7, name: '男士轻薄防晒皮肤衣', categoryId: 2, brand: 'OutdoorPlus', price: 199.00, stock: 430, mainImage: '', description: 'UPF50+高效防晒，重量仅120g，可收纳至拳头大小，透气速干，夏季户外必备。', parameters: '{"防晒":"UPF50+","重量":"120g","尺码":"M-3XL","颜色":"白色/灰色/蓝色","面料":"锦纶"}', status: 1, createTime: '2026-05-11 13:45:00' },
  { id: 8, name: '无线降噪头戴耳机', categoryId: 1, brand: 'SoundMax', price: 599.00, stock: 210, mainImage: '', description: '自适应主动降噪，Hi-Res认证音质，70小时续航，折叠便携，适合长途通勤与办公。', parameters: '{"降噪":"自适应ANC","续航":"70小时","音质":"Hi-Res","连接":"蓝牙5.3","重量":"250g"}', status: 1, createTime: '2026-05-08 10:00:00' },
  { id: 9, name: '天然乳胶护颈枕', categoryId: 3, brand: 'DreamHome', price: 259.00, stock: 340, mainImage: '', description: '泰国进口天然乳胶，人体工学曲线设计，高回弹不变形，透气防螨，改善颈椎问题。', parameters: '{"材质":"天然乳胶","含量":"93%","高度":"10-12cm","适用":"仰卧/侧卧","产地":"泰国"}', status: 1, createTime: '2026-05-09 15:30:00' },
  { id: 10, name: 'RGB电竞鼠标 轻量化', categoryId: 1, brand: 'GameCore', price: 179.00, stock: 260, mainImage: '', description: '59g超轻量设计，PAW3395旗舰传感器，26000DPI，RGB流光灯带，可编程按键。', parameters: '{"传感器":"PAW3395","DPI":"26000","重量":"59g","连接":"有线/2.4G","按键":"6可编程"}', status: 1, createTime: '2026-05-07 17:00:00' },
  { id: 11, name: '休闲帆布双肩包', categoryId: 2, brand: 'UrbanBag', price: 159.00, stock: 400, mainImage: '', description: '大容量帆布背包，可放15.6寸笔记本，多隔层分类收纳，防泼水面料，校园通勤通用。', parameters: '{"材质":"帆布","容量":"28L","适用":"15.6寸笔记本","隔层":"5个","防水":"防泼水"}', status: 1, createTime: '2026-05-06 12:00:00' },
  { id: 12, name: '有机绿茶 明前龙井', categoryId: 4, brand: 'TeaGarden', price: 89.00, stock: 560, mainImage: '', description: '明前采摘一芽一叶，手工炒制，豆香浓郁，回甘持久，250g罐装送礼自用皆宜。', parameters: '{"品种":"龙井43","采摘":"明前","净重":"250g","产地":"杭州西湖","保质期":"18个月"}', status: 1, createTime: '2026-05-05 08:00:00' },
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

export const useProductStore = defineStore('product', () => {
  const products = ref(load('aidian_products', SEED_PRODUCTS))
  let nextId = products.value.reduce((max, p) => Math.max(max, p.id), 0) + 1

  const persist = () => save('aidian_products', products.value)

  const hotProducts = computed(() =>
    [...products.value].filter(p => p.status === 1).sort((a, b) => b.stock - a.stock).slice(0, 8)
  )

  const stats = computed(() => ({
    productCount: products.value.length,
    activeCount: products.value.filter(p => p.status === 1).length,
    totalStock: products.value.reduce((s, p) => s + p.stock, 0),
  }))

  function getById(id) { return products.value.find(p => p.id == id) }

  function add(product) {
    product.id = nextId++
    product.createTime = new Date().toLocaleString('zh-CN')
    product.status = product.status ?? 1
    product.stock = product.stock ?? 0
    products.value.unshift(product)
    persist()
    return product
  }

  function update(id, data) {
    const idx = products.value.findIndex(p => p.id == id)
    if (idx > -1) {
      products.value[idx] = { ...products.value[idx], ...data }
      persist()
    }
  }

  function remove(id) {
    products.value = products.value.filter(p => p.id != id)
    persist()
  }

  function reset() {
    products.value = JSON.parse(JSON.stringify(SEED_PRODUCTS))
    nextId = products.value.reduce((max, p) => Math.max(max, p.id), 0) + 1
    persist()
  }

  return { products, hotProducts, stats, getById, add, update, remove, reset }
})