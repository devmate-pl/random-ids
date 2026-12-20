import { createApp } from 'vue'
import { registerPlugins } from '@/plugins'
import store from '@/store/store'
import App from './App.vue'

const app = createApp(App)

registerPlugins(app)

app.use(store)

app.mount('#app')
