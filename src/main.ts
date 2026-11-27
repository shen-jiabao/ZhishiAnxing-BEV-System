import { createApp } from 'vue'
import App from './App.vue'
import { myRouter } from './assets/ts/router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

createApp(App).use(myRouter).use(ElementPlus).mount('#app')