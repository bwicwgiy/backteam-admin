import { useState, useMemo } from 'react'
import {
  Table, Button, Space, Tag, Modal, Form, Input, InputNumber, Select, TreeSelect, Popconfirm, message,
} from 'antd'
import type { ColumnsType } from 'antd/es/table'
import {
  PlusOutlined, EditOutlined, DeleteOutlined,
  DashboardOutlined, UserOutlined, TeamOutlined, MenuOutlined as MenuIcon,
  SettingOutlined, ApartmentOutlined, HistoryOutlined, FolderOutlined,
  NotificationOutlined, FileOutlined, SafetyOutlined,
} from '@ant-design/icons'
import PageContainer from '@/components/PageContainer'
import type { MenuItem } from '@/types'

const iconMap: Record<string, React.ReactNode> = {
  DashboardOutlined: <DashboardOutlined />,
  UserOutlined: <UserOutlined />,
  TeamOutlined: <TeamOutlined />,
  MenuOutlined: <MenuIcon />,
  SettingOutlined: <SettingOutlined />,
  ApartmentOutlined: <ApartmentOutlined />,
  HistoryOutlined: <HistoryOutlined />,
  FolderOutlined: <FolderOutlined />,
  NotificationOutlined: <NotificationOutlined />,
  FileOutlined: <FileOutlined />,
  SafetyOutlined: <SafetyOutlined />,
}

const iconOptions = Object.keys(iconMap).map(k => ({ label: k, value: k }))

const mockMenus: MenuItem[] = [
  { id: 1, name: '首页', path: '/dashboard', icon: 'DashboardOutlined', parentId: null, sort: 1, hidden: false, type: 'directory' },
  { id: 10, name: '工作台', path: '/dashboard', icon: 'DashboardOutlined', parentId: 1, sort: 1, hidden: false, type: 'menu', permission: 'dashboard:view' },
  { id: 2, name: '系统管理', path: '/system', icon: 'SettingOutlined', parentId: null, sort: 2, hidden: false, type: 'directory' },
  { id: 3, name: '用户管理', path: '/user', icon: 'UserOutlined', parentId: 2, sort: 1, hidden: false, type: 'menu', permission: 'user:view' },
  { id: 11, name: '查看用户', path: '', parentId: 3, sort: 1, hidden: false, type: 'button', permission: 'user:view' },
  { id: 12, name: '新增用户', path: '', parentId: 3, sort: 2, hidden: false, type: 'button', permission: 'user:add' },
  { id: 13, name: '编辑用户', path: '', parentId: 3, sort: 3, hidden: false, type: 'button', permission: 'user:edit' },
  { id: 14, name: '删除用户', path: '', parentId: 3, sort: 4, hidden: false, type: 'button', permission: 'user:delete' },
  { id: 4, name: '角色管理', path: '/role', icon: 'TeamOutlined', parentId: 2, sort: 2, hidden: false, type: 'menu', permission: 'role:view' },
  { id: 15, name: '查看角色', path: '', parentId: 4, sort: 1, hidden: false, type: 'button', permission: 'role:view' },
  { id: 16, name: '管理角色', path: '', parentId: 4, sort: 2, hidden: false, type: 'button', permission: 'role:manage' },
  { id: 5, name: '菜单管理', path: '/menu', icon: 'MenuOutlined', parentId: 2, sort: 3, hidden: false, type: 'menu', permission: 'menu:manage' },
  { id: 6, name: '部门管理', path: '/department', icon: 'ApartmentOutlined', parentId: 2, sort: 4, hidden: false, type: 'menu', permission: 'dept:view' },
  { id: 7, name: '内容管理', path: '/content', icon: 'FolderOutlined', parentId: null, sort: 3, hidden: false, type: 'directory' },
  { id: 8, name: '通知公告', path: '/announcement', icon: 'NotificationOutlined', parentId: 7, sort: 1, hidden: false, type: 'menu', permission: 'announcement:view' },
  { id: 9, name: '文件管理', path: '/file', icon: 'FileOutlined', parentId: 7, sort: 2, hidden: false, type: 'menu', permission: 'file:view' },
  { id: 17, name: '监控审计', path: '/monitor', icon: 'SafetyOutlined', parentId: null, sort: 4, hidden: false, type: 'directory' },
  { id: 18, name: '操作日志', path: '/operation-log', icon: 'HistoryOutlined', parentId: 17, sort: 1, hidden: false, type: 'menu', permission: 'log:view' },
]

function buildTree(list: MenuItem[]): MenuItem[] {
  const map = new Map<number, MenuItem>()
  const roots: MenuItem[] = []
  list.forEach(item => { map.set(item.id, { ...item, children: [] }) })
  list.forEach(item => {
    const node = map.get(item.id)!
    if (item.parentId && map.has(item.parentId)) {
      map.get(item.parentId)!.children!.push(node)
    } else {
      roots.push(node)
    }
  })
  return roots
}

const typeLabelMap: Record<string, string> = { directory: '目录', menu: '菜单', button: '按钮' }
const typeColorMap: Record<string, string> = { directory: 'blue', menu: 'green', button: 'default' }

export default function MenuPage() {
  const [data] = useState<MenuItem[]>(mockMenus)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingMenu, setEditingMenu] = useState<MenuItem | null>(null)
  const [form] = Form.useForm()
  const selectedType = Form.useWatch('type', form)

  const treeData = useMemo(() => buildTree(data), [data])

  const parentOptions = useMemo(() => {
    return data
      .filter(item => item.type !== 'button' && (!editingMenu || item.id !== editingMenu.id))
      .map(item => ({
        label: `${item.name} (${typeLabelMap[item.type || 'menu']})`,
        value: item.id,
      }))
  }, [data, editingMenu])

  const columns: ColumnsType<MenuItem> = [
    { title: '菜单名称', dataIndex: 'name', width: 180 },
    {
      title: '图标', dataIndex: 'icon', width: 140,
      render: (v) => v ? <Space>{iconMap[v] || <FileOutlined />}<span style={{ fontSize: 12, color: '#999' }}>{v}</span></Space> : '-',
    },
    { title: '路由路径', dataIndex: 'path', width: 150, render: (v) => v || '-' },
    {
      title: '类型', dataIndex: 'type', width: 80,
      render: (v) => <Tag color={typeColorMap[v] || 'default'}>{typeLabelMap[v] || v}</Tag>,
    },
    {
      title: '权限标识', dataIndex: 'permission', width: 150,
      render: (v) => v ? <Tag color='purple'>{v}</Tag> : '-',
    },
    { title: '排序', dataIndex: 'sort', width: 70 },
    {
      title: '状态', dataIndex: 'hidden', width: 70,
      render: (v) => <Tag color={v ? 'red' : 'green'}>{v ? '隐藏' : '显示'}</Tag>,
    },
    {
      title: '操作', key: 'action', width: 180, render: (_, r) => (
        <Space>
          <Button type='link' size='small' icon={<EditOutlined />}
            onClick={() => { setEditingMenu(r); form.setFieldsValue(r); setModalOpen(true) }}
          >编辑</Button>
          <Popconfirm title='确认删除?' onConfirm={() => message.success('已删除')}>
            <Button type='link' size='small' danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ]

  return (
    <PageContainer>
      <div style={{ marginBottom: 16 }}>
        <Button type='primary' icon={<PlusOutlined />}
          onClick={() => { setEditingMenu(null); form.resetFields(); form.setFieldsValue({ sort: 1, hidden: false, type: 'menu' }); setModalOpen(true) }}
        >新增菜单</Button>
      </div>

      <Table columns={columns} dataSource={treeData} rowKey='id' size='middle' defaultExpandAllRows />

      <Modal
        title={editingMenu ? '编辑菜单' : '新增菜单'}
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={() => { form.validateFields().then(() => { message.success('保存成功'); setModalOpen(false) }) }}
        width={520}
        destroyOnClose
      >
        <Form form={form} layout='vertical' style={{ marginTop: 16 }}>
          <Form.Item name='type' label='菜单类型' rules={[{ required: true }]}>
            <Select options={[
              { label: '目录', value: 'directory' },
              { label: '菜单', value: 'menu' },
              { label: '按钮', value: 'button' },
            ]} />
          </Form.Item>
          <Form.Item name='name' label='菜单名称' rules={[{ required: true }]}>
            <Input placeholder='请输入菜单名称' />
          </Form.Item>
          {selectedType !== 'button' && (
            <>
              <Form.Item name='path' label='路由路径' rules={[{ required: selectedType === 'menu' }]}>
                <Input placeholder='请输入路由路径' />
              </Form.Item>
              <Form.Item name='icon' label='图标'>
                <Select options={iconOptions} placeholder='请选择图标' allowClear />
              </Form.Item>
            </>
          )}
          {selectedType === 'button' && (
            <Form.Item name='permission' label='权限标识' rules={[{ required: true }]}>
              <Input placeholder='如 user:add' />
            </Form.Item>
          )}
          <Form.Item name='parentId' label='上级菜单'>
            <TreeSelect
              treeData={parentOptions.map(p => ({ ...p, key: p.value }))}
              placeholder='选择上级菜单（留空表示顶级）'
              allowClear
              treeDefaultExpandAll
            />
          </Form.Item>
          <Form.Item name='sort' label='排序'>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name='hidden' label='是否隐藏' valuePropName='checked'>
            <Select options={[{ label: '显示', value: false }, { label: '隐藏', value: true }]} />
          </Form.Item>
        </Form>
      </Modal>
    </PageContainer>
  )
}
