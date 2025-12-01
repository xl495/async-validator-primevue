import type { InjectionKey } from 'vue'
import type { FormContext, FormItemContext } from './types'

/** Form 提供给 FormItem 的 context key */
export const formContextKey: InjectionKey<FormContext> = Symbol('formContext')

/** FormItem 提供给子组件的 context key */
export const formItemContextKey: InjectionKey<FormItemContext> = Symbol('formItemContext')
