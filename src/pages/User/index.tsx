import { useState, useMemo } from 'react'
import {
  Table, Button, Space, Input, InputNumber, Tag, Modal, Form, Select, Switch, Popconfirm, Drawer, Descriptions,
  Avatar, Row, Col, message, Typography,
} from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { PlusOutlined, SearchOutlined, EditOutlined, DeleteOutlined, EyeOutlined, ReloadOutlined, CheckCircleOutlined, StopOutlined } from '@ant-design/icons'
import PageContainer from '@/components/PageContainer'
import type { UserInfo } from '@/types'

const { Text } = Typography

const surnames = ['张', '李', '王', '刘', '陈', '杨', '赵', '黄', '周', '吴', '徐', '孙', '马', '朱', '胡', '郭', '何', '高', '林', '罗']
const givenNames = ['伟', '芳', '娜', '秀英', '敏', '静', '丽', '强', '磊', '军', '洋', '勇', '艳', '杰', '涛', '明', '超', '霞', '平', '刚', '文', '华', '飞', '宇', '航', '博', '慧', '玲', '雪', '峰']
const departments = ['技术部', '产品部', '市场部', '人力资源部', '财务部', '运营部', '客户服务部']
const roles = ['超级管理员', '系统管理员', '部门主管', '内容编辑', '财务专员', '审计员', '普通用户']

function pick<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)] }

const mockUsers: UserInfo[] = Array.from({ length: 55 }, (_, i) => {
  const surname = pick(surnames)
  const given = pick(givenNames)
  const nickname = surname + given
  const dept = pick(departments)
  return {
    id: i + 1,
    username: `bt_${nickname.toLowerCase()}`,
    nickname,
    gender: Math.random() > 0.45 ? '男' : '女',
    email: `${nickname.toLowerCase()}@backteam.cn`,
    phone: `1${pick(['3', '5', '8'])}${String(Math.floor(Math.random() * 900000000) + 100000000).substring(1)}`,
    department: dept,
    employeeNo: `BT2024${String(i + 1).padStart(4, '0')}`,
    role: i === 0 ? '超级管理员' : pick(roles.slice(1)),
    status: (Math.random() > 0.08 ? 1 : 0) as 0 | 1,
    createdAt: `2023-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
    lastLoginTime: Math.random() > 0.2 ? `2024-05-${String(Math.floor(Math.random() * 13) + 1).padStart(2, '0')} ${String(Math.floor(Math.random() * 24)).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}:00` : '',
  }
})

const avatarColors = ['#1677ff', '#52c41a', '#faad14', '#eb2f96', '#722ed1', '#ff4d4f', '#13c2c2', '#fa8c16']

export default function UserPage() {
  const [data] = useState<UserInfo[]>(mockUsers)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<UserInfo | null>(null)
  const [detailDrawer, setDetailDrawer] = useState(false)
  const [viewingUser, setViewingUser] = useState<UserInfo | null>(null)
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])
  const [searchText, setSearchText] = useState('')
  const [deptFilter, setDeptFilter] = useState<string | undefined>(undefined)
  const [roleFilter, setRoleFilter] = useState<string | undefined>(undefined)
  const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [form] = Form.useForm()

  const filteredData = useMemo(() => {
    let result = [...data]
    if (searchText.trim()) {
      const kw = searchText.trim().toLowerCase()
      result = result.filter(u => u.nickname.toLowerCase().includes(kw) || u.username.toLowerCase().includes(kw) || u.email?.toLowerCase().includes(kw))
    }
    if (deptFilter) result = result.filter(u => u.department === deptFilter)
    if (roleFilter) result = result.filter(u => u.role === roleFilter)
    if (statusFilter === 'enabled') result = result.filter(u => u.status === 1)
    if (statusFilter === 'disabled') result = result.filter(u => u.status === 0)
    return result
  }, [data, searchText, deptFilter, roleFilter, statusFilter])

  const paginatedData = useMemo(() => {
    const start = (page - 1) * pageSize
    return filteredData.slice(start, start + pageSize)
  }, [filteredData, page, pageSize])

  const handleReset = () => {
    setSearchText('')
    setDeptFilter(undefined)
    setRoleFilter(undefined)
    setStatusFilter(undefined)
    setPage(1)
  }

  const columns: ColumnsType<UserInfo> = [
    {
      title: '头像', dataIndex: 'nickname', width: 60,
      render: (n, _, idx) => <Avatar style={{ backgroundColor: avatarColors[idx % avatarColors.length] }}>{n[0]}</Avatar>,
    },
    { title: '员工编号', dataIndex: 'employeeNo', width: 120 },
    { title: '用户名', dataIndex: 'username', width: 120 },
    { title: '昵称', dataIndex: 'nickname', width: 100 },
    { title: '性别', dataIndex: 'gender', width: 60 },
    { title: '部门', dataIndex: 'department', width: 110 },
    {
      title: '角色', dataIndex: 'role', width: 100,
      render: (v) => <Tag color={v === '超级管理员' ? 'red' : v === '系统管理员' ? 'blue' : 'default'}>{v}</Tag>,
    },
    {
      title: '状态', dataIndex: 'status', width: 70,
      render: (v) => <Tag color={v ? 'green' : 'red'}>{v ? '启用' : '禁用'}</Tag>,
    },
    { title: '创建时间', dataIndex: 'createdAt', width: 110 },
    {
      title: '操作', key: 'action', width: 220, render: (_, record) => (
        <Space>
          <Button type='link' size='small' icon={<EyeOutlined />}
            onClick={() => { setViewingUser(record); setDetailDrawer(true) }}
          >查看</Button>
          <Button type='link' size='small' icon={<EditOutlined />}
            onClick={() => { setEditingUser(record); form.setFieldsValue(record); setModalOpen(true) }}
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
      {/* Search / Filter Row */}
      <Row gutter={[12, 12]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={8} md={5}>
          <Input
            placeholder='搜索姓名/用户名/邮箱'
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => { setSearchText(e.target.value); setPage(1) }}
            allowClear
          />
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Select
            placeholder='部门筛选'
            value={deptFilter}
            onChange={(v) => { setDeptFilter(v); setPage(1) }}
            options={departments.map(d => ({ label: d, value: d }))}
            style={{ width: '100%' }}
            allowClear
          />
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Select
            placeholder='角色筛选'
            value={roleFilter}
            onChange={(v) => { setRoleFilter(v); setPage(1) }}
            options={roles.map(r => ({ label: r, value: r }))}
            style={{ width: '100%' }}
            allowClear
          />
        </Col>
        <Col xs={12} sm={8} md={3}>
          <Select
            placeholder='状态'
            value={statusFilter}
            onChange={(v) => { setStatusFilter(v); setPage(1) }}
            options={[{ label: '全部', value: '' }, { label: '启用', value: 'enabled' }, { label: '禁用', value: 'disabled' }]}
            style={{ width: '100%' }}
            allowClear
          />
        </Col>
        <Col xs={12} sm={8} md={4}>
          <Button icon={<ReloadOutlined />} onClick={handleReset}>重置</Button>
        </Col>
        <Col xs={24} sm={8} md={4} style={{ textAlign: 'right' }}>
          <Button type='primary' icon={<PlusOutlined />}
            onClick={() => { setEditingUser(null); form.resetFields(); setModalOpen(true) }}
          >新增用户</Button>
        </Col>
      </Row>

      {/* Batch Operations */}
      {selectedRowKeys.length > 0 && (
        <div style={{ marginBottom: 16, padding: '8px 12px', background: '#e6f4ff', borderRadius: 6, display: 'flex', alignItems: 'center', gap: 12 }}>
          <Text strong>已选择 {selectedRowKeys.length} 项</Text>
          <Button size='small' icon={<CheckCircleOutlined />} onClick={() => { message.success('已批量启用'); setSelectedRowKeys([]) }}>批量启用</Button>
          <Button size='small' icon={<StopOutlined />} onClick={() => { message.success('已批量禁用'); setSelectedRowKeys([]) }}>批量禁用</Button>
          <Popconfirm title='确认批量删除?' onConfirm={() => { message.success('已批量删除'); setSelectedRowKeys([]) }}>
            <Button size='small' danger icon={<DeleteOutlined />}>批量删除</Button>
          </Popconfirm>
        </div>
      )}

      <Table
        columns={columns}
        dataSource={paginatedData}
        rowKey='id'
        size='middle'
        rowSelection={{
          selectedRowKeys,
          onChange: setSelectedRowKeys,
          selections: [Table.SELECTION_ALL, Table.SELECTION_INVERT],
        }}
        pagination={{
          current: page,
          pageSize: pageSize,
          total: filteredData.length,
          showSizeChanger: true,
          showQuickJumper: true,
          pageSizeOptions: [10, 20, 50, 100],
          showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条，共 ${total} 条`,
          onChange: (p, ps) => { setPage(p); setPageSize(ps) },
        }}
      />

      {/* Create/Edit Modal */}
      <Modal
        title={editingUser ? '编辑用户' : '新增用户'}
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={() => { form.validateFields().then(() => { message.success('保存成功'); setModalOpen(false) }) }}
        destroyOnClose
      >
        <Form form={form} layout='vertical' style={{ marginTop: 16 }}>
          <Form.Item name='username' label='用户名' rules={[{ required: true }]}>
            <Input placeholder='请输入用户名' />
          </Form.Item>
          <Form.Item name='nickname' label='昵称' rules={[{ required: true }]}>
            <Input placeholder='请输入昵称' />
          </Form.Item>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name='gender' label='性别'>
                <Select options={[{ label: '男', value: '男' }, { label: '女', value: '女' }]} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name='employeeNo' label='员工编号'>
                <Input placeholder='员工编号' />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name='email' label='邮箱'>
            <Input placeholder='请输入邮箱' />
          </Form.Item>
          <Form.Item name='phone' label='手机号'>
            <Input placeholder='请输入手机号' />
          </Form.Item>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name='department' label='部门'>
                <Select options={departments.map(d => ({ label: d, value: d }))} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name='role' label='角色'>
                <Select options={roles.map(r => ({ label: r, value: r }))} />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name='status' label='状态' valuePropName='checked'>
            <Switch checkedChildren='启用' unCheckedChildren='禁用' />
          </Form.Item>
        </Form>
      </Modal>

      {/* Detail Drawer */}
      <Drawer
        title='用户详情'
        open={detailDrawer}
        onClose={() => setDetailDrawer(false)}
        width={480}
      >
        {viewingUser && (
          <Descriptions bordered column={1} size='small'>
            <Descriptions.Item label='用户头像'>
              <Avatar style={{ backgroundColor: avatarColors[viewingUser.id % avatarColors.length] }} size='large'>{viewingUser.nickname[0]}</Avatar>
            </Descriptions.Item>
            <Descriptions.Item label='用户ID'>{viewingUser.id}</Descriptions.Item>
            <Descriptions.Item label='用户名'>{viewingUser.username}</Descriptions.Item>
            <Descriptions.Item label='昵称'>{viewingUser.nickname}</Descriptions.Item>
            <Descriptions.Item label='性别'>{viewingUser.gender}</Descriptions.Item>
            <Descriptions.Item label='员工编号'>{viewingUser.employeeNo}</Descriptions.Item>
            <Descriptions.Item label='邮箱'>{viewingUser.email}</Descriptions.Item>
            <Descriptions.Item label='手机号'>{viewingUser.phone}</Descriptions.Item>
            <Descriptions.Item label='部门'>{viewingUser.department}</Descriptions.Item>
            <Descriptions.Item label='角色'>
              <Tag color={viewingUser.role === '超级管理员' ? 'red' : viewingUser.role === '系统管理员' ? 'blue' : 'default'}>{viewingUser.role}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label='状态'>
              <Tag color={viewingUser.status ? 'green' : 'red'}>{viewingUser.status ? '启用' : '禁用'}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label='创建时间'>{viewingUser.createdAt}</Descriptions.Item>
            {viewingUser.lastLoginTime && (
              <Descriptions.Item label='最后登录'>{viewingUser.lastLoginTime}</Descriptions.Item>
            )}
          </Descriptions>
        )}
      </Drawer>
    </PageContainer>
  )
}
