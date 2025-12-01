<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { Form, FormItem } from './components/form'
import type { FormRules } from './components/form'
import {
  PInputText,
  PInputNumber,
  PSelect
} from './components/primevue'
import Button from 'primevue/button'

// ==================== 表单引用 ====================
const formRef = ref()

// ==================== 表单数据 ====================
const formData = reactive({
  // 基础字段
  username: '',

  // 行内规则示例
  nickname: '',
  age: null as number | null,
  website: '',

  // 嵌套对象
  user: {
    profile: {
      name: '',
      age: null as number | null
    },
    contact: {
      email: '',
      phone: ''
    }
  },

  // 动态数组 - 联系人列表
  contacts: [
    { name: '', phone: '', type: '' }
  ] as Array<{ name: string; phone: string; type: string }>
})

// ==================== 验证规则 ====================
// 基础规则
const baseRules: FormRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 2, max: 20, message: '长度在 2-20 个字符', trigger: 'blur' }
  ],
  // 嵌套对象规则
  'user.profile.name': [
    { required: true, message: '请输入姓名', trigger: 'blur' }
  ],
  'user.profile.age': [
    { required: true, message: '请输入年龄', trigger: 'blur' },
    { min: 1, max: 120, message: '年龄需在 1-120 之间', trigger: 'blur' }
  ],
  'user.contact.email': [
    { required: true, message: '请输入邮箱', trigger: ['blur', 'change'] },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  'user.contact.phone': [
    { required: true, message: '请输入电话', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ]
}

// 动态生成联系人规则
const dynamicRules = computed<FormRules>(() => {
  const rules: FormRules = {}
  formData.contacts.forEach((_, index) => {
    rules[`contacts.${index}.name`] = [
      { required: true, message: '请输入联系人姓名', trigger: 'blur' }
    ]
    rules[`contacts.${index}.phone`] = [
      { required: true, message: '请输入联系人电话', trigger: 'blur' },
      { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
    ]
    rules[`contacts.${index}.type`] = [
      { required: true, message: '请选择联系人类型', trigger: 'change' }
    ]
  })
  return rules
})

// 合并所有规则
const rules = computed<FormRules>(() => ({
  ...baseRules,
  ...dynamicRules.value
}))

// ==================== 选项数据 ====================
const contactTypeOptions = [
  { label: '家人', value: 'family' },
  { label: '朋友', value: 'friend' },
  { label: '同事', value: 'colleague' },
  { label: '其他', value: 'other' }
]

// ==================== 动态添加/删除联系人 ====================
const addContact = () => {
  formData.contacts.push({ name: '', phone: '', type: '' })
}

const removeContact = (index: number) => {
  if (formData.contacts.length > 1) {
    formData.contacts.splice(index, 1)
  }
}

// ==================== 表单操作 ====================
const handleSubmit = async () => {
  const valid = await formRef.value.validate()
  if (valid) {
    console.log('表单验证通过，数据:', JSON.parse(JSON.stringify(formData)))
    alert('表单验证通过！查看控制台获取数据')
  } else {
    console.log('表单验证失败')
  }
}

const handleReset = () => {
  formRef.value.resetFields()
}

const handleClearValidate = () => {
  formRef.value.clearValidate()
}
</script>

<template>
  <div class="demo-container">
    <h1>PrimeVue + async-validator 表单示例</h1>

    <Form ref="formRef" :model="formData" :rules="rules" label-width="120px" scroll-to-error>

      <!-- ==================== 基础字段 ==================== -->
      <div class="section">
        <h2>基础字段</h2>
        <FormItem label="用户名" prop="username">
          <PInputText v-model="formData.username" placeholder="请输入用户名" />
        </FormItem>
      </div>

      <!-- ==================== 行内规则 (类似 Element Plus) ==================== -->
      <div class="section">
        <h2>行内规则 (FormItem 上直接传 rules)</h2>

        <FormItem
          label="昵称"
          prop="nickname"
          :rules="[
            { required: true, message: '请输入昵称' },
            { min: 2, max: 10, message: '昵称长度在 2-10 个字符' }
          ]"
        >
          <PInputText v-model="formData.nickname" placeholder="请输入昵称" />
        </FormItem>

        <FormItem
          label="年龄"
          prop="age"
          :rules="[
            { required: true, message: '请输入年龄' },
            { type: 'number', message: '年龄必须是数字', min: 6 , max: 20, trigger: 'blur' }
          ]"
        >
          <PInputNumber v-model="formData.age" placeholder="请输入年龄" />
        </FormItem>

        <FormItem
          label="网站"
          prop="website"
          :rules="[
            { type: 'url', message: '请输入有效的 URL 地址' }
          ]"
        >
          <PInputText v-model="formData.website" placeholder="https://example.com" />
        </FormItem>
      </div>

      <!-- ==================== 嵌套对象 ==================== -->
      <div class="section">
        <h2>嵌套对象 (user.profile.* / user.contact.*)</h2>

        <div class="nested-group">
          <h3>个人信息</h3>
          <FormItem label="姓名" prop="user.profile.name">
            <PInputText v-model="formData.user.profile.name" placeholder="请输入姓名" />
          </FormItem>
          <FormItem label="年龄" prop="user.profile.age">
            <PInputNumber v-model="formData.user.profile.age" placeholder="请输入年龄" />
          </FormItem>
        </div>

        <div class="nested-group">
          <h3>联系方式</h3>
          <FormItem label="邮箱" prop="user.contact.email">
            <PInputText v-model="formData.user.contact.email" placeholder="请输入邮箱" />
          </FormItem>
          <FormItem label="电话" prop="user.contact.phone">
            <PInputText v-model="formData.user.contact.phone" placeholder="请输入手机号" />
          </FormItem>
        </div>
      </div>

      <!-- ==================== 动态数组 ==================== -->
      <div class="section">
        <h2>动态添加/删除 (contacts[index].*)</h2>

        <div
          v-for="(contact, index) in formData.contacts"
          :key="index"
          class="dynamic-item"
        >
          <div class="dynamic-item-header">
            <span>联系人 {{ index + 1 }}</span>
            <Button
              v-if="formData.contacts.length > 1"
              icon="pi pi-trash"
              severity="danger"
              text
              size="small"
              @click="removeContact(index)"
            />
          </div>

          <div class="dynamic-item-content">
            <FormItem
              :label="`姓名`"
              :prop="`contacts.${index}.name`"
            >
              <PInputText v-model="contact.name" placeholder="请输入姓名" />
            </FormItem>

            <FormItem
              :label="`电话`"
              :prop="`contacts.${index}.phone`"
            >
              <PInputText v-model="contact.phone" placeholder="请输入电话" />
            </FormItem>

            <FormItem
              :label="`类型`"
              :prop="`contacts.${index}.type`"
            >
              <PSelect
                v-model="contact.type"
                :options="contactTypeOptions"
                option-label="label"
                option-value="value"
                placeholder="请选择类型"
              />
            </FormItem>
          </div>
        </div>

        <Button
          label="添加联系人"
          icon="pi pi-plus"
          severity="secondary"
          outlined
          @click="addContact"
        />
      </div>

      <!-- ==================== 操作按钮 ==================== -->
      <div class="section actions">
        <Button label="提交" icon="pi pi-check" @click="handleSubmit" />
        <Button label="重置" icon="pi pi-refresh" severity="secondary" @click="handleReset" />
        <Button label="清除验证" severity="info" text @click="handleClearValidate" />
      </div>
    </Form>

    <!-- ==================== 实时数据预览 ==================== -->
    <div class="data-preview">
      <h3>实时数据预览</h3>
      <pre>{{ JSON.stringify(formData, null, 2) }}</pre>
    </div>
  </div>
</template>

<style>
.demo-container {
  max-width: 700px;
  margin: 40px auto;
  padding: 24px;
}

h1 {
  margin-bottom: 32px;
  font-size: 24px;
  text-align: center;
}

h2 {
  font-size: 18px;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid #eee;
  color: #333;
}

h3 {
  font-size: 14px;
  margin-bottom: 12px;
  color: #666;
}

.section {
  margin-bottom: 32px;
  padding: 20px;
  background: #fafafa;
  border-radius: 8px;
}

.nested-group {
  margin-bottom: 20px;
  padding: 16px;
  background: #fff;
  border-radius: 6px;
  border: 1px solid #eee;
}

.dynamic-item {
  margin-bottom: 16px;
  padding: 16px;
  background: #fff;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.dynamic-item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  font-weight: 600;
  color: #333;
}

.dynamic-item-content {
  display: grid;
  gap: 8px;
}

.actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  background: transparent;
}

.data-preview {
  margin-top: 32px;
  padding: 16px;
  background: #1e1e1e;
  border-radius: 8px;
}

.data-preview h3 {
  color: #fff;
  margin-bottom: 12px;
}

.data-preview pre {
  color: #9cdcfe;
  font-size: 12px;
  line-height: 1.5;
  overflow-x: auto;
  margin: 0;
}

/* PrimeVue 组件宽度 */
.p-form-item__content .p-inputtext,
.p-form-item__content .p-password,
.p-form-item__content .p-select,
.p-form-item__content .p-multiselect,
.p-form-item__content .p-datepicker,
.p-form-item__content .p-textarea,
.p-form-item__content .p-inputnumber {
  width: 100%;
}
</style>
