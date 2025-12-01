import type { RuleItem as asyncValidatorRuleItem } from 'async-validator'

export interface RuleItem extends asyncValidatorRuleItem {
  trigger?: ValidateTrigger | ValidateTrigger[]
}

/** 验证规则，key 为字段路径 */
export type FormRules = Record<string, RuleItem | RuleItem[]>

/** 验证触发时机 */
export type ValidateTrigger = 'blur' | 'change'

/** 验证状态 */
export type ValidateState = 'success' | 'error' | ''

/** Form 组件 props */
export interface FormProps {
  /** 表单数据对象 */
  model: Record<string, any>
  /** 验证规则 */
  rules?: FormRules
  /** label 宽度 */
  labelWidth?: string | number
  /** label 位置 */
  labelPosition?: 'left' | 'right' | 'top'
  /** 是否禁用整个表单 */
  disabled?: boolean
  /** 当校验失败时，滚动到第一个错误表单项 */
  scrollToError?: boolean
  /** 滚动到错误项的配置，传递给 scrollIntoView */
  scrollIntoViewOptions?: boolean | ScrollIntoViewOptions
}

/** Form 暴露的方法 */
export interface FormExpose {
  /** 验证所有字段 */
  validate: () => Promise<boolean>
  /** 验证指定字段 */
  validateField: (prop: string) => Promise<boolean>
  /** 重置所有字段 */
  resetFields: () => void
  /** 清除验证状态 */
  clearValidate: (props?: string | string[]) => void
  /** 滚动到指定字段 */
  scrollToField: (prop: string) => void
}

/** FormItem 组件 props */
export interface FormItemProps {
  /** 字段路径，支持嵌套如 'user.name' */
  prop?: string
  /** 标签文本 */
  label?: string
  /** 标签宽度，优先级高于 Form 的 labelWidth */
  labelWidth?: string | number
  /** 是否必填 */
  required?: boolean
  /** 验证规则，会与 Form 的 rules 合并 */
  rules?: RuleItem | RuleItem[]
  /** 验证触发时机 */
  trigger?: ValidateTrigger | ValidateTrigger[]
}

/** FormItem 提供给子组件的上下文 */
export interface FormItemContext {
  /** blur 事件处理 */
  handleContentBlur: () => void
  /** input 事件处理 */
  handleContentInput: () => void
  /** change 事件处理 */
  handleContentChange: () => void
  /** 验证状态 */
  validateState: ValidateState
  /** 验证错误信息 */
  validateMessage: string
  /** 是否禁用 */
  disabled: boolean
}

/** Form 提供给 FormItem 的上下文 */
export interface FormContext {
  model: Record<string, any>
  rules?: FormRules
  labelWidth?: string | number
  labelPosition?: 'left' | 'right' | 'top'
  disabled?: boolean
  addField: (field: FormItemInstance) => void
  removeField: (field: FormItemInstance) => void
}

/** FormItem 实例接口 */
export interface FormItemInstance {
  prop?: string
  validate: () => Promise<boolean>
  resetField: () => void
  clearValidate: () => void
  /** FormItem 的 DOM 元素 */
  $el?: HTMLElement
}
