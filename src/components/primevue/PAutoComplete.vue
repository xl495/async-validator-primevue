<script setup lang="ts">
import { inject, computed } from 'vue'
import AutoComplete, { type AutoCompleteProps } from 'primevue/autocomplete'
import { formItemContextKey } from '../form/context'

export interface PAutoCompleteProps extends /* @vue-ignore */ AutoCompleteProps {}

defineOptions({ name: 'PAutoComplete' })

const props = defineProps<PAutoCompleteProps>()
const emit = defineEmits<{
  'update:modelValue': [value: any]
  'complete': [event: { query: string }]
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
  <AutoComplete
    v-bind="props"
    :disabled="isDisabled"
    :invalid="isInvalid"
    @change="onChange"
    @complete="emit('complete', $event)"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
