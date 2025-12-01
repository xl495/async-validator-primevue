<script setup lang="ts">
import { provide, reactive, toRefs } from 'vue'
import { formContextKey } from './context'
import type { FormProps, FormItemInstance, FormExpose } from './types'

const props = withDefaults(defineProps<FormProps>(), {
  labelPosition: 'right',
  disabled: false,
  scrollToError: false,
  scrollIntoViewOptions: true
})

const fields: FormItemInstance[] = []

const addField = (field: FormItemInstance) => {
  fields.push(field)
}

const removeField = (field: FormItemInstance) => {
  const index = fields.indexOf(field)
  if (index > -1) fields.splice(index, 1)
}

/** 滚动到第一个错误的表单项 */
const scrollToFirstError = (invalidFields: FormItemInstance[]) => {
  const firstErrorField = invalidFields[0]
  if (firstErrorField?.$el) {
    if (props.scrollIntoViewOptions) {
      firstErrorField.$el.scrollIntoView(
        typeof props.scrollIntoViewOptions === 'boolean'
          ? { behavior: 'smooth', block: 'center' }
          : props.scrollIntoViewOptions
      )
    }
  }
}

/** 验证所有字段 */
const validate = async (): Promise<boolean> => {
  if (fields.length === 0) return true
  const results = await Promise.all(fields.map(field => field.validate()))
  const isValid = results.every(Boolean)

  // 如果验证失败且开启了滚动到错误项
  if (!isValid && props.scrollToError) {
    const invalidFields = fields.filter((_, index) => !results[index])
    scrollToFirstError(invalidFields)
  }

  return isValid
}

/** 验证指定字段 */
const validateField = async (prop: string): Promise<boolean> => {
  const field = fields.find(f => f.prop === prop)
  if (field) return field.validate()
  return true
}

/** 重置所有字段 */
const resetFields = () => {
  fields.forEach(field => field.resetField())
}

/** 清除验证状态 */
const clearValidate = (props?: string | string[]) => {
  const targetFields = props
    ? fields.filter(f => (Array.isArray(props) ? props : [props]).includes(f.prop!))
    : fields
  targetFields.forEach(field => field.clearValidate())
}

/** 滚动到指定字段 */
const scrollToField = (prop: string) => {
  const field = fields.find(f => f.prop === prop)
  if (field?.$el) {
    field.$el.scrollIntoView(
      typeof props.scrollIntoViewOptions === 'boolean'
        ? { behavior: 'smooth', block: 'center' }
        : props.scrollIntoViewOptions
    )
  }
}

provide(formContextKey, reactive({
  ...toRefs(props),
  addField,
  removeField
}))

defineExpose<FormExpose>({
  validate,
  validateField,
  resetFields,
  clearValidate,
  scrollToField
})
</script>

<template>
  <form class="p-form" :class="[`p-form--label-${labelPosition}`]" @submit.prevent>
    <slot />
  </form>
</template>

<style scoped>
.p-form {
  width: 100%;
}

.p-form--label-top :deep(.p-form-item) {
  flex-direction: column;
  align-items: flex-start;
}

.p-form--label-top :deep(.p-form-item__label) {
  margin-bottom: 8px;
  text-align: left;
}
</style>
