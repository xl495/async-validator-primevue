<script setup lang="ts">
import { inject, computed } from 'vue'
import InputText, { type InputTextProps } from 'primevue/inputtext'
import { formItemContextKey } from '../form/context'

export interface PInputTextProps extends /* @vue-ignore */ InputTextProps {}

defineOptions({ name: 'PInputText' })

const props = defineProps<PInputTextProps>()
const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const formItemContext = inject(formItemContextKey, undefined)

const isDisabled = computed(() => props.disabled || formItemContext?.disabled)
const isInvalid = computed(() => formItemContext?.validateState === 'error')

const onBlur = () => formItemContext?.handleContentBlur()
const onInput = () => formItemContext?.handleContentInput()
const onChange = () => formItemContext?.handleContentChange()
</script>

<template>
  <InputText
    v-bind="props"
    :disabled="isDisabled"
    :invalid="isInvalid"
    @blur="onBlur"
    @input="onInput"
    @value-change="onChange"
    @update:model-value="(val?: string) => emit('update:modelValue', val ?? '')"
  />
</template>
