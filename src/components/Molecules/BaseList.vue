<script setup lang="ts">
import { ref } from 'vue';
import BaseButton from '../atoms/BaseButton.vue'
import BaseLoader from '../atoms/BaseLoader.vue'
import { useNodeStore } from "../../store/node.store";
import type { Node } from "../../types/node.type";

defineProps<{ node: Node }>();

const nodeStore = useNodeStore();
const deleting = ref(false);

const handleChildren = async (node: Node) => {
  try {
    await nodeStore.selectNode(node);
  } catch (error) {
    // El error ya se maneja en el store
  }
};

const handleDeleteNode = async (node: Node) => {
  if (deleting.value) return;
  
  if (!confirm(`¿Estás seguro de que deseas eliminar el nodo "${node.title}"?`)) {
    return;
  }
  
  try {
    deleting.value = true;
    await nodeStore.fetchDeleteNode(node.id);
  } catch (error) {
    // El error ya se maneja en el store
  } finally {
    deleting.value = false;
  }
};
</script>

<template>
  <div class="node-card">
    <div class="node-icon">
      <iconify-icon icon="lucide:folder" style="font-size: 24px"></iconify-icon>
    </div>
    <div class="node-info">
      {{ node.title }}
    </div>
    
    <div class="node-actions">
      <base-button button-class="btn btn-outline" @click="handleChildren(node)" :button-disabled="deleting">
        Ver Hijos
      </base-button>
      <base-button button-class="btn-icon" @click="handleDeleteNode(node)" :button-disabled="deleting">
        <iconify-icon v-if="!deleting" icon="lucide:trash-2" style="font-size: 18px"></iconify-icon>
        <base-loader v-else size="sm" color="muted" />
      </base-button>
    </div>
  </div>
</template>

<style scoped>
</style>
