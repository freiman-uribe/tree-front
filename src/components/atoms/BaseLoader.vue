<script setup lang="ts">
import { computed } from 'vue';
import type { PropsLoader } from "../../types/node.type";

const props = withDefaults(defineProps<PropsLoader>(), {
  size: 'md',
  color: 'primary'
});

const sizeClass = computed(() => `loader-${props.size}`);
const colorClass = computed(() => `loader-${props.color}`);
</script>

<template>
  <div class="loader" :class="[sizeClass, colorClass]"></div>
</template>

<style scoped>
.loader {
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.loader-sm {
  width: 16px;
  height: 16px;
  border-width: 2px;
}

.loader-md {
  width: 24px;
  height: 24px;
  border-width: 3px;
}

.loader-lg {
  width: 48px;
  height: 48px;
  border-width: 4px;
}

.loader-primary {
  border: 3px solid rgba(37, 99, 235, 0.3);
  border-top-color: #2563eb;
}

.loader-white {
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
}

.loader-muted {
  border: 3px solid rgba(148, 163, 184, 0.3);
  border-top-color: #94a3b8;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
