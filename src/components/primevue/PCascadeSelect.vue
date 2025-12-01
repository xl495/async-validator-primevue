<script setup lang="ts">
import { inject, computed } from 'vue'
import CascadeSelect, { type CascadeSelectProps } from 'primevue/cascadeselect'
import { formItemContextKey } from '../form/context'

export interface PCascadeSelectProps extends /* @vue-ignore */ CascadeSelectProps {}

defineOptions({ name: 'PCascadeSelect' })

const props = defineProps<PCascadeSelectProps>()
const emit = defineEmits<{
  'update:modelValue': [value: any]
}>()

const formItemContext = inject(formItemContextKey, undefined)

const isDisabled = computed(() => props.disabled || formItemContext?.disabled)
const isInvalid = computed(() => formItemContext?.validateState === 'error')

const onChange = () => {
  formItemContext?.handleContentChange()
  formItemContext?.handleContentBlur()
}
</script>

<template>
  <CascadeSelect
    v-bind="props"
    :disabled="isDisabled"
    :invalid="isInvalid"
    @change="onChange"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
