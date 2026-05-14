import { useState } from 'react'
import {
  Table, Button, Space, Tag, Modal, Form, Input, Select, Switch, Popconfirm, Drawer, Descriptions, DatePicker,
  Divider, message, Row, Col,
} from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { PlusOutlined, EditOutlined, DeleteOutlined, SendOutlined, EyeOutlined, PushpinOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import PageContainer from '@/components/PageContainer'
import type { AnnouncementItem } from '@/types'

const mockData: AnnouncementItem[] = [
  { id: 1, title: '系统V3.0版本升级通知', type: '通知', status: '已发布', publisher: '张建国', publishTime: '2024-04-10 09:00', content: '<p>各位同事：</p><p>系统将于<strong>本周六（4月13日）凌晨2:00-4:00</strong>进行版本升级，届时系统将暂停服务。请提前保存好您的工作数据。</p><p>本次升级主要内容包括：</p><ul><li>新增数据看板自定义配置功能</li><li>优化列表页加载性能，响应速度提升40%</li><li>修复已知的若干问题</li></ul>', pinned: true, targetType: 'all', readCount: 1024, expireTime: '2024-04-15' },
  { id: 2, title: '关于五一劳动节放假安排的通知', type: '公告', status: '已发布', publisher: '罗振华', publishTime: '2024-04-20 14:00', content: '<p>根据国家法定节假日安排，五一劳动节放假安排如下：</p><p><strong>放假时间：</strong>5月1日（周三）至5月5日（周日），共5天。</p><p><strong>调休安排：</strong>4月28日（周日）、5月11日（周六）正常上班。</p><p>请各部门提前做好工作安排。</p>', pinned: false, targetType: 'all', readCount: 892, expireTime: '2024-05-06' },
  { id: 3, title: '数据库性能优化维护公告', type: '公告', status: '已发布', publisher: '李明远', publishTime: '2024-04-18 10:30', content: '<p>技术团队将于<strong>4月20日（周六）8:00-12:00</strong>对核心数据库进行性能优化维护。</p><p>维护期间，系统可能间歇性出现响应缓慢的情况，预计影响不超过30分钟。</p><p>如有紧急需求，请联系技术值班人员。</p>', pinned: false, targetType: 'all', readCount: 456, expireTime: '2024-04-21' },
  { id: 4, title: '未授权访问安全风险提示', type: '警告', status: '已发布', publisher: '马骏', publishTime: '2024-04-05 08:00', content: '<p style="color:red"><strong>重要安全提示：</strong></p><p>近期监测到多次来自外部IP的异常登录尝试。请所有用户在非办公环境下务必使用<strong>VPN</strong>访问系统。</p><p>如发现账号异常，请立即联系IT安全团队。请勿将账号密码告知他人或使用弱密码。</p>', pinned: true, targetType: 'all', readCount: 2341, expireTime: '2024-05-05' },
  { id: 5, title: '新员工入职培训安排', type: '通知', status: '已发布', publisher: '郑丽娟', publishTime: '2024-04-12 16:00', content: '<p>4月份新员工入职培训安排如下：</p><p><strong>时间：</strong>4月15日（周一）14:00-17:00</p><p><strong>地点：</strong>3楼大会议室</p><p><strong>内容：</strong>公司制度介绍、系统操作培训、安全规范学习</p><p>请相关部门负责人做好新员工的引导工作。</p>', pinned: false, targetType: 'department', targetIds: [2, 3, 4], readCount: 234 },
  { id: 6, title: '二季度OKR目标确认通知', type: '通知', status: '草稿', publisher: '罗振华', publishTime: '', content: '<p>请各部门主管在<strong>4月20日前</strong>完成二季度OKR目标的提交确认。</p><p>本次评审会议将于4月22日下午在2楼会议室举行。</p>', pinned: false, targetType: 'role', targetIds: [3], readCount: 0 },
  { id: 7, title: '服务器扩容计划公告', type: '公告', status: '草稿', publisher: '周文博', publishTime: '', content: '<p>随着业务数据量增长，现有服务器存储空间已接近70%使用率。计划于<strong>5月初</strong>进行服务器扩容，预计新增存储容量20TB。</p>', pinned: false, targetType: 'all', readCount: 0 },
  { id: 8, title: '数据安全合规审查通知', type: '通知', status: '已发布', publisher: '谢永康', publishTime: '2024-03-20 10:00', content: '<p>根据监管部门要求，公司将于<strong>4月1日-4月15日</strong>进行年度数据安全合规审查。</p><p>请各部门配合审计团队完成以下工作：</p><ul><li>核对数据分类分级清单</li><li>检查数据访问权限配置</li><li>确认数据备份恢复流程</li></ul>', pinned: false, targetType: 'all', readCount: 678 },
  { id: 9, title: '外部攻击防范措施升级', type: '警告', status: '已发布', publisher: '马骏', publishTime: '2024-04-01 07:00', content: '<p style="color:red"><strong>紧急安全通知：</strong></p><p>已确认近期有针对同行业企业的定向网络攻击活动。已升级WAF防火墙规则和入侵检测策略。</p><p><strong>要求所有员工：</strong></p><ul><li>立即修改密码，使用8位以上复杂密码</li><li>不要点击可疑邮件中的链接</li><li>不要在公共电脑上保存系统登录凭证</li></ul>', pinned: true, targetType: 'all', readCount: 2341 },
  { id: 10, title: '年度工作总结报告', type: '公告', status: '已归档', publisher: '张建国', publishTime: '2024-01-05 09:00', content: '<p>2023年度BackTeam科技工作总结：</p><ul><li>全年系统可用率99.97%，故障响应时间<15分钟</li><li>通过ISO27001信息安全认证</li><li>年度研发投入增长35%</li><li>服务客户数量突破500家</li></ul>', pinned: false, targetType: 'all', readCount: 3456 },
  { id: 11, title: '客户端版本更新说明', type: '通知', status: '已发布', publisher: '赵鹏飞', publishTime: '2024-04-08 11:00', content: '<p>桌面客户端v2.4.0版本已发布，主要更新：</p><ul><li>支持离线模式查看已缓存数据</li><li>优化文件上传断点续传功能</li><li>新增深色主题支持</li></ul><p>打开客户端后将自动提示更新。</p>', pinned: false, targetType: 'all', readCount: 567 },
  { id: 12, title: '密码复杂度策略变更通知', type: '通知', status: '已发布', publisher: '马骏', publishTime: '2024-04-02 15:30', content: '<p>为进一步加强系统安全，密码策略将进行以下调整：</p><ul><li>最小长度从6位提升至<strong>8位</strong></li><li>必须包含<strong>大写字母、小写字母和数字</strong></li><li>密码有效期为<strong>90天</strong>，到期需修改</li></ul><p>新策略将于4月15日起生效，届时所有用户登录后将引导修改密码。</p>', pinned: false, targetType: 'all', readCount: 1234 },
  { id: 13, title: '第三方服务故障影响说明', type: '警告', status: '已发布', publisher: '李明远', publishTime: '2024-04-14 13:00', content: '<p>今日上午10:30起，因第三方短信网关服务故障，系统短信验证码功能暂时不可用。</p><p>已切换至备用通道，预计<strong>1小时内</strong>恢复正常。建议用户在此期间使用邮箱验证码方式登录。</p><p>给您带来的不便敬请谅解。</p>', pinned: false, targetType: 'all', readCount: 890, expireTime: '2024-04-15' },
  { id: 14, title: '季度业务数据报告', type: '公告', status: '草稿', publisher: '郭志伟', publishTime: '', content: '<p>2024年Q1业务数据汇总（待发布）：</p><ul><li>平台总交易额环比增长18.5%</li><li>新增企业客户42家</li><li>系统日活跃用户突破3500人</li></ul>', pinned: false, targetType: 'role', targetIds: [3, 4], readCount: 0 },
  { id: 15, title: '办公网络维护通知', type: '通知', status: '已发布', publisher: '周文博', publishTime: '2024-04-16 09:00', content: '<p>办公室网络设备将于<strong>4月20日（周六）9:00-12:00</strong>进行维护升级。</p><p>维护期间办公室WiFi和有线网络将短暂中断，VPN远程访问不受影响。</p>', pinned: false, targetType: 'department', targetIds: [2, 5, 6], readCount: 345, expireTime: '2024-04-21' },
]

const typeColorMap: Record<string, string> = { '通知': 'blue', '公告': 'orange', '警告': 'red' }
const statusColorMap: Record<string, string> = { '草稿': 'default', '已发布': 'green', '已归档': '#666' }

export default function AnnouncementPage() {
  const [data, setData] = useState<AnnouncementItem[]>(mockData)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<AnnouncementItem | null>(null)
  const [detailDrawer, setDetailDrawer] = useState(false)
  const [viewingItem, setViewingItem] = useState<AnnouncementItem | null>(null)
  const [form] = Form.useForm()

  const sortedData = [...data].sort((a, b) => {
    if (b.pinned && !a.pinned) return 1
    if (a.pinned && !b.pinned) return -1
    return b.id - a.id
  })

  const columns: ColumnsType<AnnouncementItem> = [
    {
      title: '', dataIndex: 'pinned', width: 40,
      render: (v) => v ? <PushpinOutlined style={{ color: '#ff4d4f' }} /> : null,
    },
    { title: 'ID', dataIndex: 'id', width: 50 },
    { title: '标题', dataIndex: 'title', ellipsis: true },
    {
      title: '类型', dataIndex: 'type', width: 70,
      render: (v) => <Tag color={typeColorMap[v] || 'default'}>{v}</Tag>,
    },
    {
      title: '状态', dataIndex: 'status', width: 80,
      render: (v) => <Tag color={statusColorMap[v]}>{v}</Tag>,
    },
    {
      title: '目标受众', dataIndex: 'targetType', width: 100,
      render: (v) => v === 'all' ? <Tag>全部</Tag> : v === 'department' ? <Tag color='blue'>指定部门</Tag> : v === 'role' ? <Tag color='purple'>指定角色</Tag> : <Tag>全部</Tag>,
    },
    { title: '发布人', dataIndex: 'publisher', width: 90 },
    { title: '发布时间', dataIndex: 'publishTime', width: 160, render: (v) => v || '-' },
    {
      title: '阅读量', dataIndex: 'readCount', width: 80,
      render: (v) => v && v > 0 ? v.toLocaleString() : '-',
    },
    {
      title: '操作', key: 'action', width: 240, render: (_, record) => (
        <Space>
          <Button type='link' size='small' icon={<EyeOutlined />}
            onClick={() => { setViewingItem(record); setDetailDrawer(true) }}
          >查看</Button>
          <Button type='link' size='small' icon={<EditOutlined />}
            onClick={() => { setEditingItem(record); form.setFieldsValue({ ...record, publishTime: record.publishTime ? dayjs(record.publishTime) : null, expireTime: record.expireTime ? dayjs(record.expireTime) : null }) as any; setModalOpen(true) }}
          >编辑</Button>
          {record.status === '草稿' && (
            <Button type='link' size='small' icon={<SendOutlined />}
              onClick={() => {
                setData(prev => prev.map(item =>
                  item.id === record.id ? { ...item, status: '已发布' as const, publishTime: dayjs().format('YYYY-MM-DD HH:mm') } : item,
                ))
                message.success('发布成功')
              }}
            >发布</Button>
          )}
          <Popconfirm title='确认删除?' onConfirm={() => { setData(prev => prev.filter(f => f.id !== record.id)); message.success('已删除') }}>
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
          onClick={() => { setEditingItem(null); form.resetFields(); form.setFieldsValue({ type: '通知', status: '草稿', targetType: 'all' }); setModalOpen(true) }}
        >新增公告</Button>
      </div>

      <Table columns={columns} dataSource={sortedData} rowKey='id' size='middle' />

      {/* Create/Edit Modal */}
      <Modal
        title={editingItem ? '编辑公告' : '新增公告'}
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={() => {
          form.validateFields().then(values => {
            const payload = {
              ...values,
              publishTime: values.publishTime ? dayjs(values.publishTime).format('YYYY-MM-DD HH:mm') : '',
              expireTime: values.expireTime ? dayjs(values.expireTime).format('YYYY-MM-DD') : '',
            }
            if (editingItem) {
              setData(prev => prev.map(item => item.id === editingItem.id ? { ...item, ...payload } : item))
            } else {
              const newItem: AnnouncementItem = {
                id: Math.max(...data.map(d => d.id)) + 1,
                ...payload,
                readCount: 0,
              }
              setData(prev => [...prev, newItem])
            }
            message.success('保存成功')
            setModalOpen(false)
          })
        }}
        width={600}
        destroyOnClose
      >
        <Form form={form} layout='vertical' style={{ marginTop: 16 }}>
          <Form.Item name='title' label='标题' rules={[{ required: true, message: '请输入标题' }]}>
            <Input placeholder='请输入公告标题' />
          </Form.Item>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name='type' label='类型' rules={[{ required: true }]}>
                <Select options={[
                  { label: '通知', value: '通知' }, { label: '公告', value: '公告' }, { label: '警告', value: '警告' },
                ]} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name='status' label='状态' rules={[{ required: true }]}>
                <Select options={[
                  { label: '草稿', value: '草稿' }, { label: '已发布', value: '已发布' }, { label: '已归档', value: '已归档' },
                ]} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name='targetType' label='目标受众'>
                <Select options={[
                  { label: '全部', value: 'all' }, { label: '指定部门', value: 'department' }, { label: '指定角色', value: 'role' },
                ]} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name='publisher' label='发布人' rules={[{ required: true }]}>
                <Input placeholder='请输入发布人' />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name='publishTime' label='定时发布'>
                <DatePicker showTime style={{ width: '100%' }} placeholder='选择发布时间（留空立即发布）' />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name='expireTime' label='过期时间'>
                <DatePicker style={{ width: '100%' }} placeholder='选择过期时间' />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name='content' label='内容' rules={[{ required: true, message: '请输入内容' }]}>
            <Input.TextArea rows={4} placeholder='请输入公告内容（支持HTML格式）' />
          </Form.Item>
          <Form.Item name='pinned' label='置顶' valuePropName='checked'>
            <Switch />
          </Form.Item>
        </Form>
      </Modal>

      {/* Detail Drawer */}
      <Drawer
        title='公告详情'
        open={detailDrawer}
        onClose={() => setDetailDrawer(false)}
        width={540}
      >
        {viewingItem && (
          <>
            <h2 style={{ marginTop: 0 }}>{viewingItem.title}</h2>
            <Descriptions bordered column={2} size='small' style={{ marginBottom: 16 }}>
              <Descriptions.Item label='类型'>
                <Tag color={typeColorMap[viewingItem.type]}>{viewingItem.type}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label='状态'>
                <Tag color={statusColorMap[viewingItem.status]}>{viewingItem.status}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label='发布人'>{viewingItem.publisher}</Descriptions.Item>
              <Descriptions.Item label='发布时间'>{viewingItem.publishTime || '-'}</Descriptions.Item>
              <Descriptions.Item label='过期时间'>{viewingItem.expireTime || '-'}</Descriptions.Item>
              <Descriptions.Item label='目标受众'>
                {viewingItem.targetType === 'all' ? <Tag>全部</Tag> : viewingItem.targetType === 'department' ? <Tag color='blue'>指定部门</Tag> : viewingItem.targetType === 'role' ? <Tag color='purple'>指定角色</Tag> : '-'}
              </Descriptions.Item>
              <Descriptions.Item label='阅读量'>{viewingItem.readCount?.toLocaleString() || 0}</Descriptions.Item>
              <Descriptions.Item label='是否置顶'>{viewingItem.pinned ? '是' : '否'}</Descriptions.Item>
            </Descriptions>
            <Divider>正文内容</Divider>
            <div dangerouslySetInnerHTML={{ __html: viewingItem.content }} style={{ lineHeight: 1.8 }} />
          </>
        )}
      </Drawer>
    </PageContainer>
  )
}
