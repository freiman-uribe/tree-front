<script setup lang="ts">
import { ref, computed } from "vue";
import { storeToRefs } from 'pinia';
import { useNodeStore } from "../../store/node.store";
import VueMultiselect from 'vue-multiselect'
import BaseButton from '../atoms/BaseButton.vue'
import BaseLoader from '../atoms/BaseLoader.vue'
import BaseList from '../Molecules/BaseList.vue'

const nodeStore = useNodeStore();

const {
    nodes,
    locales,
    error,
    loading,
    successMessage
} = storeToRefs(nodeStore)

const showModal = ref<boolean>(false);
const showErrors = ref<boolean>(false);
const valuesLanguage = ref<Array<{ label: string; locale: string }>>([]);
const valuesNodes = ref<{ id: number } | null>(null);
const localError = ref<string | null>(null);

const isParentValid = computed(() => valuesNodes.value !== null);
const isLanguagesValid = computed(() => valuesLanguage.value.length > 0);
const isFormValid = computed(() => isParentValid.value && isLanguagesValid.value);

const handleModal = () => {
    showModal.value = !showModal.value;
    if (!showModal.value) {
        showErrors.value = false;
        valuesNodes.value = null;
        valuesLanguage.value = [];
    }
};

const handleCreateNode = async () => {
    showErrors.value = true;
    localError.value = null;

    if (!isFormValid.value) {
        return;
    }

    if (!valuesNodes.value) {
        return;
    }

    try {
        const selectedLocales = valuesLanguage.value.map(option => option.locale);

        await nodeStore.fetchCreateNode({
            parent: valuesNodes.value.id,
            locales: selectedLocales
        });
        handleModal();
    } catch (error: any) {
        localError.value = error.message || "Error al crear el nodo";
    }
};

const dismissError = () => {
    nodeStore.clearError();
    localError.value = null;
};

const dismissSuccess = () => {
    nodeStore.clearSuccess();
};
</script>

<template>
    <div class="view-container">
        <!-- Mensaje de Error Global -->
        <div v-if="error" class="alert alert-error">
            <iconify-icon icon="lucide:alert-circle" style="font-size: 20px"></iconify-icon>
            <span>{{ error }}</span>
            <button class="alert-close" @click="dismissError">
                <iconify-icon icon="lucide:x" style="font-size: 16px"></iconify-icon>
            </button>
        </div>

        <!-- Mensaje de Éxito -->
        <div v-if="successMessage" class="alert alert-success">
            <iconify-icon icon="lucide:check-circle" style="font-size: 20px"></iconify-icon>
            <span>{{ successMessage }}</span>
            <button class="alert-close" @click="dismissSuccess">
                <iconify-icon icon="lucide:x" style="font-size: 16px"></iconify-icon>
            </button>
        </div>

        <!-- Indicador de Carga -->
        <div v-if="loading" class="loading-overlay">
            <base-loader size="lg" color="white" />
            <p>Cargando...</p>
        </div>

        <div class="view-header">
            <div class="view-title">
                <h1>Categorías Principales</h1>
                <div class="view-subtitle">Viendo {{ nodes.length }} nodo{{ nodes.length !== 1 ? 's' : '' }} en este
                    nivel</div>
            </div>
            <base-button button-type="button" button-class="btn btn-primary" @click="handleModal" :button-disabled="loading">
                <iconify-icon icon="lucide:plus" style="font-size: 18px"></iconify-icon>
                Crear Nodo
            </base-button>
            <div v-if="showModal" class="modal-overlay" @click.self="handleModal">
                <div class="modal">
                    <div class="modal-header">
                        <h2>Crear Nuevo Nodo</h2>
                        <button class="btn-close" @click="handleModal">
                            <iconify-icon icon="lucide:x" style="font-size: 20px"></iconify-icon>
                        </button>
                    </div>

                    <div class="modal-body">
                        <!-- Error Local del Modal -->
                        <div v-if="localError" class="alert alert-error">
                            <iconify-icon icon="lucide:alert-circle" style="font-size: 18px"></iconify-icon>
                            <span>{{ localError }}</span>
                        </div>

                        <div class="form-group">
                            <label for="select-parent">Nodo Padre *</label>
                            <VueMultiselect id="select-parent" v-model="valuesNodes" :options="nodes"
                                :preserve-search="true" :max-height="200" :required="true"
                                placeholder="Selecciona un Padre" label="title" track-by="id" :preselect-first="false">
                            </VueMultiselect>
                            <span v-if="showErrors && !isParentValid" class="error-message">
                                El nodo padre es obligatorio
                            </span>
                        </div>

                        <div class="form-group">
                            <label for="multiselect">Idiomas *</label>
                            <VueMultiselect id="multiselect" v-model="valuesLanguage" :options="locales"
                                :multiple="true" :required="true" :max-height="200" :close-on-select="false"
                                :clear-on-select="false" :preserve-search="true" placeholder="Selecciona los Idiomas"
                                label="label" track-by="locale" :preselect-first="false">
                            </VueMultiselect>
                            <span v-if="showErrors && !isLanguagesValid" class="error-message">
                                Debes seleccionar al menos un idioma
                            </span>
                        </div>
                    </div>

                    <div class="modal-footer">
                        <base-button button-type="button" button-class="btn btn-outline" @click="handleModal" :button-disabled="loading">
                            Cancelar
                        </base-button>
                        <base-button button-type="button" button-class="btn btn-primary" @click="handleCreateNode" :button-disabled="loading">
                            <iconify-icon v-if="!loading" icon="lucide:plus" style="font-size: 18px"></iconify-icon>
                            <span v-if="loading">Creando...</span>
                            <span v-else>Crear Nodo</span>
                        </base-button>
                    </div>
                </div>
            </div>
        </div>
        <div class="nodes-grid">
            <base-list v-for="node in nodes" :key="node.id" :node="node" />
        </div>
    </div>
</template>