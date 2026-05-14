import { useState, useMemo } from 'react'
import { Table, Input, Select, DatePicker, Button, Tag, Row, Col, Space, Drawer, Descriptions, Alert, message } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { SearchOutlined, ReloadOutlined, ExportOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import PageContainer from '@/components/PageContainer'
import type { OperationLogItem } from '@/types'

const { RangePicker } = DatePicker

const operators = ['张建国', '李明远', '王思涵', '刘志强', '孙丽华', '赵鹏飞', '黄雅芬', '何俊杰', '林美玲', '罗振华', '郑丽娟', '谢永康', '陈晓东', '周文博', '马骏']
const actions = ['登录', '新增', '编辑', '删除', '导出', '导入', '审核', '配置变更']
const modules = ['用户管理', '角色管理', '菜单管理', '部门管理', '通知公告', '文件管理', '系统设置', '数据报表', '安全审计']
const details: Record<string, string[]> = {
  '登录': ['登录系统后台', '从VPN登录系统', '扫码登录系统后台'],
  '新增': ['新增了一条用户数据', '创建了新角色', '添加了菜单项', '新建了部门', '发布了公告'],
  '编辑': ['修改了用户信息', '更新了角色权限', '编辑了菜单配置', '修改了部门信息'],
  '删除': ['删除了一条用户记录', '移除了过期角色', '删除了菜单项', '清除了日志记录'],
  '导出': ['导出用户报表', '导出操作日志', '导出部门数据', '导出数据报表'],
  '导入': ['批量导入用户数据', '导入部门信息', '导入菜单配置'],
  '审核': ['审核通过了用户申请', '审核通过了变更请求', '驳回了一项申请'],
  '配置变更': ['修改了系统配置参数', '更新了安全策略', '调整了通知模板', '变更了日志级别'],
}

const mockData: OperationLogItem[] = Array.from({ length: 85 }, (_, i) => {
  const action = pick(actions)
  const mod = pick(modules)
  const detailOpts = details[action] || ['操作记录']
  const isFail = Math.random() < 0.1
  const ts = dayjs()
    .subtract(Math.floor(Math.random() * 30), 'day')
    .subtract(Math.floor(Math.random() * 24), 'hour')
    .subtract(Math.floor(Math.random() * 60), 'minute')
  return {
    id: i + 1,
    operator: pick(operators),
    action,
    module: mod,
    detail: isFail ? `操作失败: ${Math.random() > 0.5 ? '权限不足' : '数据已被其他用户修改'}` : pick(detailOpts),
    ip: `192.168.${Math.floor(Math.random() * 3) + 1}.${Math.floor(Math.random() * 200) + 1}`,
    time: ts.format('YYYY-MM-DD HH:mm:ss'),
    status: (isFail ? 0 : 1) as 0 | 1,
    duration: action === '登录' ? undefined : Math.floor(Math.random() * 3000) + 50,
  }
})

function pick<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)] }

const actionColorMap: Record<string, string> = {
  '登录': 'blue', '新增': 'green', '编辑': 'orange', '删除': 'red',
  '导出': 'purple', '导入': 'cyan', '审核': 'geekblue', '配置变更': 'magenta',
}
const moduleColorMap: Record<string, string> = {
  '用户管理': 'blue', '角色管理': 'orange', '菜单管理': 'purple', '部门管理': 'green',
  '通知公告': 'cyan', '文件管理': 'magenta', '系统设置': 'geekblue', '数据报表': 'lime', '安全审计': 'red',
}

export default function OperationLogPage() {
  const [operator, setOperator] = useState('')
  const [action, setAction] = useState<string | undefined>(undefined)
  const [module, setModule] = useState<string | undefined>(undefined)
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>(null)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(15)
  const [detailOpen, setDetailOpen] = useState(false)
  const [viewingLog, setViewingLog] = useState<OperationLogItem | null>(null)

  const filteredData = useMemo(() => {
    let result = [...mockData]
    if (operator.trim()) {
      result = result.filter(item => item.operator.includes(operator.trim()))
    }
    if (action && action !== '全部') {
      result = result.filter(item => item.action === action)
    }
    if (module && module !== '全部') {
      result = result.filter(item => item.module === module)
    }
    if (dateRange && dateRange[0] && dateRange[1]) {
      result = result.filter(item => {
        const t = dayjs(item.time)
        return t.isAfter(dateRange[0].startOf('day')) && t.isBefore(dateRange[1].endOf('day'))
      })
    }
    return result
  }, [operator, action, module, dateRange])

  const paginatedData = useMemo(() => {
    const start = (page - 1) * pageSize
    return filteredData.slice(start, start + pageSize)
  }, [filteredData, page, pageSize])

  const handleReset = () => {
    setOperator(''); setAction(undefined); setModule(undefined); setDateRange(null); setPage(1)
  }

  const handleExport = () => {
    const headers = 'ID,操作人,操作类型,模块,操作详情,IP地址,状态,操作时间\n'
    const rows = filteredData.map(item =>
      `${item.id},${item.operator},${item.action},${item.module},"${item.detail}",${item.ip},${item.status === 1 ? '成功' : '失败'},${item.time}`
    ).join('\n')
    const blob = new Blob(['﻿' + headers + rows], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `操作日志_${dayjs().format('YYYYMMDD_HHmmss')}.csv`
    a.click()
    URL.revokeObjectURL(url)
    message.success('导出成功')
  }

  const columns: ColumnsType<OperationLogItem> = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '操作人', dataIndex: 'operator', width: 100 },
    {
      title: '操作类型', dataIndex: 'action', width: 100,
      render: (v) => <Tag color={actionColorMap[v] || 'default'}>{v}</Tag>,
    },
    {
      title: '模块', dataIndex: 'module', width: 100,
      render: (v) => <Tag color={moduleColorMap[v] || 'default'}>{v}</Tag>,
    },
    {
      title: '状态', dataIndex: 'status', width: 70,
      render: (v) => <Tag color={v ? 'green' : 'red'}>{v ? '成功' : '失败'}</Tag>,
    },
    { title: '操作详情', dataIndex: 'detail', ellipsis: true },
    { title: 'IP地址', dataIndex: 'ip', width: 140 },
    { title: '操作时间', dataIndex: 'time', width: 180 },
    {
      title: '操作', key: 'action', width: 80,
      render: (_, record) => (
        <Button type='link' size='small' onClick={() => { setViewingLog(record); setDetailOpen(true) }}>详情</Button>
      ),
    },
  ]

  return (
    <PageContainer>
      <Row gutter={[12, 12]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={12} md={5}>
          <Input
            placeholder='搜索操作人'
            prefix={<SearchOutlined />}
            value={operator}
            onChange={(e) => { setOperator(e.target.value); setPage(1) }}
            allowClear
          />
        </Col>
        <Col xs={12} sm={6} md={3}>
          <Select
            placeholder='操作类型'
            value={action}
            onChange={(v) => { setAction(v); setPage(1) }}
            options={[{ label: '全部', value: '全部' }, ...actions.map(v => ({ label: v, value: v }))]}
            style={{ width: '100%' }}
            allowClear
          />
        </Col>
        <Col xs={12} sm={6} md={3}>
          <Select
            placeholder='模块'
            value={module}
            onChange={(v) => { setModule(v); setPage(1) }}
            options={[{ label: '全部', value: '全部' }, ...modules.map(v => ({ label: v, value: v }))]}
            style={{ width: '100%' }}
            allowClear
          />
        </Col>
        <Col xs={24} sm={12} md={6}>
          <RangePicker
            value={dateRange as any}
            onChange={(dates) => setDateRange(dates as [dayjs.Dayjs, dayjs.Dayjs] | null)}
            style={{ width: '100%' }}
          />
        </Col>
        <Col xs={12} sm={6} md={4}>
          <Space>
            <Button type='primary' icon={<SearchOutlined />} onClick={() => setPage(1)}>查询</Button>
            <Button icon={<ReloadOutlined />} onClick={handleReset}>重置</Button>
          </Space>
        </Col>
        <Col xs={12} sm={6} md={3} style={{ textAlign: 'right' }}>
          <Button icon={<ExportOutlined />} onClick={handleExport}>导出</Button>
        </Col>
      </Row>

      <Table
        columns={columns}
        dataSource={paginatedData}
        rowKey='id'
        size='middle'
        pagination={{
          current: page,
          pageSize: pageSize,
          total: filteredData.length,
          showSizeChanger: true,
          showQuickJumper: true,
          pageSizeOptions: [15, 30, 50, 100],
          showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条，共 ${total} 条`,
          onChange: (p, ps) => { setPage(p); setPageSize(ps) },
        }}
      />

      {/* Detail Drawer */}
      <Drawer
        title='操作日志详情'
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
        width={520}
      >
        {viewingLog && (
          <>
            {viewingLog.status === 0 && (
              <Alert
                message='操作执行失败'
                description={viewingLog.detail}
                type='error'
                showIcon
                style={{ marginBottom: 16 }}
              />
            )}
            <Descriptions bordered column={1} size='small'>
              <Descriptions.Item label='日志ID'>{viewingLog.id}</Descriptions.Item>
              <Descriptions.Item label='操作人'>{viewingLog.operator}</Descriptions.Item>
              <Descriptions.Item label='操作类型'>
                <Tag color={actionColorMap[viewingLog.action] || 'default'}>{viewingLog.action}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label='操作模块'>
                <Tag color={moduleColorMap[viewingLog.module] || 'default'}>{viewingLog.module}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label='操作详情'>{viewingLog.detail}</Descriptions.Item>
              <Descriptions.Item label='执行状态'>
                <Tag color={viewingLog.status ? 'green' : 'red'}>{viewingLog.status ? '成功' : '失败'}</Tag>
              </Descriptions.Item>
              {viewingLog.duration && (
                <Descriptions.Item label='耗时'>{viewingLog.duration} ms</Descriptions.Item>
              )}
              <Descriptions.Item label='IP地址'>{viewingLog.ip}</Descriptions.Item>
              <Descriptions.Item label='操作时间'>{viewingLog.time}</Descriptions.Item>
              <Descriptions.Item label='浏览器信息'>
                Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0
              </Descriptions.Item>
            </Descriptions>
          </>
        )}
      </Drawer>
    </PageContainer>
  )
}
