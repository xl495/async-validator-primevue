<script setup lang="ts">
import { inject, provide, reactive, ref, computed, onMounted, onBeforeUnmount, watch, useTemplateRef } from 'vue'
import Schema from 'async-validator'
import { formContextKey, formItemContextKey } from './context'
import { getValueByPath, setValueByPath, cloneDeep } from './utils'
import type { FormItemProps, FormItemContext, FormItemInstance, ValidateState, RuleItem } from './types'

const props = withDefaults(defineProps<FormItemProps>(), {
  trigger: 'blur'
})

const formItemRef = useTemplateRef<HTMLDivElement>('formItemRef')
const formContext = inject(formContextKey, undefined)

// 验证状态
const validateState = ref<ValidateState>('')
const validateMessage = ref('')

// 保存初始值用于重置
let initialValue: any = undefined

// 获取字段值（支持嵌套路径如 'user.name'）
const fieldValue = computed(() => {
  if (!formContext?.model || !props.prop) return undefined
  return getValueByPath(formContext.model, props.prop)
})

// 根据值类型推断 async-validator 的 type
const inferType = (value: any): string | undefined => {
  if (value === null || value === undefined) return undefined
  if (typeof value === 'number') return 'number'
  if (typeof value === 'boolean') return 'boolean'
  if (Array.isArray(value)) return 'array'
  if (value instanceof Date) return 'date'
  return undefined
}

// 获取验证规则（合并 Form 规则和 FormItem 规则，并自动推断 type）
const fieldRules = computed(() => {
  const formRules = props.prop ? formContext?.rules?.[props.prop] : undefined
  const itemRules = props.rules
  const rules = [
    ...(Array.isArray(formRules) ? formRules : formRules ? [formRules] : []),
    ...(Array.isArray(itemRules) ? itemRules : itemRules ? [itemRules] : [])
  ]

  // 自动为没有指定 type 的规则推断类型
  const inferredType = inferType(fieldValue.value)
  if (inferredType) {
    return rules.map(rule => {
      // 如果规则没有指定 type，自动补充
      if (!rule.type) {
        return { ...rule, type: inferredType }
      }
      return rule
    })
  }

  return rules
})

// 是否必填
const isRequired = computed(() => {
  return props.required || fieldRules.value.some(rule => rule.required)
})

// 是否禁用
const isDisabled = computed(() => formContext?.disabled ?? false)

// 计算 label 宽度样式
const labelStyle = computed(() => {
  const width = props.labelWidth ?? formContext?.labelWidth
  if (!width) return {}
  return {
    width: typeof width === 'number' ? `${width}px` : width
  }
})

/** 执行验证 */
const validate = async (): Promise<boolean> => {
  if (!props.prop || fieldRules.value.length === 0) return true

  const schema = new Schema({ [props.prop]: fieldRules.value as RuleItem[] })

  try {
    // debugger
    await schema.validate({ [props.prop]: fieldValue.value }, { firstFields: true })
    validateState.value = 'success'
    validateMessage.value = ''
    return true
  } catch (err: any) {
    validateState.value = 'error'
    validateMessage.value = err.errors?.[0]?.message || '验证失败'
    return false
  }
}

/** 根据 trigger 过滤规则并验证 */
const validateByTrigger = (trigger: string) => {
  const rules = fieldRules.value.filter(rule => {
    const ruleTrigger = (rule as any).trigger || props.trigger
    return Array.isArray(ruleTrigger)
      ? ruleTrigger.includes(trigger)
      : ruleTrigger === trigger
  })
  if (rules.length > 0) {
    validate()
  }
}

// 四个核心方法，提供给子组件调用
const handleContentBlur = () => {
  validateByTrigger('blur')
}


const handleContentInput = () => {
  validateByTrigger('input')
}

const handleContentChange = () => {
  validateByTrigger('change')
}

/** 重置字段 */
const resetField = () => {
  validateState.value = ''
  validateMessage.value = ''
  // 重置值到初始值
  if (props.prop && formContext?.model && initialValue !== undefined) {
    setValueByPath(formContext.model, props.prop, cloneDeep(initialValue))
  }
}

/** 清除验证状态 */
const clearValidate = () => {
  validateState.value = ''
  validateMessage.value = ''
}

// 提供给子组件的上下文
const formItemContext = reactive<FormItemContext>({
  handleContentBlur,
  handleContentInput,
  handleContentChange,
  validateState: validateState.value,
  validateMessage: validateMessage.value,
  disabled: isDisabled.value
})

// 监听状态变化，更新 context
watch([validateState, validateMessage, isDisabled], () => {
  formItemContext.validateState = validateState.value
  formItemContext.validateMessage = validateMessage.value
  formItemContext.disabled = isDisabled.value
})

provide(formItemContextKey, formItemContext)

// FormItem 实例
const instance: FormItemInstance = reactive({
  prop: props.prop,
  validate,
  resetField,
  clearValidate,
  $el: undefined as HTMLElement | undefined
})

onMounted(() => {
  // 设置 DOM 元素引用
  instance.$el = formItemRef.value ?? undefined
  // 保存初始值
  if (props.prop && formContext?.model) {
    initialValue = cloneDeep(getValueByPath(formContext.model, props.prop))
  }
  // 注册到 Form
  formContext?.addField(instance)
})

onBeforeUnmount(() => {
  formContext?.removeField(instance)
})

defineExpose({
  validate,
  resetField,
  clearValidate
})
</script>

<template>
  <div ref="formItemRef" class="p-form-item" :class="{
    'is-error': validateState === 'error',
    'is-required': isRequired
  }">
    <label v-if="label" class="p-form-item__label" :style="labelStyle">
      <span v-if="isRequired" class="p-form-item__required">*</span>
      {{ label }}
    </label>
    <div class="p-form-item__content">
      <slot />
      <transition name="p-form-item-error">
        <div v-if="validateState === 'error'" class="p-form-item__error">
          {{ validateMessage }}
        </div>
      </transition>
    </div>
  </div>
</template>

<style scoped>
.p-form-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 18px;
}

.p-form-item__label {
  flex-shrink: 0;
  padding-right: 12px;
  line-height: 32px;
  font-size: 14px;
  color: var(--p-text-color, #333);
  text-align: right;
}

.p-form-item__required {
  color: var(--p-red-500, #ef4444);
  margin-right: 4px;
}

.p-form-item__content {
  flex: 1;
  position: relative;
}

.p-form-item__error {
  position: absolute;
  top: 100%;
  left: 0;
  padding-top: 4px;
  font-size: 12px;
  color: var(--p-red-500, #ef4444);
  line-height: 1;
}

.p-form-item.is-error :deep(.p-inputtext),
.p-form-item.is-error :deep(.p-select),
.p-form-item.is-error :deep(.p-textarea),
.p-form-item.is-error :deep(.p-password-input) {
  border-color: var(--p-red-500, #ef4444);
}

/* 错误信息动画 */
.p-form-item-error-enter-active,
.p-form-item-error-leave-active {
  transition: opacity 0.2s, transform 0.2s;
}

.p-form-item-error-enter-from,
.p-form-item-error-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
