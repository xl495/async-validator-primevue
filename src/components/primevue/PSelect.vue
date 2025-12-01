<script setup lang="ts">
import { inject, computed } from 'vue'
import Select, { type SelectProps } from 'primevue/select'
import { formItemContextKey } from '../form/context'

export interface PSelectProps extends SelectProps {}

defineOptions({ name: 'PSelect' })

const props = defineProps<PSelectProps>()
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
  <Select
    v-bind="props"
    :disabled="isDisabled"
    :invalid="isInvalid"
    @change="onChange"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
