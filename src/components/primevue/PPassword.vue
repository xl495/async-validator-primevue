<script setup lang="ts">
import { inject, computed } from 'vue'
import Password, { type PasswordProps } from 'primevue/password'
import { formItemContextKey } from '../form/context'

export interface PPasswordProps extends /* @vue-ignore */ PasswordProps {}

defineOptions({ name: 'PPassword' })

const props = defineProps<PPasswordProps>()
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
  <Password
    v-bind="props"
    :disabled="isDisabled"
    :invalid="isInvalid"
    @blur="onBlur"
    @input="onInput"
    @change="onChange"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
