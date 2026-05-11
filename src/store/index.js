import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    userInfo: null,  // 存登录用户信息
    token: ''
  },
  mutations: {
    SET_USER(state, user) {
      state.userInfo = user
    },
    SET_TOKEN(state, token) {
      state.token = token
      localStorage.setItem('token', token)
    },
    LOGOUT(state) {
      state.userInfo = null
      state.token = ''
      localStorage.removeItem('token')
    }
  },
  getters: {
    role: state => state.userInfo?.role || ''
  }
})