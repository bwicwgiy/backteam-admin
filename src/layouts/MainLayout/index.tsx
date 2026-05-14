import { useState } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { Layout, Menu, Button, Dropdown, Avatar, Space, Drawer, Grid, theme } from 'antd'
import {
  DashboardOutlined,
  UserOutlined,
  TeamOutlined,
  MenuOutlined,
  SettingOutlined,
  ApartmentOutlined,
  HistoryOutlined,
  FolderOutlined,
  NotificationOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from '@ant-design/icons'
import { useAppStore } from '@/stores/useAppStore'
import { useUserStore } from '@/stores/useUserStore'

const { Header, Content, Footer } = Layout
const { useBreakpoint } = Grid

const menuItems = [
  { key: '/dashboard', icon: <DashboardOutlined />, label: '首页' },
  { key: '/user', icon: <UserOutlined />, label: '用户管理' },
  { key: '/role', icon: <TeamOutlined />, label: '角色管理' },
  { key: '/menu', icon: <MenuOutlined />, label: '菜单管理' },
  { key: '/settings', icon: <SettingOutlined />, label: '系统设置' },
  { key: '/department', icon: <ApartmentOutlined />, label: '部门管理' },
  { key: '/operation-log', icon: <HistoryOutlined />, label: '操作日志' },
  { key: '/file', icon: <FolderOutlined />, label: '文件管理' },
  { key: '/announcement', icon: <NotificationOutlined />, label: '通知公告' },
]

function SiderMenu({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { pathname } = useLocation()
  const { collapsed } = useAppStore()
  return (
    <>
      <div
        style={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <span
          style={{
            color: '#fff',
            fontWeight: 700,
            fontSize: collapsed ? 16 : 20,
            whiteSpace: 'nowrap',
          }}
        >
          {collapsed ? 'BA' : 'BackTeam Admin'}
        </span>
      </div>
      <Menu
        theme='dark'
        mode='inline'
        selectedKeys={[pathname]}
        items={menuItems}
        onClick={({ key }) => onNavigate(key)}
      />
    </>
  )
}

export default function MainLayout() {
  const navigate = useNavigate()
  const screens = useBreakpoint()
  const isMobile = !screens.lg
  const { collapsed, toggleCollapsed } = useAppStore()
  const { logout, userInfo } = useUserStore()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { token } = theme.useToken()

  const siderWidth = collapsed ? 80 : 220

  const userMenuItems = [
    { key: 'logout', icon: <LogoutOutlined />, label: '退出登录', danger: true },
  ]

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* Desktop fixed sider */}
      {!isMobile && (
        <Layout.Sider
          trigger={null}
          collapsible
          collapsed={collapsed}
          width={220}
          style={{
            overflow: 'auto',
            height: '100vh',
            position: 'fixed',
            left: 0,
            top: 0,
            bottom: 0,
            zIndex: 10,
          }}
        >
          <SiderMenu onNavigate={(path) => navigate(path)} />
        </Layout.Sider>
      )}

      {/* Mobile drawer */}
      {isMobile && (
        <Drawer
          placement='left'
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          width={220}
          bodyStyle={{ padding: 0, background: '#001529' }}
          headerStyle={{ display: 'none' }}
        >
          <SiderMenu
            onNavigate={(path) => {
              navigate(path)
              setDrawerOpen(false)
            }}
          />
        </Drawer>
      )}

      <Layout style={{ marginLeft: isMobile ? 0 : siderWidth, transition: 'margin-left 0.2s' }}>
        <Header
          style={{
            padding: '0 24px',
            background: token.colorBgContainer,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
            position: 'sticky',
            top: 0,
            zIndex: 9,
          }}
        >
          <Button
            type='text'
            icon={
              isMobile ? (
                <MenuOutlined />
              ) : collapsed ? (
                <MenuUnfoldOutlined />
              ) : (
                <MenuFoldOutlined />
              )
            }
            onClick={() => (isMobile ? setDrawerOpen(true) : toggleCollapsed())}
          />
          <Dropdown
            menu={{
              items: userMenuItems,
              onClick: ({ key }) => {
                if (key === 'logout') {
                  logout()
                  navigate('/login', { replace: true })
                }
              },
            }}
          >
            <Space style={{ cursor: 'pointer' }}>
              <Avatar size='small' icon={<UserOutlined />} />
              <span>{userInfo?.nickname || '管理员'}</span>
            </Space>
          </Dropdown>
        </Header>

        <Content style={{ margin: 24 }}>
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: token.colorBgContainer,
              borderRadius: token.borderRadiusLG,
            }}
          >
            <Outlet />
          </div>
        </Content>

        <Footer style={{ textAlign: 'center', color: '#999' }}>
          BackTeam Admin ©{new Date().getFullYear()} Powered by React + Ant Design
        </Footer>
      </Layout>
    </Layout>
  )
}
