import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Form, Input, Button, Checkbox, Modal, Row, message } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { useUserStore } from '@/stores/useUserStore'

export default function Login() {
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { setAuth } = useUserStore()
  const [form] = Form.useForm()

  useEffect(() => {
    const remembered = localStorage.getItem('remembered_username')
    if (remembered) {
      form.setFieldsValue({ username: remembered, remember: true })
    }
  }, [form])

  const onFinish = async (values: { username: string; password: string; remember: boolean }) => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    try {
      if (!values.username.trim() || !values.password.trim()) {
        message.error('用户名或密码不能为空')
        setLoading(false)
        return
      }
      if (values.remember) {
        localStorage.setItem('remembered_username', values.username)
      } else {
        localStorage.removeItem('remembered_username')
      }
      const mockToken = 'mock_token_' + Date.now()
      const mockUser = {
        id: 1,
        username: values.username,
        nickname: '管理员',
        role: 'admin',
        status: 1 as const,
        createdAt: new Date().toISOString(),
      }
      setAuth(mockToken, mockUser)
      message.success('登录成功，欢迎回来')
      navigate('/dashboard', { replace: true })
    } catch {
      message.error('登录失败')
    } finally {
      setLoading(false)
    }
  }

  const showForgotModal = () => {
    Modal.info({
      title: '重置密码',
      content: '请输入您的注册邮箱，系统将发送密码重置链接到您的邮箱。\n\n（演示环境，请联系管理员重置密码）',
      okText: '知道了',
    })
  }

  return (
    <>
      <Form form={form} name='login' onFinish={onFinish} size='large' initialValues={{ remember: false }}>
        <Form.Item name='username' rules={[{ required: true, message: '请输入用户名' }]}>
          <Input prefix={<UserOutlined />} placeholder='请输入用户名' />
        </Form.Item>
        <Form.Item name='password' rules={[{ required: true, message: '请输入密码' }]}>
          <Input.Password prefix={<LockOutlined />} placeholder='请输入密码' />
        </Form.Item>
        <Form.Item>
          <Row justify='space-between' align='middle' style={{ width: '100%' }}>
            <Form.Item name='remember' valuePropName='checked' noStyle>
              <Checkbox>记住账号</Checkbox>
            </Form.Item>
            <Button type='link' size='small' onClick={showForgotModal}>
              忘记密码?
            </Button>
          </Row>
        </Form.Item>
        <Form.Item>
          <Button type='primary' htmlType='submit' loading={loading} block>
            登 录
          </Button>
        </Form.Item>
      </Form>
      <div style={{ textAlign: 'center', color: '#bbb', fontSize: 12, marginTop: 16 }}>
        v1.0.0
      </div>
    </>
  )
}
