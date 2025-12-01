import { describe, it, expect } from 'vitest'
import { getValueByPath, setValueByPath, cloneDeep } from '../utils'

describe('utils', () => {
  describe('getValueByPath', () => {
    it('应该获取一级属性值', () => {
      const obj = { name: 'test' }
      expect(getValueByPath(obj, 'name')).toBe('test')
    })

    it('应该获取嵌套属性值', () => {
      const obj = { user: { profile: { name: 'test' } } }
      expect(getValueByPath(obj, 'user.profile.name')).toBe('test')
    })

    it('应该获取数组元素值', () => {
      const obj = { items: [{ id: 1 }, { id: 2 }] }
      expect(getValueByPath(obj, 'items[0].id')).toBe(1)
      expect(getValueByPath(obj, 'items[1].id')).toBe(2)
    })

    it('应该获取数组元素值（点号语法）', () => {
      const obj = { items: [{ id: 1 }, { id: 2 }] }
      expect(getValueByPath(obj, 'items.0.id')).toBe(1)
      expect(getValueByPath(obj, 'items.1.id')).toBe(2)
    })

    it('路径不存在时返回 undefined', () => {
      const obj = { name: 'test' }
      expect(getValueByPath(obj, 'age')).toBeUndefined()
      expect(getValueByPath(obj, 'user.name')).toBeUndefined()
    })

    it('空路径返回 undefined', () => {
      const obj = { name: 'test' }
      expect(getValueByPath(obj, '')).toBeUndefined()
    })
  })

  describe('setValueByPath', () => {
    it('应该设置一级属性值', () => {
      const obj: Record<string, any> = {}
      setValueByPath(obj, 'name', 'test')
      expect(obj.name).toBe('test')
    })

    it('应该设置嵌套属性值（自动创建中间对象）', () => {
      const obj: Record<string, any> = {}
      setValueByPath(obj, 'user.profile.name', 'test')
      expect(obj.user.profile.name).toBe('test')
    })

    it('应该设置数组元素值（自动创建数组）', () => {
      const obj: Record<string, any> = {}
      setValueByPath(obj, 'items[0].id', 1)
      expect(obj.items[0].id).toBe(1)
    })

    it('应该覆盖已存在的值', () => {
      const obj = { name: 'old' }
      setValueByPath(obj, 'name', 'new')
      expect(obj.name).toBe('new')
    })

    it('空路径不做任何操作', () => {
      const obj = { name: 'test' }
      setValueByPath(obj, '', 'value')
      expect(obj).toEqual({ name: 'test' })
    })
  })

  describe('cloneDeep', () => {
    it('应该深拷贝对象', () => {
      const obj = { user: { name: 'test' } }
      const cloned = cloneDeep(obj)
      expect(cloned).toEqual(obj)
      expect(cloned).not.toBe(obj)
      expect(cloned.user).not.toBe(obj.user)
    })

    it('应该深拷贝数组', () => {
      const arr = [{ id: 1 }, { id: 2 }]
      const cloned = cloneDeep(arr)
      expect(cloned).toEqual(arr)
      expect(cloned).not.toBe(arr)
      expect(cloned[0]).not.toBe(arr[0])
    })

    it('应该处理 null 和 undefined', () => {
      expect(cloneDeep(null)).toBeNull()
      expect(cloneDeep(undefined)).toBeUndefined()
    })

    it('应该处理基本类型', () => {
      expect(cloneDeep('test')).toBe('test')
      expect(cloneDeep(123)).toBe(123)
      expect(cloneDeep(true)).toBe(true)
    })
  })
})
