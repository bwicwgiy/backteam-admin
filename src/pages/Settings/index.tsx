import { useEffect } from 'react'
import { Card, Form, Input, Button, Switch, Select, InputNumber, Tabs, message } from 'antd'
import PageContainer from '@/components/PageContainer'
import { useAppStore } from '@/stores/useAppStore'

const SETTINGS_KEY = 'app_settings'

function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch { return {} }
}

function saveSettings(values: Record<string, unknown>) {
  const existing = loadSettings()
  localStorage.setItem(SETTINGS_KEY, JSON.stringify({ ...existing, ...values }))
}

export default function Settings() {
  const { theme, setTheme } = useAppStore()
  const [form] = Form.useForm()

  useEffect(() => {
    const saved = loadSettings()
    form.setFieldsValue({
      siteName: 'BackTeam Admin',
      logoUrl: saved.logoUrl || '',
      footerText: saved.footerText || 'BackTeam Admin ©2024 Powered by React + Ant Design',
      theme: theme,
      defaultPageSize: saved.defaultPageSize || 10,
      passwordMinLength: saved.passwordMinLength || 8,
      passwordComplexity: saved.passwordComplexity || '数字+字母',
      maxLoginAttempts: saved.maxLoginAttempts || 5,
      sessionTimeout: saved.sessionTimeout || 30,
      passwordExpireDays: saved.passwordExpireDays || 90,
      enableNotification: saved.enableNotification !== false,
      enableAlert: saved.enableAlert !== false,
      enableLoginRemind: saved.enableLoginRemind || false,
      smtpServer: saved.smtpServer || '',
      alertEmail: saved.alertEmail || '',
      operationLogDays: saved.operationLogDays || 90,
      loginLogDays: saved.loginLogDays || 30,
      logLevel: saved.logLevel || '全部',
      sensitiveMask: saved.sensitiveMask !== false,
    })
  }, [form, theme])

  const handleSave = () => {
    form.validateFields().then((values) => {
      if (values.theme !== theme) setTheme(values.theme)
      saveSettings(values)
      message.success('系统设置已保存')
    })
  }

  const tabItems = [
    {
      key: 'basic', label: '基本设置',
      children: (
        <>
          <Form.Item name='siteName' label='站点名称'>
            <Input />
          </Form.Item>
          <Form.Item name='logoUrl' label='站点Logo URL'>
            <Input placeholder='https://example.com/logo.png' />
          </Form.Item>
          <Form.Item name='footerText' label='页脚文本'>
            <Input />
          </Form.Item>
          <Form.Item name='theme' label='主题模式'>
            <Select options={[
              { label: '亮色模式', value: 'light' },
              { label: '暗黑模式', value: 'dark' },
            ]} />
          </Form.Item>
          <Form.Item name='defaultPageSize' label='默认每页条数'>
            <Select options={[10, 20, 50, 100].map(v => ({ label: `${v} 条`, value: v }))} />
          </Form.Item>
        </>
      ),
    },
    {
      key: 'security', label: '安全策略',
      children: (
        <>
          <Form.Item name='passwordMinLength' label='密码最小长度'>
            <InputNumber min={6} max={32} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name='passwordComplexity' label='密码复杂度'>
            <Select options={[
              { label: '不限', value: '不限' },
              { label: '数字+字母', value: '数字+字母' },
              { label: '数字+字母+特殊字符', value: '数字+字母+特殊字符' },
            ]} />
          </Form.Item>
          <Form.Item name='maxLoginAttempts' label='登录失败锁定次数'>
            <InputNumber min={3} max={10} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name='sessionTimeout' label='会话超时（分钟）'>
            <InputNumber min={5} max={480} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name='passwordExpireDays' label='密码修改周期（天）' help='0 表示永不过期'>
            <InputNumber min={0} max={365} style={{ width: '100%' }} />
          </Form.Item>
        </>
      ),
    },
    {
      key: 'notification', label: '通知配置',
      children: (
        <>
          <Form.Item name='enableNotification' label='系统公告推送' valuePropName='checked'>
            <Switch />
          </Form.Item>
          <Form.Item name='enableAlert' label='操作异常告警' valuePropName='checked'>
            <Switch />
          </Form.Item>
          <Form.Item name='enableLoginRemind' label='登录提醒邮件' valuePropName='checked'>
            <Switch />
          </Form.Item>
          <Form.Item name='smtpServer' label='邮件服务器地址'>
            <Input placeholder='smtp.backteam.cn' />
          </Form.Item>
          <Form.Item name='alertEmail' label='告警接收邮箱'>
            <Input placeholder='admin@backteam.cn' />
          </Form.Item>
        </>
      ),
    },
    {
      key: 'log', label: '日志配置',
      children: (
        <>
          <Form.Item name='operationLogDays' label='操作日志保留天数'>
            <InputNumber min={7} max={365} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name='loginLogDays' label='登录日志保留天数'>
            <InputNumber min={7} max={365} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name='logLevel' label='日志记录级别'>
            <Select options={[
              { label: '全部', value: '全部' },
              { label: '仅异常', value: '仅异常' },
              { label: '仅关键操作', value: '仅关键操作' },
            ]} />
          </Form.Item>
          <Form.Item name='sensitiveMask' label='敏感信息脱敏' valuePropName='checked'>
            <Switch />
          </Form.Item>
        </>
      ),
    },
  ]

  return (
    <PageContainer>
      <Card>
        <Form form={form} layout='vertical' style={{ maxWidth: 600 }}>
          <Tabs items={tabItems} />
          <Form.Item>
            <Button type='primary' onClick={handleSave}>保存设置</Button>
          </Form.Item>
        </Form>
      </Card>
    </PageContainer>
  )
}
