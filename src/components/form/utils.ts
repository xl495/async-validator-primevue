/**
 * 获取嵌套对象的值
 * 支持 'user.name' 或 'items[0].id' 格式
 */
export function getValueByPath(obj: Record<string, any>, path: string): any {
  if (!path) return undefined
  const keys = path.replace(/\[(\d+)\]/g, '.$1').split('.')
  let result = obj
  for (const key of keys) {
    if (result == null) return undefined
    result = result[key]
  }
  return result
}

/**
 * 设置嵌套对象的值
 * 支持 'user.name' 或 'items[0].id' 格式
 */
export function setValueByPath(obj: Record<string, any>, path: string, value: any): void {
  if (!path) return
  const keys = path.replace(/\[(\d+)\]/g, '.$1').split('.')
  let current = obj
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i] || ''
    if (current[key] == null) {
      current[key] = isNaN(Number(keys[i + 1])) ? {} : []
    }
    current = current[key]
  }
  current[keys[keys?.length - 1] || ''] = value
}

/**
 * 深拷贝（用于保存初始值）
 */
export function cloneDeep<T>(value: T): T {
  if (value === null || value === undefined) return value
  return JSON.parse(JSON.stringify(value))
}
