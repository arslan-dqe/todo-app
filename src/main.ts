import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)

// Router and Pinia will be added in Part 2 and Part 3
// app.use(router)
// app.use(createPinia())

app.mount('#app')
