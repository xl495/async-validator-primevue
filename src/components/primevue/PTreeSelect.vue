<script setup lang="ts">
import { inject, computed } from 'vue'
import TreeSelect, { type TreeSelectProps } from 'primevue/treeselect'
import { formItemContextKey } from '../form/context'

export interface PTreeSelectProps extends /* @vue-ignore */ TreeSelectProps {}

defineOptions({ name: 'PTreeSelect' })

const props = defineProps<PTreeSelectProps>()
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
  <TreeSelect
    v-bind="props"
    :disabled="isDisabled"
    :invalid="isInvalid"
    @node-select="onChange"
    @node-unselect="onChange"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
