import { useState } from 'react'
import {
  Table, Button, Space, Tag, Modal, Form, Input, Switch, Tree, Popconfirm, Drawer, Descriptions, message,
} from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons'
import PageContainer from '@/components/PageContainer'
import type { RoleItem } from '@/types'

const mockRoles: RoleItem[] = [
  { id: 1, name: '超级管理员', code: 'super_admin', description: '拥有系统全部功能和数据权限', menuIds: [1, 10, 2, 3, 11, 12, 13, 14, 4, 15, 16, 5, 6, 7, 8, 9, 17, 18], status: 1, userCount: 1, createdAt: '2023-06-15' },
  { id: 2, name: '系统管理员', code: 'system_admin', description: '负责系统配置与日常维护', menuIds: [1, 10, 2, 3, 11, 12, 13, 4, 15, 5, 6, 7, 8, 9, 17, 18], status: 1, userCount: 3, createdAt: '2023-06-15' },
  { id: 3, name: '部门主管', code: 'dept_manager', description: '管理部门成员和数据查看权限', menuIds: [1, 10, 2, 3, 11, 4, 15, 7, 8, 17, 18], status: 1, userCount: 4, createdAt: '2023-08-20' },
  { id: 4, name: '内容编辑', code: 'content_editor', description: '负责内容创建、编辑和发布', menuIds: [1, 10, 7, 8, 9], status: 1, userCount: 6, createdAt: '2023-09-01' },
  { id: 5, name: '财务专员', code: 'finance', description: '财务相关模块操作权限', menuIds: [1, 10, 17, 18], status: 1, userCount: 3, createdAt: '2023-10-12' },
  { id: 6, name: '审计员', code: 'auditor', description: '日志查看与安全审计权限', menuIds: [1, 10, 17, 18], status: 1, userCount: 3, createdAt: '2024-01-18' },
  { id: 7, name: '普通用户', code: 'user', description: '基本的系统查看权限', menuIds: [1, 10], status: 1, userCount: 35, createdAt: '2023-06-15' },
]

const menuTree = [
  {
    key: '1', title: '首页 (目录)', children: [
      { key: '10', title: '工作台' },
    ]
  },
  {
    key: '2', title: '系统管理 (目录)', children: [
      {
        key: '3', title: '用户管理', children: [
          { key: '11', title: '查看用户' },
          { key: '12', title: '新增用户' },
          { key: '13', title: '编辑用户' },
          { key: '14', title: '删除用户' },
        ]
      },
      {
        key: '4', title: '角色管理', children: [
          { key: '15', title: '查看角色' },
          { key: '16', title: '管理角色' },
        ]
      },
      { key: '5', title: '菜单管理' },
      { key: '6', title: '部门管理' },
    ]
  },
  {
    key: '7', title: '内容管理 (目录)', children: [
      { key: '8', title: '通知公告' },
      { key: '9', title: '文件管理' },
    ]
  },
  {
    key: '17', title: '监控审计 (目录)', children: [
      { key: '18', title: '操作日志' },
    ]
  },
]

export default function RolePage() {
  const [data] = useState<RoleItem[]>(mockRoles)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingRole, setEditingRole] = useState<RoleItem | null>(null)
  const [checkedKeys, setCheckedKeys] = useState<React.Key[]>([])
  const [detailDrawer, setDetailDrawer] = useState(false)
  const [viewingRole, setViewingRole] = useState<RoleItem | null>(null)
  const [form] = Form.useForm()

  const columns: ColumnsType<RoleItem> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '角色名称', dataIndex: 'name', width: 120 },
    { title: '角色编码', dataIndex: 'code', width: 130 },
    { title: '描述', dataIndex: 'description', ellipsis: true },
    {
      title: '关联用户', dataIndex: 'userCount', width: 90,
      render: (v) => <Tag>{v} 人</Tag>,
    },
    {
      title: '状态', dataIndex: 'status', width: 80,
      render: (v) => <Tag color={v ? 'green' : 'red'}>{v ? '启用' : '禁用'}</Tag>,
    },
    { title: '创建时间', dataIndex: 'createdAt', width: 110 },
    {
      title: '操作', key: 'action', width: 220, render: (_, r) => (
        <Space>
          <Button type='link' size='small' icon={<EyeOutlined />}
            onClick={() => { setViewingRole(r); setDetailDrawer(true) }}
          >查看</Button>
          <Button type='link' size='small' icon={<EditOutlined />}
            onClick={() => {
              setEditingRole(r)
              form.setFieldsValue({ ...r, status: r.status === 1 })
              setCheckedKeys(r.menuIds.map(String))
              setModalOpen(true)
            }}
          >编辑</Button>
          <Popconfirm title='确认删除该角色?' onConfirm={() => message.success('已删除')}>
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
          onClick={() => { setEditingRole(null); form.resetFields(); form.setFieldsValue({ status: true }); setCheckedKeys([]); setModalOpen(true) }}
        >新增角色</Button>
      </div>

      <Table columns={columns} dataSource={data} rowKey='id' size='middle' />

      {/* Create/Edit Modal */}
      <Modal
        title={editingRole ? '编辑角色' : '新增角色'}
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={() => { form.validateFields().then(() => { message.success('保存成功'); setModalOpen(false) }) }}
        width={560}
        destroyOnClose
      >
        <Form form={form} layout='vertical' style={{ marginTop: 16 }}>
          <Form.Item name='name' label='角色名称' rules={[{ required: true, message: '请输入角色名称' }]}>
            <Input placeholder='请输入角色名称' />
          </Form.Item>
          <Form.Item name='code' label='角色编码' rules={[{ required: true, message: '请输入角色编码' }]}>
            <Input placeholder='请输入角色编码' />
          </Form.Item>
          <Form.Item name='description' label='角色描述'>
            <Input.TextArea placeholder='请输入角色描述' rows={2} />
          </Form.Item>
          <Form.Item name='status' label='状态' valuePropName='checked'>
            <Switch checkedChildren='启用' unCheckedChildren='禁用' />
          </Form.Item>
          <Form.Item label='菜单权限'>
            <Tree
              checkable
              defaultExpandAll
              treeData={menuTree}
              checkedKeys={checkedKeys}
              onCheck={(keys) => setCheckedKeys(keys as React.Key[])}
            />
          </Form.Item>
        </Form>
      </Modal>

      {/* Detail Drawer */}
      <Drawer
        title='角色详情'
        open={detailDrawer}
        onClose={() => setDetailDrawer(false)}
        width={480}
      >
        {viewingRole && (
          <>
            <Descriptions bordered column={1} size='small'>
              <Descriptions.Item label='角色ID'>{viewingRole.id}</Descriptions.Item>
              <Descriptions.Item label='角色名称'>{viewingRole.name}</Descriptions.Item>
              <Descriptions.Item label='角色编码'>{viewingRole.code}</Descriptions.Item>
              <Descriptions.Item label='描述'>{viewingRole.description}</Descriptions.Item>
              <Descriptions.Item label='状态'>
                <Tag color={viewingRole.status ? 'green' : 'red'}>{viewingRole.status ? '启用' : '禁用'}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label='关联用户'>{viewingRole.userCount} 人</Descriptions.Item>
              <Descriptions.Item label='创建时间'>{viewingRole.createdAt}</Descriptions.Item>
            </Descriptions>
            <div style={{ marginTop: 24 }}>
              <h4 style={{ marginBottom: 12 }}>权限分配</h4>
              <Tree
                treeData={menuTree}
                checkedKeys={viewingRole.menuIds.map(String)}
                defaultExpandAll
                disabled
              />
            </div>
          </>
        )}
      </Drawer>
    </PageContainer>
  )
}
