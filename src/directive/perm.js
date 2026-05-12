import store from '@/store'

export default {
    inserted(el, binding) {
        const { value } = binding   // 用法：v-perm="'user:add'"
        if (value && !store.state.permissions.includes(value)) {
            el.parentNode?.removeChild(el)
        }
    }
}