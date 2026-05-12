# 教务管理系统 · 前端

> 基于 **Vue 2 + Element UI** 的教务管理系统前端，配套后端仓库 [JavaSpringBootNewProjects](https://github.com/LeopardStack/JavaSpringBootNewProjects)。

---

## 📌 技术栈

| 技术 | 版本 |
|------|------|
| Vue | `2.6.14` |
| Vue Router | `3.x`（history 模式） |
| Vuex | `3.x` |
| Element UI | `2.15.14` |
| Axios | `^1.16.0` |
| Vue CLI | `5.x` |

---

## ✨ 功能特性

- 🔐 **JWT 登录认证** + 图形验证码（前端自绘 Canvas）
- 👥 **三角色权限体系**：管理员 / 教师 / 学生
- 🎨 **动态菜单**：根据后端 `/api/auth/me` 返回的菜单树渲染侧边栏
- 🛡️ **路由守卫**：未登录跳登录、角色/权限不足跳 403
- 🧱 **按钮级权限指令** `v-perm`，无权限按钮自动隐藏
- 📊 三个角色对应三套独立 Dashboard
- 💾 Token 持久化到 localStorage，刷新页面自动重新拉取用户信息
- 🎭 登录页内置测试账号一键填入（开发模式）

---

## 🚀 快速开始

### 环境要求

- Node.js 16+
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run serve
```

默认运行在 **http://localhost:8081**，已通过 `vue.config.js` 配置代理，`/api/*` 请求自动转发到 `http://localhost:8080`（后端）。

### 生产构建

```bash
npm run build
```

构建产物输出到 `dist/`。

### 代码检查

```bash
npm run lint
```

---

## 📁 项目结构

```
my-first-vue/
├── src/
│   ├── api/                 # API 接口封装
│   │   └── auth.js          # 登录 / 用户信息
│   ├── components/          # 公共组件
│   ├── directive/           # 自定义指令
│   │   └── perm.js          # 按钮权限指令 v-perm
│   ├── layout/              # 后台框架布局
│   │   └── index.vue        # 侧边栏 + 顶部导航
│   ├── router/              # 路由配置
│   │   └── index.js         # 含路由守卫
│   ├── store/               # Vuex 状态管理
│   │   └── index.js         # token / user / roles / permissions / menus
│   ├── utils/               # 工具类
│   │   └── request.js       # Axios 封装（拦截器、token 注入）
│   ├── views/               # 页面
│   │   ├── admin/           # 管理员页面
│   │   ├── teacher/         # 教师页面
│   │   ├── student/         # 学生页面
│   │   ├── error/           # 403 等错误页
│   │   └── Login.vue        # 登录页
│   ├── App.vue
│   └── main.js
├── vue.config.js            # 代理 + devServer 配置
└── package.json
```

---

## 🔗 前后端联调

`vue.config.js` 中已配置代理：

```js
// vue.config.js
module.exports = {
  devServer: {
    port: 8081,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
}
```

**启动顺序：**
1. 启动 PostgreSQL 主从（详见后端仓库）
2. 启动后端：`./mvnw spring-boot:run`
3. 启动前端：`npm run serve`

---

## 🧪 测试账号

| 角色 | 用户名 | 密码 |
|------|--------|------|
| 管理员 | `admin` | `123456` |
| 教师 | `teacher` | `123456` |
| 学生 | `student` | `123456` |

> 登录页底部"测试账号"区域点一下即可一键填入。

---

## 🛣️ 路由 & 权限设计

### 1. 路由守卫流程（`router/index.js`）

```text
访问页面
   │
   ├─ public 路由（login / 403）→ 直接放行
   │
   ├─ 无 token → 跳转 /login
   │
   ├─ 有 token 但 store 是空（刷新场景）
   │      → 调 /api/auth/me 拉用户信息
   │      → 失败则清 token、回 login
   │
   ├─ meta.roles 不匹配 → 跳转 /403
   │
   └─ meta.perm 权限码不匹配 → 跳转 /403
```

### 2. 按钮权限指令

```html
<el-button v-perm="'user:add'">新增用户</el-button>
<el-button v-perm="'user:delete'" type="danger">删除</el-button>
```

无权限时元素自动 `display: none`。

### 3. 动态菜单

侧边栏直接渲染 `store.state.menus`，菜单数据完全由后端权限驱动，前端**不硬编码**任何菜单。

---

## 📦 Vuex State 一览

| 字段 | 含义 |
|------|------|
| `token` | JWT 令牌（持久化到 localStorage） |
| `userInfo` | `{ id, username, nickname }` |
| `roles` | 角色码数组，如 `['admin']` |
| `permissions` | 权限码数组，如 `['user:add', 'user:edit']` |
| `menus` | 后端返回的菜单树（递归结构） |

Getters：
- `hasPermission(code)` — 判断是否有指定权限
- `hasRole(code)` — 判断是否有指定角色

---

## 📄 License

For learning and demonstration purposes.