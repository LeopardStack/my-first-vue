import Vue from 'vue'
import Vuex from 'vuex'
import { getUserInfoApi } from '@/api/auth'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    token:       localStorage.getItem('token') || '',
    userInfo:    null,
    roles:       [],   // ['admin']
    permissions: [],   // ['admin:user:list', ...]
    menus:       []    // 树形菜单
  },
  mutations: {
    SET_TOKEN(state, token) {
      state.token = token
      localStorage.setItem('token', token)
    },
    SET_USER(state, data) {
      state.userInfo    = { id: data.id, username: data.username, nickname: data.nickname }
      state.roles       = data.roles || []
      state.permissions = data.permissions || []
      state.menus       = data.menus || []
    },
    LOGOUT(state) {
      state.token = ''; state.userInfo = null
      state.roles = []; state.permissions = []; state.menus = []
      localStorage.removeItem('token')
    }
  },
  actions: {
    /** 拿 token 后调 /me 拉用户信息 */
    async fetchUserInfo({ commit }) {
      const data = await getUserInfoApi()
      commit('SET_USER', data)
      return data
    }
  },
  getters: {
    hasPermission: state => code => state.permissions.includes(code),
    hasRole:       state => code => state.roles.includes(code)
  }
})