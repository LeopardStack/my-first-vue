import Vue from 'vue'
import VueRouter from 'vue-router'
import store from '../store'

Vue.use(VueRouter)

const routes = [
  {
    path: '/login',
    component: () => import('../views/Login.vue'),
    meta: { public: true }
  },
  // 管理员
  {
    path: '/admin',
    component: () => import('../layout/index.vue'),
    meta: { roles: ['admin'] },
    redirect: '/admin/dashboard',
    children: [
      { path: 'dashboard', component: () => import('../views/admin/Dashboard.vue') },
      { path: 'user/list',  component: () => import('../views/admin/UserList.vue') },
      { path: 'user/role',  component: () => import('../views/admin/UserRole.vue') },
      { path: 'course/list', component: () => import('../views/admin/CourseList.vue') },
      { path: 'notice',    component: () => import('../views/admin/Notice.vue') }
    ]
  },
  // 教师
  {
    path: '/teacher',
    component: () => import('../layout/index.vue'),
    meta: { roles: ['teacher'] },
    redirect: '/teacher/dashboard',
    children: [
      { path: 'dashboard', component: () => import('../views/teacher/Dashboard.vue') },
      { path: 'course',    component: () => import('../views/teacher/Course.vue') },
      { path: 'score',     component: () => import('../views/teacher/Score.vue') }
    ]
  },
  // 学生
  {
    path: '/student',
    component: () => import('../layout/index.vue'),
    meta: { roles: ['student'] },
    redirect: '/student/dashboard',
    children: [
      { path: 'dashboard', component: () => import('../views/student/Dashboard.vue') },
      { path: 'course',    component: () => import('../views/student/Course.vue') },
      { path: 'score',     component: () => import('../views/student/Score.vue') }
    ]
  },
  { path: '/', redirect: '/login' }
]

const router = new VueRouter({ mode: 'history', routes })

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.meta.public) return next()
  if (!token) return next('/login')
  const role = store.state.userInfo?.role
  if (to.meta.roles && role && !to.meta.roles.includes(role)) {
    next('/login')
  } else {
    next()
  }
})

export default router