<script setup lang="ts">
import { inject, computed, nextTick } from 'vue'
import InputNumber, { type InputNumberProps } from 'primevue/inputnumber'
import { formItemContextKey } from '../form/context'

export interface PInputNumberProps extends /* @vue-ignore */ InputNumberProps {}

defineOptions({ name: 'PInputNumber' })

const props = defineProps<PInputNumberProps>()
const emit = defineEmits<{
  'update:modelValue': [value: number | null]
}>()

const formItemContext = inject(formItemContextKey, undefined)

const isDisabled = computed(() => props.disabled || formItemContext?.disabled)
const isInvalid = computed(() => formItemContext?.validateState === 'error')

const onBlur = () => {
  nextTick(() => {
    formItemContext?.handleContentBlur()
  })
}
const onInput = () => formItemContext?.handleContentInput()
</script>

<template>
  <InputNumber
    v-bind="props"
    :disabled="isDisabled"
    :invalid="isInvalid"
    @blur="onBlur"
    @input="onInput"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
