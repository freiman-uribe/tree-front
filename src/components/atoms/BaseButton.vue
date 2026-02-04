<script setup lang="ts">
import type { PropsButton } from "../../types/node.type";

const props = withDefaults(defineProps<PropsButton>(), {
    buttonType: "button",
    buttonClass: "",
    buttonDisabled: false
});

const emit = defineEmits<{
  click: [];
}>();

function handleClick() {
  emit('click');
}
</script>

<template>
    <button @click="handleClick" :class="props.buttonClass" :type="props.buttonType" :disabled="props.buttonDisabled">
        <slot />
    </button>
</template>