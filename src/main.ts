import { createApp } from 'vue'
import { createPinia } from 'pinia';
import "vue-multiselect/dist/vue-multiselect.css";
import './style.css'
import App from './App.vue'

const pinia = createPinia();

createApp(App).use(pinia).mount('#app')