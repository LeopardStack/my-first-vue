<template>
  <el-container class="layout-wrap">

    <!-- 侧边栏 -->
    <el-aside :width="collapsed ? '64px' : '220px'" class="aside">
      <div class="logo">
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
          <el-submenu v-if="item.children" :index="item.path" :key="item.path">
            <template slot="title">
              <i :class="item.icon"></i>
              <span>{{ item.title }}</span>
            </template>
            <el-menu-item
              v-for="child in item.children"
              :key="child.path"
              :index="child.path"
            >
              <i :class="child.icon"></i>
              <span>{{ child.title }}</span>
            </el-menu-item>
          </el-submenu>

          <!-- 无子菜单 -->
          <el-menu-item v-else :index="item.path" :key="item.path">
            <i :class="item.icon"></i>
            <span slot="title">{{ item.title }}</span>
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
            <i class="el-icon-bell" style="font-size:20px;cursor:pointer"></i>
          </el-badge>
          <el-dropdown @command="handleCommand">
            <div class="avatar-wrap">
              <el-avatar :size="32" style="background:#409eff">
                {{ userInfo && userInfo.name ? userInfo.name[0] : 'U' }}
              </el-avatar>
              <span class="username">{{ userInfo && userInfo.name }}</span>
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

const allMenus = {
  admin: [
    { path: '/admin/dashboard', title: '数据总览', icon: 'el-icon-data-analysis' },
    {
      path: '/admin/user', title: '用户管理', icon: 'el-icon-user',
      children: [
        { path: '/admin/user/list', title: '用户列表', icon: 'el-icon-tickets' },
        { path: '/admin/user/role', title: '角色管理', icon: 'el-icon-s-custom' }
      ]
    },
    {
      path: '/admin/course', title: '课程管理', icon: 'el-icon-reading',
      children: [
        { path: '/admin/course/list', title: '课程列表', icon: 'el-icon-collection' },
        { path: '/admin/course/category', title: '课程分类', icon: 'el-icon-menu' }
      ]
    },
    { path: '/admin/notice', title: '公告管理', icon: 'el-icon-bell' },
    { path: '/admin/setting', title: '系统设置', icon: 'el-icon-setting' }
  ],
  teacher: [
    { path: '/teacher/dashboard', title: '工作台', icon: 'el-icon-data-analysis' },
    { path: '/teacher/course', title: '我的课程', icon: 'el-icon-reading' },
    { path: '/teacher/homework', title: '作业管理', icon: 'el-icon-edit-outline' },
    { path: '/teacher/score', title: '成绩录入', icon: 'el-icon-s-order' },
    { path: '/teacher/student', title: '我的学生', icon: 'el-icon-user' }
  ],
  student: [
    { path: '/student/dashboard', title: '我的主页', icon: 'el-icon-data-analysis' },
    { path: '/student/course', title: '我的课程', icon: 'el-icon-reading' },
    { path: '/student/homework', title: '我的作业', icon: 'el-icon-edit-outline' },
    { path: '/student/score', title: '我的成绩', icon: 'el-icon-s-data' },
    { path: '/student/notice', title: '通知公告', icon: 'el-icon-bell' }
  ]
}

export default {
  name: 'LayoutIndex',
  data() {
    return { collapsed: false }
  },
  computed: {
    ...mapState(['userInfo']),
    menus() {
      const role = this.userInfo?.role || ''
      return allMenus[role] || []
    },
    currentMenu() {
      const flat = this.menus.reduce((acc, m) => {
        if (m.children) return [...acc, ...m.children]
        return [...acc, m]
      }, [])
      const found = flat.find(m => m.path === this.$route.path)
      return found ? found.title : ''
    }
  },
  methods: {
    handleCommand(cmd) {
      if (cmd === 'logout') {
        this.$confirm('确定要退出登录吗？', '提示', { type: 'warning' }).then(() => {
          this.$store.commit('LOGOUT')
          this.$router.push('/login')
        }).catch(() => {})
      }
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
  justify-content: center;
  gap: 10px;
  color: white;
  font-size: 16px;
  font-weight: bold;
  border-bottom: 1px solid #ffffff15;
}
.logo i { font-size: 22px; color: #409eff; }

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
</style>