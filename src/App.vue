<script setup lang="ts">
import { onMounted} from "vue";
import { useNodeStore } from "./store/node.store";
import BaseContent from "./components/organism/BaseContent.vue";
import BaseBreadcrumb from './components/Molecules/BaseBreadcrumb.vue'

const nodeStore = useNodeStore();

onMounted(async() => {
  await nodeStore.fetchLocales();
  await nodeStore.fetchNodes();
});
</script>

<template>
  <div class="app-container">
    <div class="main-content">
      <base-breadcrumb />
      <base-content />
    </div>
  </div>
</template>
