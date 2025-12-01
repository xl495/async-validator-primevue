<script setup lang="ts">
import { inject, computed } from 'vue'
import DatePicker, { type DatePickerProps } from 'primevue/datepicker'
import { formItemContextKey } from '../form/context'

export interface PDatePickerProps extends /* @vue-ignore */ DatePickerProps {}

defineOptions({ name: 'PDatePicker' })

const props = defineProps<PDatePickerProps>()
const emit = defineEmits<{
  'update:modelValue': [value: Date | Date[] | (Date | null)[] | null]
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
  <DatePicker
    v-bind="props"
    :disabled="isDisabled"
    :invalid="isInvalid"
    @date-select="onChange"
    @update:model-value="(val) => emit('update:modelValue', val ?? null)"
  />
</template>
