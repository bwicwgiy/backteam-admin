import { useLocation, useNavigate, matchPath } from 'react-router-dom'
import { Breadcrumb, Typography } from 'antd'

const routeTitleMap: Record<string, string> = {
  '/dashboard': '首页',
  '/user': '用户管理',
  '/role': '角色管理',
  '/menu': '菜单管理',
  '/settings': '系统设置',
  '/department': '部门管理',
  '/operation-log': '操作日志',
  '/file': '文件管理',
  '/announcement': '通知公告',
}

export default function PageContainer({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()

  const segments = pathname.split('/').filter(Boolean)
  const items = segments.map((seg, index) => {
    const fullPath = '/' + segments.slice(0, index + 1).join('/')
    return { title: routeTitleMap[fullPath] || seg }
  })

  const pageTitle = routeTitleMap[pathname] || ''

  return (
    <div>
      <Breadcrumb style={{ marginBottom: 16 }} items={items.map(item => ({ title: item.title }))} />
      {pageTitle && (
        <Typography.Title level={4} style={{ marginBottom: 24 }}>
          {pageTitle}
        </Typography.Title>
      )}
      {children}
    </div>
  )
}
