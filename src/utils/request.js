import axios from 'axios'
import { Message } from 'element-ui'
import router from '@/router'
import store from '@/store'

const service = axios.create({
    baseURL: '/api',
    timeout: 10000
})

// 请求拦截：自动加 token
service.interceptors.request.use(config => {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
})

// 响应拦截：统一错误处理
service.interceptors.response.use(
    res => res.data,
    err => {
        const status = err.response?.status
        if (status === 401) {
            Message.error('登录已过期，请重新登录')
            store.commit('LOGOUT')
            router.push('/login')
        } else if (status === 403) {
            Message.error('没有权限访问')
        } else {
            Message.error(err.response?.data?.message || '请求失败')
        }
        return Promise.reject(err)
    }
)

export default service