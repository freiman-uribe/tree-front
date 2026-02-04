<script setup lang="ts">
import { onMounted, ref } from "vue";
import { storeToRefs } from "pinia";
import { useNodeStore } from "../../store/node.store";
import VueMultiselect from 'vue-multiselect'
import type { Locale } from "../../types/node.type";

const nodesStore = useNodeStore();

const { breadcrumb, locales, currentLocale } = storeToRefs(nodesStore);

const selectLocale = ref<null | Locale>(null);

onMounted(async() => {
    await nodesStore.fetchLocales();
    selectLocale.value = currentLocale.value ? { label: currentLocale.value.label, locale: currentLocale.value.locale } : null;
});
const goTo = async (index?: number) => {
    try {
        await nodesStore.goBack(index);
    } catch (error) {
        // El error ya se maneja en el store
    }
};

const handleSelectChange = async (selectedOption: Locale) => {
    try {
        await nodesStore.setLocale(selectedOption);
    } catch (error) {
        // El error ya se maneja en el store
    }
};

</script>
<template>
   <header class="top-bar">
        <div class="breadcrumbs">
            <div class="breadcrumb-item " @click="goTo()">
                <iconify-icon icon="lucide:home" style="font-size: 16px"></iconify-icon>
                <span>Raíz</span>
            </div>
            <div class="breadcrumb-item breadcrumb-current" v-for="(node, index) in breadcrumb" :key="node.id" @click="goTo(index)">
                <iconify-icon icon="lucide:chevron-right" style="font-size: 14px"></iconify-icon>
                {{ node.title }}
            </div>
        </div>
        <div class="actions-area">
            <VueMultiselect id="selectLocale" v-model="selectLocale" @select="handleSelectChange" :options="locales"
                :max-height="200":preserve-search="true" placeholder="Selecciona los Idiomas" label="label"
                track-by="locale" :preselect-first="false">
            </VueMultiselect>
        </div>
    </header>
</template>
<style scoped>
</style>