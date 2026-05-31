# 部署说明

## 环境要求

### 演示模式（本地开发）

| 依赖 | 版本 | 说明 |
|------|------|------|
| Python | 3.12+ | AI 服务运行环境 |
| Node.js | 20+ | 前端构建与开发服务器 |
| npm | 10+ | 包管理器 |

### 完整生产模式（Docker Compose）

| 依赖 | 版本 | 说明 |
|------|------|------|
| Docker | 29+ | 容器运行时 |
| Docker Compose | v2 | 多容器编排 |

---

## 演示模式部署

适用于本地开发、功能演示、面试展示。前端和 AI 服务独立运行，数据存储在浏览器 localStorage。

### 1. 克隆项目

```bash
git clone https://github.com/你的用户名/ai-ecommerce-platform.git
cd ai-ecommerce-platform
```

### 2. 配置 DeepSeek API Key

```bash
cd ai-service
# 从模板创建 .env 文件
copy .env.example .env
```

编辑 `.env`，替换 API Key：

```
DEEPSEEK_API_KEY=sk-你的真实Key
DEEPSEEK_BASE_URL=https://api.deepseek.com
DEEPSEEK_MODEL=deepseek-chat
```

> 获取 Key：前往 [platform.deepseek.com](https://platform.deepseek.com) 注册并创建。

### 3. 安装依赖

```bash
# AI 服务（终端 1）
cd ai-service
pip install -r requirements.txt -i https://pypi.tuna.tsinghua.edu.cn/simple

# 前端（终端 2）
cd frontend
npm install --registry=https://registry.npmmirror.com
```

### 4. 启动服务

```bash
# 终端 1：启动 AI 服务
cd ai-service
python -m uvicorn main:app --host 0.0.0.0 --port 8000

# 终端 2：启动前端
cd frontend
npm run dev
```

### 5. 访问

浏览器打开 http://localhost:5173

| 账号 | 密码 |
|------|------|
| admin | admin123 |

### 6. 验证

- AI 服务健康检查：http://localhost:8000/health → `{"status":"ok"}`
- AI 文案生成：进入「AI 智能工具 → 文案生成」，输入商品名称测试
- AI 客服：进入「AI 智能工具 → AI 客服」，选择预置商品后提问
- AI 搜索：进入「AI 智能工具 → 智能搜索」，输入自然语言查询

---

## 完整生产模式部署

适用于需要在服务器上运行完整后端（Spring Boot + MySQL + Redis + RabbitMQ）的场景。

### 前提条件

```bash
# 确保 Docker 已安装并运行
docker --version
docker compose version
```

### 1. 配置环境变量

```bash
# AI 服务 API Key
cp ai-service/.env.example ai-service/.env
# 编辑 .env 填入真实的 DEEPSEEK_API_KEY
```

### 2. 构建并启动

```bash
# 在项目根目录执行
docker compose up -d
```

首次启动会拉取基础镜像并构建项目镜像，约需 5-10 分钟（取决于网络速度）。

### 3. 服务端口规划

| 服务 | 端口 | 说明 |
|------|------|------|
| Nginx (前端) | 80 | Vue 静态页面 |
| Spring Boot 后端 | 8080 | RESTful API |
| FastAPI AI 服务 | 8000 | AI 能力 |
| MySQL | 3306 | 关系数据库 |
| Redis | 6379 | 缓存 |
| RabbitMQ | 5672 | 消息队列 |
| RabbitMQ 管理面板 | 15672 | Web UI |

### 4. 数据库初始化

Docker Compose 首次启动时会自动执行 [`backend/src/main/resources/db/init.sql`](backend/src/main/resources/db/init.sql)，包括：

- 创建表结构（user、role、category、product、order、order_item）
- 插入种子数据（12 件商品、2 个角色、1 个管理员账号）
- 默认管理员：admin / admin123

### 5. 常用运维命令

```bash
# 查看所有服务状态
docker compose ps

# 查看特定服务日志
docker compose logs -f backend
docker compose logs -f ai-service

# 重启单个服务
docker compose restart backend

# 停止所有服务
docker compose down

# 停止并清除数据卷（慎用）
docker compose down -v
```

### 6. 健康检查

```bash
# 后端
curl http://localhost:8080/health

# AI 服务
curl http://localhost:8000/health

# 前端
curl http://localhost
```

---

## 环境变量参考

### AI 服务（ai-service/.env）

| 变量 | 默认值 | 说明 |
|------|--------|------|
| `DEEPSEEK_API_KEY` | — | DeepSeek API 密钥（必填） |
| `DEEPSEEK_BASE_URL` | `https://api.deepseek.com` | API 基础地址 |
| `DEEPSEEK_MODEL` | `deepseek-chat` | 模型名称 |
| `REDIS_HOST` | `localhost` | Redis 地址 |
| `REDIS_PORT` | `6379` | Redis 端口 |

### 后端（backend/src/main/resources/application.yml）

多环境配置通过 Spring Profile 切换：
- `default`：本地开发（连 localhost）
- `docker`：Docker Compose 环境（连容器名）

---

## 故障排查

### AI 服务返回 500 错误

**原因**：API Key 未配置或无效。

**检查**：确认 `ai-service/.env` 文件中 `DEEPSEEK_API_KEY` 正确。

**验证**：
```bash
cd ai-service
python -c "from config import settings; print(settings.deepseek_api_key[:10])"
```
应输出 `sk-` 开头的 Key 前缀。

### 前端代理失败

**原因**：Vite 代理目标服务未启动。

**检查**：确认 `http://localhost:8000/health` 可访问。

### 端口被占用

```bash
# Windows
netstat -ano | findstr ":8000"
netstat -ano | findstr ":5173"

# 找到 PID 后终止
taskkill /PID <PID> /F
```

### npm install 失败

使用国内镜像源：
```bash
npm install --registry=https://registry.npmmirror.com
```

### pip install 超时

使用清华镜像源：
```bash
pip install -r requirements.txt -i https://pypi.tuna.tsinghua.edu.cn/simple
```