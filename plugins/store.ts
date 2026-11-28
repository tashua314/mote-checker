import { createStore } from 'vuex'
import { state, getters, mutations } from '../store'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(
    createStore({ state: () => structuredClone(state), getters, mutations })
  )
})
