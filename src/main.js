import { createApp } from 'vue'
import App from './App.vue'
import DataVVue3 from '@kjgl77/datav-vue3'
import { install } from '@icon-park/vue-next/es/all'
import '@kjgl77/datav-vue3/dist/style.css'


const app = createApp(App)

import { createPinia } from 'pinia'
const pinia = createPinia()

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

app.use(ElementPlus)



install(app, 'icon')
app.use(DataVVue3)
app.use(pinia)
app.mount('#app')