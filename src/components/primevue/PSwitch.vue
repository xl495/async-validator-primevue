<script setup lang="ts">
import { inject, computed } from 'vue'
import ToggleSwitch, { type ToggleSwitchProps } from 'primevue/toggleswitch'
import { formItemContextKey } from '../form/context'

export interface PSwitchProps extends /* @vue-ignore */ ToggleSwitchProps {}

defineOptions({ name: 'PSwitch' })

const props = defineProps<PSwitchProps>()
const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const formItemContext = inject(formItemContextKey, undefined)

const isDisabled = computed(() => props.disabled || formItemContext?.disabled)
const isInvalid = computed(() => formItemContext?.validateState === 'error')

const onChange = () => formItemContext?.handleContentChange()
</script>

<template>
  <ToggleSwitch
    v-bind="props"
    :disabled="isDisabled"
    :invalid="isInvalid"
    @change="onChange"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
