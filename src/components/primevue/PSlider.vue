<script setup lang="ts">
import { inject, computed } from 'vue'
import Slider, { type SliderProps } from 'primevue/slider'
import { formItemContextKey } from '../form/context'

export interface PSliderProps extends /* @vue-ignore */ SliderProps {}

defineOptions({ name: 'PSlider' })

const props = defineProps<PSliderProps>()
const emit = defineEmits<{
  'update:modelValue': [value: number | number[]]
}>()

const formItemContext = inject(formItemContextKey, undefined)

const isDisabled = computed(() => props.disabled || formItemContext?.disabled)

const onChange = () => formItemContext?.handleContentChange()
</script>

<template>
  <Slider
    v-bind="props"
    :disabled="isDisabled"
    @change="onChange"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>
