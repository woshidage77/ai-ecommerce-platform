<template>
  <div class="ai-cs">
    <el-card>
      <template #header>
        <div class="card-header">
          <span><el-icon><ChatDotRound /></el-icon> AI 智能客服</span>
          <el-tag type="warning" size="small">DeepSeek 驱动</el-tag>
        </div>
      </template>

      <el-row :gutter="20">
        <el-col :span="12">
          <div class="panel-label">商品信息（上下文）</div>
          <el-input v-model="productInfo" type="textarea" :rows="8" placeholder="输入商品信息作为 AI 回答的依据..." />
        </el-col>
        <el-col :span="12">
          <div class="panel-label">对话</div>
          <div class="chat-box" ref="chatBoxRef">
            <div v-for="(msg, i) in messages" :key="i" :class="['chat-msg', msg.role]">
              <div class="msg-avatar">{{ msg.role === 'user' ? '👤' : '🤖' }}</div>
              <div class="msg-bubble">{{ msg.content }}</div>
            </div>
            <div v-if="loading" class="chat-msg ai">
              <div class="msg-avatar">🤖</div>
              <div class="msg-bubble thinking">正在思考...</div>
            </div>
          </div>
          <div class="chat-input">
            <el-input v-model="question" placeholder="输入你的问题..." @keyup.enter="ask" :disabled="loading">
              <template #append>
                <el-button @click="ask" :loading="loading">
                  <el-icon><Promotion /></el-icon>
                </el-button>
              </template>
            </el-input>
          </div>
        </el-col>
      </el-row>
    </el-card>

    <el-card style="margin-top:16px">
      <template #header><span>预置商品</span></template>
      <div class="preset-products">
        <el-button v-for="p in presets" :key="p.name" @click="usePreset(p)" size="small" plain>
          {{ p.name }}
        </el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import { orderApi } from '../../api'

const productInfo = ref('')
const question = ref('')
const messages = ref([])
const loading = ref(false)
const chatBoxRef = ref()

const presets = [
  { name: '无线蓝牙耳机 Pro', info: '商品：无线蓝牙耳机 Pro\n品牌：SoundMax\n价格：¥299\n参数：蓝牙5.3、主动降噪、40小时续航、IPX5防水\n颜色：黑色/白色' },
  { name: '夏季运动跑鞋', info: '商品：夏季运动跑鞋\n品牌：SpeedRun\n价格：¥459\n参数：飞织面料、橡胶防滑底、轻便透气\n码数：39-45码\n适用季节：春夏' },
  { name: '机械键盘 K87', info: '商品：机械键盘 K87\n品牌：KeyCraft\n价格：¥349\n参数：红轴、87键热插拔、RGB背光、PBT键帽\n连接：有线/蓝牙双模\n适用场景：游戏/办公' },
]

const ask = async () => {
  const q = question.value.trim()
  if (!q) return
  if (!productInfo.value.trim()) {
    messages.value.push({ role: 'system', content: '请先选择或输入商品信息' })
    return
  }

  messages.value.push({ role: 'user', content: q })
  question.value = ''
  loading.value = true

  try {
    const res = await orderApi.aiCustomerService(productInfo.value, q)
    messages.value.push({ role: 'ai', content: res.data?.answer || '抱歉，无法获取回复。' })
  } catch {
    messages.value.push({ role: 'ai', content: '抱歉，AI 服务暂时不可用。' })
  } finally {
    loading.value = false
  }

  await nextTick()
  if (chatBoxRef.value) {
    chatBoxRef.value.scrollTop = chatBoxRef.value.scrollHeight
  }
}

const usePreset = (p) => {
  productInfo.value = p.info
}
</script>

<style scoped>
.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
}
.panel-label {
  font-weight: 600;
  color: #303133;
  margin-bottom: 12px;
  font-size: 14px;
}
.chat-box {
  height: 320px;
  overflow-y: auto;
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  padding: 16px;
  background: #fafbfc;
  margin-bottom: 12px;
}
.chat-msg {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
}
.chat-msg.user {
  flex-direction: row-reverse;
}
.msg-avatar {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #f0f0f0;
  font-size: 16px;
  flex-shrink: 0;
}
.msg-bubble {
  max-width: 75%;
  padding: 10px 14px;
  border-radius: 12px;
  font-size: 14px;
  line-height: 1.6;
  word-break: break-word;
}
.chat-msg.user .msg-bubble {
  background: #1890ff;
  color: #fff;
  border-bottom-right-radius: 4px;
}
.chat-msg.ai .msg-bubble {
  background: #fff;
  border: 1px solid #e4e7ed;
  border-bottom-left-radius: 4px;
}
.chat-msg.system .msg-bubble {
  background: #fff7e6;
  border: 1px solid #ffd591;
  color: #ad6800;
  text-align: center;
  max-width: 100%;
}
.thinking {
  color: #909399;
  font-style: italic;
}
.chat-input {
  display: flex;
}
.preset-products {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
