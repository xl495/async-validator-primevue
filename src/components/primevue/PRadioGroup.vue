<script setup lang="ts">
import { inject, computed } from 'vue'
import RadioButton from 'primevue/radiobutton'
import { formItemContextKey } from '../form/context'

export interface RadioOption {
  label: string
  value: any
  disabled?: boolean
}

export interface PRadioGroupProps {
  modelValue?: any
  options: RadioOption[]
  name?: string
  disabled?: boolean
  direction?: 'horizontal' | 'vertical'
}

defineOptions({ name: 'PRadioGroup' })

const props = withDefaults(defineProps<PRadioGroupProps>(), {
  modelValue: undefined,
  name: undefined,
  disabled: false,
  direction: 'horizontal'
})

const emit = defineEmits<{
  'update:modelValue': [value: any]
}>()

const formItemContext = inject(formItemContextKey, undefined)

const isDisabled = computed(() => props.disabled || formItemContext?.disabled)
const isInvalid = computed(() => formItemContext?.validateState === 'error')

const onChange = () => formItemContext?.handleContentChange()
</script>

<template>
  <div :class="['p-radio-group', `p-radio-group--${direction}`]">
    <div
      v-for="option in options"
      :key="option.value"
      class="p-radio-group__item"
    >
      <RadioButton
        :model-value="modelValue"
        :input-id="`${name}-${option.value}`"
        :name="name"
        :value="option.value"
        :disabled="isDisabled || option.disabled"
        :invalid="isInvalid"
        @value-change="onChange"
        @update:model-value="emit('update:modelValue', $event)"
      />
      <label :for="`${name}-${option.value}`" class="p-radio-group__label">
        {{ option.label }}
      </label>
    </div>
  </div>
</template>

<style>
.p-radio-group {
  display: flex;
  gap: 16px;
}

.p-radio-group--vertical {
  flex-direction: column;
  gap: 12px;
}

.p-radio-group__item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.p-radio-group__label {
  cursor: pointer;
  user-select: none;
}
</style>
