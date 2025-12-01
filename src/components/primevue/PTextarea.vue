<script setup lang="ts">
import { inject, computed } from 'vue'
import Textarea, { type TextareaProps } from 'primevue/textarea'
import { formItemContextKey } from '../form/context'

export interface PTextareaProps extends /* @vue-ignore */ TextareaProps {}

defineOptions({ name: 'PTextarea' })

const props = defineProps<PTextareaProps>()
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
  <Textarea
    v-bind="props"
    :disabled="isDisabled"
    :invalid="isInvalid"
    @blur="onBlur"
    @input="onInput"
    @change="onChange"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
