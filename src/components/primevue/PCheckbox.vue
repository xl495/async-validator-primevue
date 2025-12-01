<script setup lang="ts">
import { inject, computed } from 'vue'
import Checkbox, { type CheckboxProps } from 'primevue/checkbox'
import { formItemContextKey } from '../form/context'

export interface PCheckboxProps extends /* @vue-ignore */ CheckboxProps {}

defineOptions({ name: 'PCheckbox' })

const props = defineProps<PCheckboxProps>()
const emit = defineEmits<{
  'update:modelValue': [value: boolean | any[]]
}>()

const formItemContext = inject(formItemContextKey, undefined)

const isDisabled = computed(() => props.disabled || formItemContext?.disabled)
const isInvalid = computed(() => formItemContext?.validateState === 'error')

const onChange = () => formItemContext?.handleContentChange()
</script>

<template>
  <Checkbox
    v-bind="props"
    :disabled="isDisabled"
    :invalid="isInvalid"
    @change="onChange"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
