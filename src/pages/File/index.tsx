import { useState, useMemo } from 'react'
import {
  Row, Col, Card, Upload, Button, Modal, Popconfirm, Typography, Space, Divider, Descriptions, Input, Select,
  Table, message,
} from 'antd'
import type { ColumnsType } from 'antd/es/table'
import {
  InboxOutlined, EyeOutlined, DeleteOutlined, DownloadOutlined,
  FileOutlined, FileImageOutlined, FilePdfOutlined, FileTextOutlined,
  AppstoreOutlined, UnorderedListOutlined, SearchOutlined,
} from '@ant-design/icons'
import dayjs from 'dayjs'
import PageContainer from '@/components/PageContainer'
import type { FileItem } from '@/types'
import type { UploadFile } from 'antd'

const { Dragger } = Upload
const { Text } = Typography

const mockFiles: FileItem[] = [
  { id: 1, name: '2024年度技术规划.docx', type: 'application/msword', size: 2457600, url: '', uploadTime: '2024-01-15 14:30:00', category: 'document', uploader: '张建国' },
  { id: 2, name: 'API接口文档v3.2.pdf', type: 'application/pdf', size: 5033165, url: '', uploadTime: '2024-01-16 09:15:00', category: 'document', uploader: '李明远' },
  { id: 3, name: '首页原型设计图.png', type: 'image/png', size: 1258291, url: 'https://via.placeholder.com/800x600/1677ff/fff?text=首页原型设计图', uploadTime: '2024-01-16 10:30:00', category: 'image', uploader: '王思涵' },
  { id: 4, name: '用户手册v2.1.pdf', type: 'application/pdf', size: 3145728, url: '', uploadTime: '2024-01-17 11:00:00', category: 'document', uploader: '孙丽华' },
  { id: 5, name: '系统架构图v2.0.png', type: 'image/png', size: 2883584, url: 'https://via.placeholder.com/800x600/52c41a/fff?text=系统架构图v2.0', uploadTime: '2024-01-18 08:20:00', category: 'image', uploader: '刘志强' },
  { id: 6, name: '团队团建合照.jpg', type: 'image/jpeg', size: 3670016, url: 'https://via.placeholder.com/800x600/faad14/fff?text=团队团建合照', uploadTime: '2024-01-18 14:00:00', category: 'image', uploader: '赵鹏飞' },
  { id: 7, name: '数据字典v3.0.xlsx', type: 'application/vnd.ms-excel', size: 921600, url: '', uploadTime: '2024-01-19 09:45:00', category: 'document', uploader: '黄雅芬' },
  { id: 8, name: '产品宣传海报.jpg', type: 'image/jpeg', size: 1572864, url: 'https://via.placeholder.com/800x600/eb2f96/fff?text=产品宣传海报', uploadTime: '2024-01-20 10:00:00', category: 'image', uploader: '何俊杰' },
  { id: 9, name: '测试报告_2024Q1.xlsx', type: 'application/vnd.ms-excel', size: 614400, url: '', uploadTime: '2024-01-22 16:00:00', category: 'document', uploader: '周文博' },
  { id: 10, name: '数据库备份_20240315.tar.gz', type: 'application/gzip', size: 47316992, url: '', uploadTime: '2024-03-15 03:00:00', category: 'archive', uploader: '马骏' },
  { id: 11, name: 'Logo设计稿.svg', type: 'image/svg+xml', size: 204800, url: 'https://via.placeholder.com/800x600/722ed1/fff?text=Logo设计稿', uploadTime: '2024-02-01 09:00:00', category: 'image', uploader: '林美玲' },
  { id: 12, name: '源码备份_20240301.zip', type: 'application/zip', size: 29884416, url: '', uploadTime: '2024-03-01 18:00:00', category: 'archive', uploader: '陈晓东' },
  { id: 13, name: '项目需求文档PRD.docx', type: 'application/msword', size: 1835008, url: '', uploadTime: '2024-01-25 14:30:00', category: 'document', uploader: '黄雅芬' },
  { id: 14, name: '流程图.png', type: 'image/png', size: 716800, url: 'https://via.placeholder.com/800x600/13c2c2/fff?text=流程图', uploadTime: '2024-02-10 11:30:00', category: 'image', uploader: '王思涵' },
  { id: 15, name: '部署运维手册.pdf', type: 'application/pdf', size: 2202009, url: '', uploadTime: '2024-02-15 08:00:00', category: 'document', uploader: '马骏' },
  { id: 16, name: '前端资源包_static.zip', type: 'application/zip', size: 13421772, url: '', uploadTime: '2024-03-10 15:00:00', category: 'archive', uploader: '赵鹏飞' },
  { id: 17, name: 'UI设计规范.pdf', type: 'application/pdf', size: 4404019, url: '', uploadTime: '2024-02-20 10:00:00', category: 'document', uploader: '林美玲' },
  { id: 18, name: '字体文件包.zip', type: 'application/zip', size: 18874368, url: '', uploadTime: '2024-02-22 16:30:00', category: 'archive', uploader: '陈晓东' },
  { id: 19, name: 'VPN客户端.exe', type: 'application/x-msdownload', size: 34183577, url: '', uploadTime: '2024-03-20 09:00:00', category: 'other', uploader: '周文博' },
  { id: 20, name: '日志归档_202402.tar.gz', type: 'application/gzip', size: 65011712, url: '', uploadTime: '2024-02-28 23:00:00', category: 'archive', uploader: '马骏' },
  { id: 21, name: '数据库客户端工具.dmg', type: 'application/octet-stream', size: 89453485, url: '', uploadTime: '2024-03-05 11:00:00', category: 'other', uploader: '刘志强' },
  { id: 22, name: '系统镜像.iso', type: 'application/octet-stream', size: 440401920, url: '', uploadTime: '2024-04-01 08:00:00', category: 'other', uploader: '李明远' },
  { id: 23, name: '安全审计报告.pdf', type: 'application/pdf', size: 1258291, url: '', uploadTime: '2024-03-25 14:00:00', category: 'document', uploader: '郑丽娟' },
  { id: 24, name: 'Q1数据看板截图.png', type: 'image/png', size: 943718, url: 'https://via.placeholder.com/800x600/ff4d4f/fff?text=Q1数据看板', uploadTime: '2024-03-30 17:00:00', category: 'image', uploader: '罗振华' },
]

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

function getFileIcon(type: string) {
  if (type.startsWith('image/')) return <FileImageOutlined style={{ fontSize: 48, color: '#1677ff' }} />
  if (type.includes('pdf')) return <FilePdfOutlined style={{ fontSize: 48, color: '#ff4d4f' }} />
  if (type.includes('word') || type.includes('document') || type.includes('text')) return <FileTextOutlined style={{ fontSize: 48, color: '#1677ff' }} />
  return <FileOutlined style={{ fontSize: 48, color: '#999' }} />
}

export default function FilePage() {
  const [fileList, setFileList] = useState<FileItem[]>(mockFiles)
  const [previewFile, setPreviewFile] = useState<FileItem | null>(null)
  const [previewOpen, setPreviewOpen] = useState(false)
  const [viewMode, setViewMode] = useState<'card' | 'list'>('card')
  const [searchText, setSearchText] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string | undefined>(undefined)
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])

  const filteredFiles = useMemo(() => {
    let result = [...fileList]
    if (searchText.trim()) {
      result = result.filter(f => f.name.toLowerCase().includes(searchText.trim().toLowerCase()))
    }
    if (categoryFilter) result = result.filter(f => f.category === categoryFilter)
    return result
  }, [fileList, searchText, categoryFilter])

  const handleUpload = (file: UploadFile) => {
    const category = file.type?.startsWith('image/') ? 'image' : file.type?.includes('pdf') || file.type?.includes('word') || file.type?.includes('excel') ? 'document' : file.type?.includes('zip') || file.type?.includes('gzip') ? 'archive' : 'other'
    const newFile: FileItem = {
      id: Math.max(...fileList.map(f => f.id)) + 1,
      name: file.name,
      type: file.type || 'application/octet-stream',
      size: file.size || 0,
      url: file.type?.startsWith('image/') ? URL.createObjectURL(file.originFileObj as Blob) : '',
      uploadTime: dayjs().format('YYYY-MM-DD HH:mm:ss'),
      category,
      uploader: '当前用户',
    }
    setFileList(prev => [newFile, ...prev])
    message.success(`"${file.name}" 上传成功`)
    return false
  }

  const handleDelete = (id: number) => {
    setFileList(prev => prev.filter(f => f.id !== id))
    message.success('文件已删除')
  }

  const handlePreview = (file: FileItem) => { setPreviewFile(file); setPreviewOpen(true) }

  const handleDownload = (file: FileItem) => {
    message.loading({ content: '正在准备下载...', key: 'download' })
    setTimeout(() => {
      const blob = new Blob([`Mock file content for ${file.name}`], { type: file.type })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url; a.download = file.name; a.click()
      URL.revokeObjectURL(url)
      message.success({ content: `${file.name} 下载成功`, key: 'download' })
    }, 600)
  }

  const isImage = previewFile?.type.startsWith('image/')

  const listColumns: ColumnsType<FileItem> = [
    {
      title: '文件名', dataIndex: 'name', width: 280,
      render: (n, r) => <Space>{getFileIcon(r.type,)}{n}</Space>,
    },
    { title: '文件类型', dataIndex: 'type', width: 160, ellipsis: true },
    { title: '大小', dataIndex: 'size', width: 100, render: (v) => formatFileSize(v) },
    { title: '上传者', dataIndex: 'uploader', width: 100 },
    { title: '上传时间', dataIndex: 'uploadTime', width: 170 },
    {
      title: '操作', key: 'action', width: 200, render: (_, r) => (
        <Space>
          <Button type='link' size='small' icon={<EyeOutlined />} onClick={() => handlePreview(r)}>预览</Button>
          <Button type='link' size='small' icon={<DownloadOutlined />} onClick={() => handleDownload(r)}>下载</Button>
          <Popconfirm title='确认删除?' onConfirm={() => handleDelete(r.id)}>
            <Button type='link' size='small' danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ]

  return (
    <PageContainer>
      {/* Toolbar: Upload + Search + Filter */}
      <Dragger
        beforeUpload={(file) => { handleUpload(file as unknown as UploadFile); return false }}
        showUploadList={false}
        multiple
        style={{ marginBottom: 16 }}
      >
        <p className='ant-upload-drag-icon'><InboxOutlined /></p>
        <p style={{ fontSize: 16, marginBottom: 4 }}>点击或拖拽文件到此区域上传</p>
        <p style={{ color: '#999' }}>支持单次上传多个文件</p>
      </Dragger>

      <Row gutter={[12, 12]} style={{ marginBottom: 16 }} align='middle'>
        <Col xs={24} sm={8} md={6}>
          <Input
            placeholder='搜索文件名...'
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
            allowClear
          />
        </Col>
        <Col xs={12} sm={6} md={4}>
          <Select
            placeholder='文件分类'
            value={categoryFilter}
            onChange={setCategoryFilter}
            options={[
              { label: '全部', value: '' },
              { label: '文档', value: 'document' },
              { label: '图片', value: 'image' },
              { label: '压缩包', value: 'archive' },
              { label: '其他', value: 'other' },
            ]}
            style={{ width: '100%' }}
            allowClear
          />
        </Col>
        <Col flex='auto' />
        <Col>
          <Space>
            <Button
              type={viewMode === 'card' ? 'primary' : 'default'}
              icon={<AppstoreOutlined />}
              onClick={() => setViewMode('card')}
            />
            <Button
              type={viewMode === 'list' ? 'primary' : 'default'}
              icon={<UnorderedListOutlined />}
              onClick={() => setViewMode('list')}
            />
          </Space>
        </Col>
      </Row>

      {/* Batch Ops for List View */}
      {viewMode === 'list' && selectedRowKeys.length > 0 && (
        <div style={{ marginBottom: 16, padding: '8px 12px', background: '#e6f4ff', borderRadius: 6, display: 'flex', alignItems: 'center', gap: 12 }}>
          <Text strong>已选择 {selectedRowKeys.length} 项</Text>
          <Popconfirm title='确认批量删除?' onConfirm={() => {
            setFileList(prev => prev.filter(f => !selectedRowKeys.includes(f.id)))
            setSelectedRowKeys([])
            message.success('批量删除成功')
          }}>
            <Button size='small' danger icon={<DeleteOutlined />}>批量删除</Button>
          </Popconfirm>
        </div>
      )}

      <Divider style={{ marginTop: 0 }} />

      {/* Card View */}
      {viewMode === 'card' && (
        <Row gutter={[16, 16]}>
          {filteredFiles.map(file => (
            <Col xs={24} sm={12} md={8} lg={6} key={file.id}>
              <Card
                size='small'
                hoverable
                cover={
                  file.type.startsWith('image/') ? (
                    <div style={{ height: 140, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5' }}>
                      <img src={file.url} alt={file.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'cover' }} />
                    </div>
                  ) : (
                    <div style={{ height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5' }}>
                      {getFileIcon(file.type)}
                    </div>
                  )
                }
                actions={[
                  <Button type='link' size='small' icon={<EyeOutlined />} onClick={() => handlePreview(file)}>预览</Button>,
                  <Button type='link' size='small' icon={<DownloadOutlined />} onClick={() => handleDownload(file)}>下载</Button>,
                  <Popconfirm title='确认删除?' onConfirm={() => handleDelete(file.id)}>
                    <Button type='link' size='small' danger icon={<DeleteOutlined />}>删除</Button>
                  </Popconfirm>,
                ]}
              >
                <Card.Meta
                  title={<Text ellipsis style={{ fontSize: 13 }}>{file.name}</Text>}
                  description={
                    <Space direction='vertical' size={0}>
                      <Text type='secondary' style={{ fontSize: 12 }}>{formatFileSize(file.size)} · {file.uploader}</Text>
                      <Text type='secondary' style={{ fontSize: 12 }}>{file.uploadTime}</Text>
                    </Space>
                  }
                />
              </Card>
            </Col>
          ))}
        </Row>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <Table
          columns={listColumns}
          dataSource={filteredFiles}
          rowKey='id'
          size='middle'
          rowSelection={{ selectedRowKeys, onChange: keys => setSelectedRowKeys(keys) }}
          pagination={{ pageSize: 12, showSizeChanger: true, showTotal: (t) => `共 ${t} 个文件` }}
        />
      )}

      {filteredFiles.length === 0 && (
        <div style={{ textAlign: 'center', padding: 48, color: '#999' }}>暂无匹配的文件</div>
      )}

      {/* Preview Modal */}
      <Modal
        title={previewFile?.name}
        open={previewOpen}
        onCancel={() => setPreviewOpen(false)}
        footer={null}
        width={800}
        destroyOnClose
      >
        {previewFile && (
          isImage ? (
            <img src={previewFile.url} alt={previewFile.name} style={{ width: '100%' }} />
          ) : (
            <Descriptions bordered column={1} size='small'>
              <Descriptions.Item label='文件名'>{previewFile.name}</Descriptions.Item>
              <Descriptions.Item label='文件类型'>{previewFile.type}</Descriptions.Item>
              <Descriptions.Item label='文件大小'>{formatFileSize(previewFile.size)}</Descriptions.Item>
              <Descriptions.Item label='上传者'>{previewFile.uploader}</Descriptions.Item>
              <Descriptions.Item label='上传时间'>{previewFile.uploadTime}</Descriptions.Item>
              <Descriptions.Item label='文件分类'>{previewFile.category === 'document' ? '文档' : previewFile.category === 'image' ? '图片' : previewFile.category === 'archive' ? '压缩包' : '其他'}</Descriptions.Item>
            </Descriptions>
          )
        )}
      </Modal>
    </PageContainer>
  )
}
