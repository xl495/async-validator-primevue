import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick, reactive } from 'vue'
import FormItem from '../FormItem.vue'
import Form from '../Form.vue'
import type { FormRules } from '../types'

// 辅助函数：创建带 Form 包装的 FormItem
const mountFormItem = (options: {
  model: Record<string, any>
  rules?: FormRules
  prop?: string
  label?: string
  required?: boolean
  slotContent?: string
}) => {
  const { model, rules, prop, label, required, slotContent = '<input />' } = options

  return mount(Form, {
    props: {
      model,
      rules
    },
    slots: {
      default: `
        <FormItem
          ${prop ? `prop="${prop}"` : ''}
          ${label ? `label="${label}"` : ''}
          ${required ? 'required' : ''}
        >
          ${slotContent}
        </FormItem>
      `
    },
    global: {
      components: { FormItem }
    }
  })
}

describe('FormItem', () => {
  it('应该正确渲染', () => {
    const wrapper = mountFormItem({
      model: { name: '' },
      prop: 'name',
      label: '姓名'
    })

    expect(wrapper.find('.p-form-item').exists()).toBe(true)
    expect(wrapper.find('.p-form-item__label').text()).toBe('姓名')
  })

  it('应该显示必填标记', () => {
    const wrapper = mountFormItem({
      model: { name: '' },
      prop: 'name',
      label: '姓名',
      required: true
    })

    expect(wrapper.find('.p-form-item__required').exists()).toBe(true)
    expect(wrapper.find('.is-required').exists()).toBe(true)
  })

  it('应该根据规则显示必填标记', () => {
    const wrapper = mountFormItem({
      model: { name: '' },
      rules: {
        name: [{ required: true, message: '请输入姓名' }]
      },
      prop: 'name',
      label: '姓名'
    })

    expect(wrapper.find('.p-form-item__required').exists()).toBe(true)
  })

  it('无 label 时不渲染 label 元素', () => {
    const wrapper = mountFormItem({
      model: { name: '' },
      prop: 'name'
    })

    expect(wrapper.find('.p-form-item__label').exists()).toBe(false)
  })

  it('应该渲染 slot 内容', () => {
    const wrapper = mountFormItem({
      model: { name: '' },
      prop: 'name',
      slotContent: '<input class="test-input" />'
    })

    expect(wrapper.find('.test-input').exists()).toBe(true)
  })
})

describe('FormItem 验证', () => {
  it('验证失败时显示错误信息', async () => {
    const model = reactive({ name: '' })
    const rules: FormRules = {
      name: [{ required: true, message: '请输入姓名', trigger: 'blur' }]
    }

    const wrapper = mount(Form, {
      props: { model, rules },
      slots: {
        default: `<FormItem prop="name" label="姓名"><input /></FormItem>`
      },
      global: {
        components: { FormItem }
      }
    })

    // 触发验证
    const valid = await wrapper.vm.validate()

    await nextTick()

    expect(valid).toBe(false)
    expect(wrapper.find('.p-form-item__error').exists()).toBe(true)
    expect(wrapper.find('.p-form-item__error').text()).toBe('请输入姓名')
    expect(wrapper.find('.is-error').exists()).toBe(true)
  })

  it('验证成功时不显示错误信息', async () => {
    const model = reactive({ name: 'test' })
    const rules: FormRules = {
      name: [{ required: true, message: '请输入姓名', trigger: 'blur' }]
    }

    const wrapper = mount(Form, {
      props: { model, rules },
      slots: {
        default: `<FormItem prop="name" label="姓名"><input /></FormItem>`
      },
      global: {
        components: { FormItem }
      }
    })

    const valid = await wrapper.vm.validate()

    await nextTick()

    expect(valid).toBe(true)
    expect(wrapper.find('.p-form-item__error').exists()).toBe(false)
  })

  it('clearValidate 应该清除验证状态', async () => {
    const model = reactive({ name: '' })
    const rules: FormRules = {
      name: [{ required: true, message: '请输入姓名', trigger: 'blur' }]
    }

    const wrapper = mount(Form, {
      props: { model, rules },
      slots: {
        default: `<FormItem prop="name" label="姓名"><input /></FormItem>`
      },
      global: {
        components: { FormItem }
      }
    })

    // 先触发验证失败
    await wrapper.vm.validate()
    await nextTick()
    expect(wrapper.find('.is-error').exists()).toBe(true)

    // 清除验证
    wrapper.vm.clearValidate()
    await nextTick()
    expect(wrapper.find('.is-error').exists()).toBe(false)
    expect(wrapper.find('.p-form-item__error').exists()).toBe(false)
  })

  it('resetFields 应该重置字段值和验证状态', async () => {
    const model = reactive({ name: 'initial' })
    const rules: FormRules = {
      name: [{ required: true, message: '请输入姓名', trigger: 'blur' }]
    }

    const wrapper = mount(Form, {
      props: { model, rules },
      slots: {
        default: `<FormItem prop="name" label="姓名"><input /></FormItem>`
      },
      global: {
        components: { FormItem }
      }
    })

    // 修改值
    model.name = ''

    // 触发验证失败
    await wrapper.vm.validate()
    await nextTick()
    expect(wrapper.find('.is-error').exists()).toBe(true)

    // 重置
    wrapper.vm.resetFields()
    await nextTick()

    expect(model.name).toBe('initial')
    expect(wrapper.find('.is-error').exists()).toBe(false)
  })
})

describe('FormItem 嵌套路径', () => {
  it('应该支持嵌套路径验证', async () => {
    const model = reactive({
      user: {
        profile: {
          name: ''
        }
      }
    })
    const rules: FormRules = {
      'user.profile.name': [{ required: true, message: '请输入姓名', trigger: 'blur' }]
    }

    const wrapper = mount(Form, {
      props: { model, rules },
      slots: {
        default: `<FormItem prop="user.profile.name" label="姓名"><input /></FormItem>`
      },
      global: {
        components: { FormItem }
      }
    })

    const valid = await wrapper.vm.validate()
    await nextTick()

    expect(valid).toBe(false)
    expect(wrapper.find('.p-form-item__error').text()).toBe('请输入姓名')
  })

  it('嵌套路径有值时验证通过', async () => {
    const model = reactive({
      user: {
        profile: {
          name: 'test'
        }
      }
    })
    const rules: FormRules = {
      'user.profile.name': [{ required: true, message: '请输入姓名', trigger: 'blur' }]
    }

    const wrapper = mount(Form, {
      props: { model, rules },
      slots: {
        default: `<FormItem prop="user.profile.name" label="姓名"><input /></FormItem>`
      },
      global: {
        components: { FormItem }
      }
    })

    const valid = await wrapper.vm.validate()
    expect(valid).toBe(true)
  })
})

describe('FormItem 类型推断', () => {
  it('应该为 number 类型自动推断 type', async () => {
    const model = reactive({ age: 25 })
    const rules: FormRules = {
      age: [{ required: true, message: '请输入年龄', trigger: 'blur' }]
    }

    const wrapper = mount(Form, {
      props: { model, rules },
      slots: {
        default: `<FormItem prop="age" label="年龄"><input /></FormItem>`
      },
      global: {
        components: { FormItem }
      }
    })

    // 数字类型应该通过 required 验证
    const valid = await wrapper.vm.validate()
    expect(valid).toBe(true)
  })

  it('应该为 array 类型自动推断 type', async () => {
    const model = reactive({ hobbies: ['reading'] })
    const rules: FormRules = {
      hobbies: [{ required: true, message: '请选择爱好', trigger: 'blur' }]
    }

    const wrapper = mount(Form, {
      props: { model, rules },
      slots: {
        default: `<FormItem prop="hobbies" label="爱好"><input /></FormItem>`
      },
      global: {
        components: { FormItem }
      }
    })

    const valid = await wrapper.vm.validate()
    expect(valid).toBe(true)
  })
})
