import { useState, useMemo } from 'react'
import { Row, Col, Card, Input, Tree, Form, InputNumber, Switch, Button, Space, Popconfirm, Descriptions, message, Tag, Typography } from 'antd'
import { PlusOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons'
import PageContainer from '@/components/PageContainer'
import type { DepartmentItem } from '@/types'
import type { TreeDataNode } from 'antd'

const { Text } = Typography

const mockData: DepartmentItem[] = [
  {
    id: 1, name: 'BackTeam科技', parentId: null, sort: 1, leader: '张建国', status: 1, code: 'BT-ROOT', memberCount: 142, createdAt: '2023-01-01', children: [
      {
        id: 2, name: '技术研发中心', parentId: 1, sort: 1, leader: '李明远', status: 1, code: 'BT-TECH', memberCount: 58, createdAt: '2023-01-10', children: [
          {
            id: 5, name: '前端开发部', parentId: 2, sort: 1, leader: '王思涵', status: 1, code: 'BT-TECH-FE', memberCount: 18, createdAt: '2023-01-15', children: [
              { id: 9, name: 'Web应用组', parentId: 5, sort: 1, leader: '赵鹏飞', status: 1, code: 'BT-TECH-FE-WEB', memberCount: 10, createdAt: '2023-02-01' },
              { id: 10, name: '移动端组', parentId: 5, sort: 2, leader: '陈晓东', status: 1, code: 'BT-TECH-FE-MOB', memberCount: 8, createdAt: '2023-02-01' },
            ]
          },
          {
            id: 6, name: '后端开发部', parentId: 2, sort: 2, leader: '刘志强', status: 1, code: 'BT-TECH-BE', memberCount: 22, createdAt: '2023-01-15', children: [
              { id: 11, name: '核心服务组', parentId: 6, sort: 1, leader: '周文博', status: 1, code: 'BT-TECH-BE-CORE', memberCount: 12, createdAt: '2023-02-01' },
              { id: 12, name: '数据平台组', parentId: 6, sort: 2, leader: '吴海龙', status: 1, code: 'BT-TECH-BE-DATA', memberCount: 10, createdAt: '2023-02-01' },
            ]
          },
          { id: 7, name: '测试质量部', parentId: 2, sort: 3, leader: '孙丽华', status: 1, code: 'BT-TECH-QA', memberCount: 12, createdAt: '2023-02-15' },
          { id: 8, name: 'DevOps部', parentId: 2, sort: 4, leader: '马骏', status: 1, code: 'BT-TECH-OPS', memberCount: 6, createdAt: '2023-03-01' },
        ]
      },
      {
        id: 3, name: '产品创新中心', parentId: 1, sort: 2, leader: '黄雅芬', status: 1, code: 'BT-PROD', memberCount: 35, createdAt: '2023-01-10', children: [
          { id: 13, name: '产品设计部', parentId: 3, sort: 1, leader: '朱明辉', status: 1, code: 'BT-PROD-DESIGN', memberCount: 15, createdAt: '2023-02-15' },
          { id: 14, name: '用户研究部', parentId: 3, sort: 2, leader: '胡雪梅', status: 1, code: 'BT-PROD-UR', memberCount: 10, createdAt: '2023-02-20' },
          { id: 15, name: '数据运营部', parentId: 3, sort: 3, leader: '郭志伟', status: 1, code: 'BT-PROD-DATA', memberCount: 10, createdAt: '2023-03-01' },
        ]
      },
      {
        id: 4, name: '市场拓展中心', parentId: 1, sort: 3, leader: '何俊杰', status: 1, code: 'BT-MKT', memberCount: 28, createdAt: '2023-01-10', children: [
          { id: 16, name: '市场营销部', parentId: 4, sort: 1, leader: '高晓峰', status: 1, code: 'BT-MKT-MARKET', memberCount: 16, createdAt: '2023-02-15' },
          { id: 17, name: '客户成功部', parentId: 4, sort: 2, leader: '林美玲', status: 1, code: 'BT-MKT-CS', memberCount: 12, createdAt: '2023-03-01' },
        ]
      },
      {
        id: 18, name: '职能管理中心', parentId: 1, sort: 4, leader: '罗振华', status: 1, code: 'BT-ADMIN', memberCount: 21, createdAt: '2023-01-10', children: [
          { id: 19, name: '人力资源部', parentId: 18, sort: 1, leader: '郑丽娟', status: 1, code: 'BT-ADMIN-HR', memberCount: 8, createdAt: '2023-02-15' },
          { id: 20, name: '财务部', parentId: 18, sort: 2, leader: '谢永康', status: 1, code: 'BT-ADMIN-FIN', memberCount: 7, createdAt: '2023-02-20' },
          { id: 21, name: '行政部', parentId: 18, sort: 3, leader: '宋雅琴', status: 0, code: 'BT-ADMIN-GA', memberCount: 6, createdAt: '2023-03-01' },
        ]
      },
    ]
  },
]

function buildTreeData(items: DepartmentItem[], search: string): TreeDataNode[] {
  function convert(nodes: DepartmentItem[]): TreeDataNode[] {
    const result: TreeDataNode[] = []
    for (const item of nodes) {
      const children = item.children ? convert(item.children) : undefined
      const matchSearch = !search || item.name.toLowerCase().includes(search.toLowerCase())
      const childMatch = children && children.length > 0
      if (matchSearch || childMatch) {
        result.push({
          key: item.id,
          title: (
            <span style={{ color: item.status === 0 ? '#999' : undefined }}>
              {item.name}
              <Text type='secondary' style={{ fontSize: 12, marginLeft: 8 }}>({item.memberCount}人)</Text>
              {item.status === 0 && <Tag color='red' style={{ marginLeft: 4, fontSize: 10 }}>已停用</Tag>}
            </span>
          ),
          children: children && children.length > 0 ? children : undefined,
        })
      }
    }
    return result
  }
  return convert(items)
}

function findDept(nodes: DepartmentItem[], id: number): DepartmentItem | null {
  for (const node of nodes) {
    if (node.id === id) return node
    if (node.children) { const found = findDept(node.children, id); if (found) return found }
  }
  return null
}

function getParentName(nodes: DepartmentItem[], id: number): string {
  for (const node of nodes) {
    if (node.children) {
      for (const child of node.children) {
        if (child.id === id) return node.name
        if (child.children) {
          for (const gchild of child.children) {
            if (gchild.id === id) return child.name
            if (gchild.children) {
              for (const gg of gchild.children) {
                if (gg.id === id) return gchild.name
              }
            }
          }
        }
      }
    }
  }
  return '-'
}

let nextId = 22

export default function DepartmentPage() {
  const [treeData, setTreeData] = useState<DepartmentItem[]>(JSON.parse(JSON.stringify(mockData)))
  const [selectedKey, setSelectedKey] = useState<number | null>(1)
  const [isAdding, setIsAdding] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [form] = Form.useForm()

  const treeNodes = useMemo(() => buildTreeData(treeData, searchText), [treeData, searchText])
  const selectedDept = selectedKey ? findDept(treeData, selectedKey) : null
  const parentName = selectedDept ? getParentName(treeData, selectedDept.id) : '-'

  const handleSelect = (keys: React.Key[]) => {
    if (keys.length > 0) {
      setSelectedKey(keys[0] as number)
      setIsAdding(false)
      const dept = findDept(treeData, keys[0] as number)
      if (dept) {
        form.setFieldsValue({
          name: dept.name, code: dept.code, leader: dept.leader,
          sort: dept.sort, status: dept.status === 1,
        })
      }
    }
  }

  const handleAddChild = () => {
    if (!selectedKey) return message.warning('请先选择上级部门')
    setIsAdding(true)
    form.resetFields()
    form.setFieldsValue({ sort: 1, status: true })
  }

  const handleSave = () => {
    form.validateFields().then(values => {
      const newData = JSON.parse(JSON.stringify(treeData))
      const id = isAdding ? nextId++ : selectedKey!
      const patch = {
        id,
        name: values.name, code: values.code || '', leader: values.leader || '',
        sort: values.sort || 1, status: values.status ? 1 : 0,
        parentId: isAdding ? selectedKey : selectedDept?.parentId ?? null,
        memberCount: isAdding ? 0 : selectedDept?.memberCount,
        ...(isAdding ? { children: [] } : {}),
      } as const

      function upsert(nodes: DepartmentItem[]): DepartmentItem[] {
        return nodes.map(node => {
          if (node.children) node.children = upsert(node.children)
          if (isAdding && node.id === selectedKey) {
            const child: DepartmentItem = { id: patch.id, name: patch.name, parentId: patch.parentId, sort: patch.sort, leader: patch.leader, status: patch.status as 0 | 1, code: patch.code, memberCount: patch.memberCount, createdAt: new Date().toISOString().substring(0, 10) }
            node.children = [...(node.children || []), child]
          }
          return node.id === selectedKey && !isAdding ? { ...node, name: patch.name, code: patch.code, leader: patch.leader, sort: patch.sort, status: patch.status as 0 | 1 } : node
        })
      }

      setTreeData(upsert(newData))
      if (isAdding) { setSelectedKey(id); setIsAdding(false) }
      message.success(isAdding ? '添加成功' : '保存成功')
    })
  }

  const handleDelete = () => {
    function remove(nodes: DepartmentItem[], targetId: number): DepartmentItem[] {
      return nodes.filter(node => node.id !== targetId).map(node => ({
        ...node, children: node.children ? remove(node.children, targetId) : undefined,
      }))
    }
    setTreeData(remove(JSON.parse(JSON.stringify(treeData)), selectedKey!))
    setSelectedKey(1)
    message.success('删除成功')
  }

  return (
    <PageContainer>
      <Row gutter={16}>
        <Col flex='320px'>
          <Card
            title='组织架构'
            size='small'
            extra={<Button type='link' size='small' icon={<PlusOutlined />} onClick={handleAddChild}>添加子部门</Button>}
          >
            <Input
              placeholder='搜索部门...'
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              style={{ marginBottom: 12 }}
              allowClear
            />
            {treeNodes.length > 0 ? (
              <Tree
                defaultExpandAll
                treeData={treeNodes}
                selectedKeys={selectedKey ? [selectedKey] : []}
                onSelect={handleSelect}
                blockNode
              />
            ) : (
              <div style={{ textAlign: 'center', padding: 24, color: '#999' }}>未找到匹配的部门</div>
            )}
          </Card>
        </Col>
        <Col flex='auto'>
          <Card
            title={isAdding ? '新增部门' : '部门详情'}
            size='small'
            extra={
              selectedDept && !isAdding ? (
                <Popconfirm
                  title={selectedDept.children && selectedDept.children.length > 0 ? '该部门下有子部门，确认全部删除?' : '确认删除该部门?'}
                  onConfirm={handleDelete}
                >
                  <Button type='link' danger size='small' icon={<DeleteOutlined />}>删除</Button>
                </Popconfirm>
              ) : null
            }
          >
            {selectedDept && !isAdding ? (
              <Descriptions bordered size='small' column={1} style={{ marginBottom: 16 }}>
                <Descriptions.Item label='部门编码'>{selectedDept.code || '-'}</Descriptions.Item>
                <Descriptions.Item label='上级部门'>{parentName}</Descriptions.Item>
                <Descriptions.Item label='成员数量'>{selectedDept.memberCount || 0} 人</Descriptions.Item>
                <Descriptions.Item label='创建时间'>{selectedDept.createdAt || '-'}</Descriptions.Item>
              </Descriptions>
            ) : null}
            <Form form={form} layout='vertical' style={{ maxWidth: 400 }}>
              <Form.Item name='name' label='部门名称' rules={[{ required: true, message: '请输入部门名称' }]}>
                <Input placeholder='请输入部门名称' />
              </Form.Item>
              <Form.Item name='code' label='部门编码'>
                <Input placeholder='请输入部门编码' disabled={!!(selectedDept && !isAdding)} />
              </Form.Item>
              <Form.Item name='leader' label='负责人'>
                <Input placeholder='请输入负责人姓名' />
              </Form.Item>
              <Form.Item name='sort' label='排序'>
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
              <Form.Item name='status' label='状态' valuePropName='checked'>
                <Switch checkedChildren='启用' unCheckedChildren='禁用' />
              </Form.Item>
              <Form.Item>
                <Space>
                  <Button type='primary' onClick={handleSave}>保存</Button>
                  {isAdding && <Button onClick={() => setIsAdding(false)}>取消</Button>}
                </Space>
              </Form.Item>
            </Form>
          </Card>
        </Col>
      </Row>
    </PageContainer>
  )
}
