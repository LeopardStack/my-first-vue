<template>
  <el-container class="layout-wrap">

    <!-- 侧边栏 -->
    <el-aside :width="collapsed ? '64px' : '220px'" class="aside">
      <div class="logo" :class="{ collapsed }">
        <i class="el-icon-school"></i>
        <span v-show="!collapsed">教务管理系统</span>
      </div>

      <el-menu
          :default-active="$route.path"
          background-color="#001529"
          text-color="#ffffffa0"
          active-text-color="#ffffff"
          router
          :collapse="collapsed"
          :collapse-transition="false"
      >
        <template v-for="item in menus">
          <!-- 有子菜单 -->
          <el-submenu
              v-if="item.children && item.children.length"
              :index="item.path || item.code"
              :key="item.code"
          >
            <template slot="title">
              <i :class="item.icon"></i><span>{{ item.name }}</span>
            </template>
            <el-menu-item
                v-for="c in item.children"
                :key="c.code"
                :index="c.path"
            >
              <i :class="c.icon"></i><span>{{ c.name }}</span>
            </el-menu-item>
          </el-submenu>

          <!-- 无子菜单 -->
          <el-menu-item v-else :index="item.path" :key="item.code">
            <i :class="item.icon"></i><span slot="title">{{ item.name }}</span>
          </el-menu-item>
        </template>
      </el-menu>
    </el-aside>

    <el-container>
      <!-- 顶部导航 -->
      <el-header class="header">
        <div class="header-left">
          <i
              :class="collapsed ? 'el-icon-s-unfold' : 'el-icon-s-fold'"
              class="collapse-btn"
              @click="collapsed = !collapsed"
          ></i>
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item>{{ currentMenu }}</el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        <div class="header-right">
          <el-badge :value="3" class="notice">
            <i
                class="el-icon-bell"
                style="font-size:20px;cursor:pointer"
                @click="handleNotice"
            ></i>
          </el-badge>
          <el-dropdown @command="handleCommand">
            <div class="avatar-wrap">
              <el-avatar :size="32" style="background:#409eff">
                {{ avatarChar }}
              </el-avatar>
              <span class="username">{{ userInfo && userInfo.nickname }}</span>
              <i class="el-icon-arrow-down"></i>
            </div>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item command="profile">个人中心</el-dropdown-item>
              <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </div>
      </el-header>

      <!-- 主内容区 -->
      <el-main class="main">
        <router-view />
      </el-main>
    </el-container>

  </el-container>
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'LayoutIndex',
  data() {
    return { collapsed: false }
  },
  computed: {
    // 直接从 store 取，store 的 menus 来自后端 /me 接口
    ...mapState(['userInfo', 'menus']),

    avatarChar() {
      const nick = this.userInfo && this.userInfo.nickname
      return nick ? nick[0] : 'U'
    },

    // 面包屑显示当前菜单名
    currentMenu() {
      const flat = this.menus.reduce((acc, m) => {
        if (m.children && m.children.length) return [...acc, m, ...m.children]
        return [...acc, m]
      }, [])
      const found = flat.find(m => m.path === this.$route.path)
      return found ? found.name : ''
    }
  },
  methods: {
    handleCommand(cmd) {
      if (cmd === 'logout') {
        this.$confirm('确定要退出登录吗？', '提示', { type: 'warning' })
            .then(() => {
              this.$store.commit('LOGOUT')
              this.$router.push('/login')
            })
            .catch(() => {})
      } else if (cmd === 'profile') {
        this.$message.info('个人中心开发中...')
      }
    },
    handleNotice() {
      this.$message.info('暂无新通知')
    }
  }
}
</script>

<style scoped>
.layout-wrap { height: 100vh; }

.aside {
  background: #001529;
  transition: width 0.3s;
  overflow: hidden;
}

.logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: flex-start;   /* ← 关键：改成左对齐 */
  gap: 10px;
  padding: 0 20px;               /* ← 跟菜单项保持相同的左 padding */
  color: white;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 1px;
  border-bottom: 1px solid rgba(255,255,255,0.08);
  overflow: hidden;
  white-space: nowrap;
}

/* 折叠时居中，避免图标贴到最左边难看 */
.logo.collapsed {
  justify-content: center;
  padding: 0;
}

.logo i {
  font-size: 20px;               /* 跟菜单图标差不多大 */
  color: #409eff;
  flex-shrink: 0;
}

.header {
  background: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 1px 4px rgba(0,21,41,.08);
  padding: 0 20px;
}
.header-left { display: flex; align-items: center; gap: 16px; }
.collapse-btn { font-size: 20px; cursor: pointer; color: #555; }
.collapse-btn:hover { color: #409eff; }

.header-right { display: flex; align-items: center; gap: 24px; }
.avatar-wrap {
  display: flex; align-items: center; gap: 8px;
  cursor: pointer; color: #333;
}
.username { font-size: 14px; }
.notice { margin-top: 6px; }

.main { background: #f0f2f5; padding: 20px; }

.el-menu { border-right: none; }

/* 让 element 菜单图标有间距 */
.el-menu-item i,
.el-submenu__title i { margin-right: 8px; }
</style>