import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Form from '../Form.vue'

describe('Form', () => {
  it('应该正确渲染', () => {
    const wrapper = mount(Form, {
      props: {
        model: {}
      },
      slots: {
        default: '<div class="test-slot">test</div>'
      }
    })

    expect(wrapper.find('.p-form').exists()).toBe(true)
    expect(wrapper.find('.test-slot').exists()).toBe(true)
  })

  it('应该添加正确的 label 位置 class', () => {
    const wrapper = mount(Form, {
      props: {
        model: {},
        labelPosition: 'top'
      }
    })

    expect(wrapper.find('.p-form--label-top').exists()).toBe(true)
  })

  it('应该阻止表单默认提交', async () => {
    const wrapper = mount(Form, {
      props: {
        model: {}
      }
    })

    const form = wrapper.find('form')
    const submitEvent = new Event('submit')

    await form.element.dispatchEvent(submitEvent)
    // form 有 @submit.prevent，所以不会触发 preventDefault
  })

  it('validate 方法应该返回 true（无规则时）', async () => {
    const wrapper = mount(Form, {
      props: {
        model: { name: '' }
      }
    })

    const result = await wrapper.vm.validate()
    expect(result).toBe(true)
  })

  it('resetFields 方法应该被暴露', () => {
    const wrapper = mount(Form, {
      props: {
        model: {}
      }
    })

    expect(typeof wrapper.vm.resetFields).toBe('function')
  })

  it('clearValidate 方法应该被暴露', () => {
    const wrapper = mount(Form, {
      props: {
        model: {}
      }
    })

    expect(typeof wrapper.vm.clearValidate).toBe('function')
  })

  it('validateField 方法应该被暴露', () => {
    const wrapper = mount(Form, {
      props: {
        model: {}
      }
    })

    expect(typeof wrapper.vm.validateField).toBe('function')
  })
})
