# AI 增强型电商管理平台

> 独立全栈开发 | Spring Boot + Vue 3 + Python FastAPI + DeepSeek + Docker

## 项目概述

从零构建的 AI 增强型电商后台管理系统，覆盖商品管理、订单流转、RBAC 权限控制等核心业务模块，并集成 DeepSeek 大模型实现 AI 商品文案生成、AI 智能客服、AI 语义搜索三大智能化能力。

**技术栈**：Spring Boot 3.3 + MyBatis-Plus + MySQL 8.0 + Redis + RabbitMQ + Spring Security + JWT + Vue 3 + Element Plus + Pinia + Vite + Python FastAPI + DeepSeek API + Docker Compose + GitHub Actions

---

## 项目架构

```mermaid
graph TB
    subgraph Client["客户端"]
        Browser["浏览器<br/>localhost:5173"]
    end

    subgraph Frontend["前端层"]
        Nginx["Nginx<br/>:80 (生产)"]
        Vue["Vue 3 + Element Plus<br/>管理后台 SPA"]
    end

    subgraph Backend["后端层"]
        SB["Spring Boot 3.3<br/>:8080"]
        AI["Python FastAPI<br/>AI 服务 :8000"]
    end

    subgraph External["外部服务"]
        DS["DeepSeek API<br/>deepseek-chat"]
    end

    subgraph Data["数据层"]
        MySQL[("MySQL 8.0<br/>:3306")]
        Redis[("Redis 7<br/>:6379")]
        RabbitMQ[("RabbitMQ<br/>:5672")]
    end

    Browser --> Vue
    Browser --> Nginx
    Nginx --> Vue
    Vue -->|"/api/*"| SB
    Vue -->|"/api/ai/*"| AI
    AI -->|Chat Completion| DS
    SB -->|AI 服务调用| AI
    SB -->|MyBatis-Plus| MySQL
    SB -->|缓存| Redis
    SB -->|消息队列| RabbitMQ

    style Client fill:#e6f7ff,stroke:#1890ff
    style Frontend fill:#f6ffed,stroke:#52c41a
    style Backend fill:#fff7e6,stroke:#fa8c16
    style External fill:#f9f0ff,stroke:#722ed1
    style Data fill:#fff1f0,stroke:#f5222d
```

---

## 功能模块

### 1. 商品管理
- 商品 CRUD（新增、编辑、删除、搜索、筛选）
- 商品分类管理
- 上架/下架状态控制
- 商品参数 JSON 结构化存储

### 2. 订单管理
- 订单创建、状态流转（待支付 → 已支付 → 已发货 → 已完成 → 已取消）
- 订单明细查看
- RabbitMQ 异步订单通知（后端）

### 3. RBAC 权限控制
- Spring Security + JWT 无状态认证
- 角色：ADMIN / USER
- 接口级别权限控制

### 4. Redis 缓存
- 热门商品缓存（30 分钟 TTL）
- Lettuce 连接池

### 5. RabbitMQ 消息队列
- 订单创建/取消异步通知
- Topic Exchange 路由

### 6. AI 智能服务 ⭐

| 功能 | 接口 | 说明 |
|------|------|------|
| 商品文案生成 | `POST /api/ai/product-copy` | 输入商品名称+参数 → 标题 + 卖点列表 + 详情描述 |
| AI 客服 | `POST /api/ai/customer-service` | 基于商品上下文回答用户问题 |
| AI 语义搜索 | `POST /api/ai/search` | 自然语言查询 → 关键词提取 + 推荐 + 筛选条件 |

AI 服务采用 DeepSeek `deepseek-chat` 模型，带 tenacity 自动重试机制。

---

## 项目结构

```
aidianshang/
├── ai-service/                    # Python FastAPI AI 服务
│   ├── main.py                   # FastAPI 主入口
│   ├── config.py                 # pydantic-settings 配置
│   ├── models.py                 # Pydantic 数据模型
│   ├── services/
│   │   ├── deepseek_client.py    # DeepSeek API 客户端（含重试）
│   │   ├── product_copy.py       # 商品文案生成
│   │   ├── customer_service.py   # AI 客服
│   │   └── ai_search.py          # AI 语义搜索
│   ├── requirements.txt
│   └── Dockerfile
│
├── backend/                       # Spring Boot 后端
│   ├── src/main/java/com/aidian/
│   │   ├── AiDianApplication.java
│   │   ├── config/               # Security / Redis / RabbitMQ / MyBatis-Plus
│   │   ├── controller/           # Product / Order / User 控制器
│   │   ├── service/              # 业务逻辑层
│   │   ├── mapper/               # MyBatis-Plus Mapper
│   │   ├── entity/               # Product / Order / User / Role 实体
│   │   ├── client/               # AI 服务 HTTP 客户端
│   │   ├── security/             # JWT 工具 + 过滤器
│   │   ├── mq/                   # RabbitMQ 消息监听
│   │   └── common/               # 统一响应 R 类
│   ├── src/main/resources/
│   │   ├── application.yml       # 多环境配置（local/docker）
│   │   └── db/init.sql           # 数据库初始化 + 种子数据
│   ├── pom.xml
│   └── Dockerfile
│
├── frontend/                      # Vue 3 前端
│   ├── src/
│   │   ├── views/
│   │   │   ├── Dashboard.vue     # 仪表盘
│   │   │   ├── product/          # 商品列表 + 详情
│   │   │   ├── order/            # 订单管理
│   │   │   ├── ai/               # AI 文案生成 + 客服 + 搜索
│   │   │   └── user/             # 登录页
│   │   ├── layout/MainLayout.vue # 后台布局
│   │   ├── store/                # Pinia 状态管理（本地数据持久化）
│   │   ├── api/                  # Axios 请求封装
│   │   └── router/               # Vue Router
│   ├── vite.config.js
│   ├── nginx.conf
│   └── Dockerfile
│
├── docker-compose.yml             # 一键编排 7 个服务
├── .github/workflows/             # CI/CD
│   ├── backend-ci.yml
│   └── frontend-ci.yml
└── README.md
```

---

## 启动方式

### 演示模式（推荐，面试就用这个）

```bash
# 终端 1：启动 AI 服务
cd ai-service
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000

# 终端 2：启动前端
cd frontend
npm install
npm run dev
```

打开 http://localhost:5173 ，账号 admin / admin123。

> 演示模式下，商品和订单数据存储在浏览器 localStorage 中，支持完整 CRUD。AI 功能需要配置 DeepSeek API Key（`.env` 文件），AI 服务依赖 Python 3.12。

### 完整生产模式（Docker Compose）

```bash
# 1. 配置 API Key
cp ai-service/.env.example ai-service/.env
# 编辑 .env 填入 DEEPSEEK_API_KEY

# 2. 一键启动全部服务
docker compose up -d
```

启动后：前端 `:80` | 后端 `:8080` | AI 服务 `:8000` | RabbitMQ 管理 `:15672`

---

## 开发中遇到的问题与解决方案

### 1. Python 多版本冲突
**现象**：Windows Store 自动安装 Python 3.14 预览版，`pip` 无法安装 `pydantic-core`（缺少预编译 wheel）。

**解决**：卸载 Store 版 Python，安装 Python 3.12 正式版。修改系统 PATH，删除 `WindowsApps\python.exe` 别名文件，确保 `python` 指向 3.12。

### 2. pydantic-settings 版本兼容
**现象**：`pydantic-settings` v2.x 不再支持 `class Config: env_file = ".env"` 旧语法，报 `extra_forbidden` 错误。

**解决**：升级为 v2 语法 `model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")`。

### 3. .env 文件编码问题
**现象**：PowerShell `echo >` 默认输出 UTF-16 LE with BOM（`0xFF 0xFE` 开头），Python 读取报 `UnicodeDecodeError`。

**解决**：使用 `[System.IO.File]::WriteAllText(path, content, UTF8Encoding($false))` 强制写 UTF-8 without BOM。

### 4. 前端构建 BOM 问题
**现象**：PowerShell `Out-File -Encoding utf8` 默认带 BOM，Vite/Rollup 解析 `package.json` 时报 `Invalid package config`。

**解决**：同样用 .NET `UTF8Encoding($false)` 写无 BOM 的 JSON 文件。

### 5. 前后端分离调试困难
**现象**：前端依赖后端 API，但启动 Spring Boot 需要 JDK + Maven + MySQL，本地调试链路长。

**解决**：前端实现完整的 Pinia Store 本地数据层，数据持久化到 localStorage。前端可脱离后端独立运行，商品 CRUD、订单流转全部正常工作。AI 功能通过 Vite proxy 直连 AI 服务。

### 6. npm 安装速度慢
**现象**：国内直连 npm 速度慢。

**解决**：使用 `--registry=https://registry.npmmirror.com` 淘宝镜像。`pip` 同理使用 `-i https://pypi.tuna.tsinghua.edu.cn/simple`。

### 7. Windows 端口冲突排查
**现象**：Docker 已有旧项目 Redis/RabbitMQ 占用端口。

**解决**：复用已有容器，只补充启动 MySQL。通过 `docker ps` 和 `netstat -ano | findstr ":PORT"` 核查端口占用。


