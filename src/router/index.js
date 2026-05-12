import Vue from 'vue'
import VueRouter from 'vue-router'
import store from '@/store'
import { Message } from 'element-ui'

Vue.use(VueRouter)

const routes = [
  { path: '/login', component: () => import('@/views/Login.vue'), meta: { public: true } },
  { path: '/403',   component: () => import('@/views/error/403.vue'), meta: { public: true } },

  {
    path: '/admin',
    component: () => import('@/layout/index.vue'),
    meta: { roles: ['admin'] },
    redirect: '/admin/dashboard',
    children: [
      { path: 'dashboard',   component: () => import('@/views/admin/Dashboard.vue'),  meta: { perm: 'admin:dashboard' } },
      { path: 'user/list',   component: () => import('@/views/admin/UserList.vue'),   meta: { perm: 'admin:user:list' } },
      { path: 'user/role',   component: () => import('@/views/admin/UserRole.vue'),   meta: { perm: 'admin:user:role' } },
      { path: 'course/list', component: () => import('@/views/admin/CourseList.vue'), meta: { perm: 'admin:course:list' } },
      { path: 'notice',      component: () => import('@/views/admin/Notice.vue'),     meta: { perm: 'admin:notice' } }
    ]
  },
  {
    path: '/teacher',
    component: () => import('@/layout/index.vue'),
    meta: { roles: ['teacher'] },
    redirect: '/teacher/dashboard',
    children: [
      { path: 'dashboard', component: () => import('@/views/teacher/Dashboard.vue'), meta: { perm: 'teacher:dashboard' } },
      { path: 'course',    component: () => import('@/views/teacher/Course.vue'),    meta: { perm: 'teacher:course' } },
      { path: 'score',     component: () => import('@/views/teacher/Score.vue'),     meta: { perm: 'teacher:score' } }
    ]
  },
  {
    path: '/student',
    component: () => import('@/layout/index.vue'),
    meta: { roles: ['student'] },
    redirect: '/student/dashboard',
    children: [
      { path: 'dashboard', component: () => import('@/views/student/Dashboard.vue'), meta: { perm: 'student:dashboard' } },
      { path: 'course',    component: () => import('@/views/student/Course.vue'),    meta: { perm: 'student:course' } },
      { path: 'score',     component: () => import('@/views/student/Score.vue'),     meta: { perm: 'student:score' } }
    ]
  },
  { path: '/',  redirect: '/login' },
  { path: '*',  redirect: '/login' }
]

const router = new VueRouter({ mode: 'history', routes })

router.beforeEach(async (to, from, next) => {
  if (to.meta.public) return next()

  const token = localStorage.getItem('token')
  if (!token) return next('/login')

  // 刷新页面后 store 是空的，要重新拉一次用户信息
  if (!store.state.userInfo) {
    try {
      await store.dispatch('fetchUserInfo')
    } catch (e) {
      store.commit('LOGOUT')
      return next('/login')
    }
  }

  // 角色检查
  if (to.meta.roles && !to.meta.roles.some(r => store.state.roles.includes(r))) {
    Message.warning('您没有访问该页面的权限')
    return next('/403')
  }
  // 具体权限码检查
  if (to.meta.perm && !store.state.permissions.includes(to.meta.perm)) {
    Message.warning('您没有访问该页面的权限')
    return next('/403')
  }
  next()
})

export default router