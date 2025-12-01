<script setup lang="ts">
import { inject, computed } from 'vue'
import MultiSelect, { type MultiSelectProps } from 'primevue/multiselect'
import { formItemContextKey } from '../form/context'

export interface PMultiSelectProps extends /* @vue-ignore */ MultiSelectProps {}

defineOptions({ name: 'PMultiSelect' })

const props = defineProps<PMultiSelectProps>()
const emit = defineEmits<{
  'update:modelValue': [value: any[]]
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
  <MultiSelect
    v-bind="props"
    :disabled="isDisabled"
    :invalid="isInvalid"
    @change="onChange"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
