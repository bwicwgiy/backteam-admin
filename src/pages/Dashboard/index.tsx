import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Row, Col, Card, Statistic, Table, Button, DatePicker, Space, Typography } from 'antd'
import {
  UserOutlined, TeamOutlined, FolderOutlined, RiseOutlined,
  UserAddOutlined, WarningOutlined, CloudUploadOutlined,
  NotificationOutlined, SettingOutlined,
} from '@ant-design/icons'
import ReactECharts from 'echarts-for-react'
import dayjs from 'dayjs'
import quarterOfYear from 'dayjs/plugin/quarterOfYear'
dayjs.extend(quarterOfYear)
import PageContainer from '@/components/PageContainer'

const { Text } = Typography
const { RangePicker } = DatePicker

const stats = [
  { title: '用户总数', value: 2684, previousValue: 2391, icon: <UserOutlined />, color: '#1677ff' },
  { title: '本月新增', value: 186, previousValue: 153, icon: <UserAddOutlined />, color: '#52c41a' },
  { title: '活跃用户', value: 1342, previousValue: 1280, icon: <RiseOutlined />, color: '#faad14' },
  { title: '文件总数', value: 356, previousValue: 312, icon: <FolderOutlined />, color: '#eb2f96' },
  { title: '角色数量', value: 7, previousValue: 7, icon: <TeamOutlined />, color: '#722ed1' },
  { title: '系统告警', value: 3, previousValue: 7, icon: <WarningOutlined />, color: '#ff4d4f' },
]

const quickActions = [
  { title: '新增用户', icon: <UserAddOutlined style={{ fontSize: 28 }} />, color: '#1677ff', path: '/user' },
  { title: '发布公告', icon: <NotificationOutlined style={{ fontSize: 28 }} />, color: '#52c41a', path: '/announcement' },
  { title: '上传文件', icon: <CloudUploadOutlined style={{ fontSize: 28 }} />, color: '#faad14', path: '/file' },
  { title: '系统设置', icon: <SettingOutlined style={{ fontSize: 28 }} />, color: '#722ed1', path: '/settings' },
]

const recentLogs = [
  { operator: '张建国', action: '登录', module: '系统设置', time: dayjs().subtract(5, 'minute').format('HH:mm:ss') },
  { operator: '李明远', action: '编辑', module: '用户管理', time: dayjs().subtract(18, 'minute').format('HH:mm:ss') },
  { operator: '王思涵', action: '新增', module: '部门管理', time: dayjs().subtract(32, 'minute').format('HH:mm:ss') },
  { operator: '孙丽华', action: '审核', module: '通知公告', time: dayjs().subtract(1, 'hour').format('HH:mm:ss') },
  { operator: '刘志强', action: '导出', module: '数据报表', time: dayjs().subtract(2, 'hour').format('HH:mm:ss') },
  { operator: '黄雅芬', action: '删除', module: '文件管理', time: dayjs().subtract(3, 'hour').format('HH:mm:ss') },
  { operator: '何俊杰', action: '导入', module: '用户管理', time: dayjs().subtract(4, 'hour').format('HH:mm:ss') },
  { operator: '赵鹏飞', action: '配置变更', module: '系统设置', time: dayjs().subtract(5, 'hour').format('HH:mm:ss') },
]

const lineOption = {
  tooltip: { trigger: 'axis' as const },
  legend: { data: ['本周', '上周'], bottom: 0 },
  grid: { left: 40, right: 20, top: 20, bottom: 30 },
  xAxis: { type: 'category' as const, data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'] },
  yAxis: { type: 'value' as const },
  series: [
    {
      name: '本周', type: 'line', smooth: true,
      data: [342, 435, 521, 398, 476, 289, 156],
      areaStyle: { color: 'rgba(22,119,255,0.1)' },
      itemStyle: { color: '#1677ff' },
    },
    {
      name: '上周', type: 'line', smooth: true,
      data: [310, 380, 490, 360, 430, 260, 140],
      lineStyle: { type: 'dashed' },
      itemStyle: { color: '#999' },
    },
  ],
}

const pieOption = {
  tooltip: { trigger: 'item' as const },
  legend: { bottom: 0 },
  series: [{
    name: '来源分析', type: 'pie', radius: ['45%', '72%'],
    label: { show: false },
    data: [
      { value: 1250, name: '直接访问' },
      { value: 892, name: '搜索引擎' },
      { value: 420, name: '外部链接' },
      { value: 122, name: '社交媒体' },
    ],
  }],
}

const barOption = {
  tooltip: { trigger: 'axis' as const },
  legend: { data: ['新增用户', '活跃用户', '流失用户'], bottom: 0 },
  grid: { left: 40, right: 20, top: 20, bottom: 30 },
  xAxis: { type: 'category' as const, data: ['第一季度', '第二季度', '第三季度', '第四季度'] },
  yAxis: { type: 'value' as const },
  series: [
    { name: '新增用户', type: 'bar', data: [320, 450, 280, 520], itemStyle: { color: '#1677ff' }, barGap: '10%' },
    { name: '活跃用户', type: 'bar', data: [200, 380, 320, 410], itemStyle: { color: '#52c41a' } },
    { name: '流失用户', type: 'bar', data: [40, 55, 38, 62], itemStyle: { color: '#ff4d4f' } },
  ],
}

const logColumns = [
  { title: '操作人', dataIndex: 'operator', width: 100 },
  { title: '操作类型', dataIndex: 'action', width: 90 },
  { title: '模块', dataIndex: 'module', width: 100 },
  { title: '时间', dataIndex: 'time', width: 100 },
]

export default function Dashboard() {
  const navigate = useNavigate()

  const rangePresets = useMemo(() => [
    { label: '近7天', value: [dayjs().subtract(7, 'day'), dayjs()] as [dayjs.Dayjs, dayjs.Dayjs] },
    { label: '近30天', value: [dayjs().subtract(30, 'day'), dayjs()] as [dayjs.Dayjs, dayjs.Dayjs] },
    { label: '本月', value: [dayjs().startOf('month'), dayjs()] as [dayjs.Dayjs, dayjs.Dayjs] },
    { label: '本季度', value: [dayjs().startOf('quarter'), dayjs()] as [dayjs.Dayjs, dayjs.Dayjs] },
  ], [])

  return (
    <PageContainer>
      {/* Quick Actions */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {quickActions.map(item => (
          <Col xs={12} sm={6} key={item.title}>
            <Card
              hoverable size='small'
              onClick={() => navigate(item.path)}
              style={{ textAlign: 'center', cursor: 'pointer' }}
            >
              <div style={{ color: item.color, marginBottom: 8 }}>{item.icon}</div>
              <Text strong style={{ fontSize: 13 }}>{item.title}</Text>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Stats Cards */}
      <Row gutter={[16, 16]}>
        {stats.map(item => {
          const pct = item.previousValue > 0
            ? ((item.value - item.previousValue) / item.previousValue * 100).toFixed(1)
            : '0.0'
          const isUp = Number(pct) >= 0
          return (
            <Col xs={24} sm={12} xl={8} key={item.title}>
              <Card>
                <Statistic
                  title={item.title}
                  value={item.value}
                  prefix={<span style={{ color: item.color, marginRight: 8 }}>{item.icon}</span>}
                />
                <div style={{ marginTop: 8 }}>
                  <Text type='secondary' style={{ fontSize: 12 }}>
                    较上期{' '}
                    <span style={{ color: isUp ? '#52c41a' : '#ff4d4f', fontWeight: 600 }}>
                      {isUp ? '↑' : '↓'} {Math.abs(Number(pct))}%
                    </span>
                  </Text>
                </div>
              </Card>
            </Col>
          )
        })}
      </Row>

      {/* Date Range Filter */}
      <Row style={{ marginTop: 24, marginBottom: 16 }} justify='end'>
        <Space>
          <RangePicker presets={rangePresets} />
          <Button icon={<RiseOutlined />}>刷新数据</Button>
        </Space>
      </Row>

      {/* Charts Row 1 */}
      <Row gutter={[16, 16]}>
        <Col xs={24} xl={16}>
          <Card title='本周访问趋势'>
            <ReactECharts option={lineOption} style={{ height: 350 }} />
          </Card>
        </Col>
        <Col xs={24} xl={8}>
          <Card title='流量来源分析'>
            <ReactECharts option={pieOption} style={{ height: 350 }} />
          </Card>
        </Col>
      </Row>

      {/* Charts Row 2 */}
      <Row style={{ marginTop: 16 }} gutter={[16, 16]}>
        <Col xs={24} xl={16}>
          <Card title='季度用户数据对比'>
            <ReactECharts option={barOption} style={{ height: 350 }} />
          </Card>
        </Col>
        <Col xs={24} xl={8}>
          <Card
            title='最近操作'
            extra={<Button type='link' onClick={() => navigate('/operation-log')}>查看全部</Button>}
          >
            <Table
              columns={logColumns}
              dataSource={recentLogs.map((item, i) => ({ ...item, key: i }))}
              pagination={false}
              size='small'
            />
          </Card>
        </Col>
      </Row>
    </PageContainer>
  )
}
