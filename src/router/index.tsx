import { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { Spin } from 'antd'
import MainLayout from '@/layouts/MainLayout'
import LoginLayout from '@/layouts/LoginLayout'
import AuthGuard from '@/components/AuthGuard'

const Login = lazy(() => import('@/pages/Login'))
const Dashboard = lazy(() => import('@/pages/Dashboard'))
const User = lazy(() => import('@/pages/User'))
const Role = lazy(() => import('@/pages/Role'))
const Menu = lazy(() => import('@/pages/Menu'))
const Settings = lazy(() => import('@/pages/Settings'))
const Department = lazy(() => import('@/pages/Department'))
const OperationLog = lazy(() => import('@/pages/OperationLog'))
const File = lazy(() => import('@/pages/File'))
const Announcement = lazy(() => import('@/pages/Announcement'))
const NotFound = lazy(() => import('@/pages/NotFound'))

function LazyLoad({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
          <Spin size='large' />
        </div>
      }
    >
      {children}
    </Suspense>
  )
}

export const router = createBrowserRouter([
  {
    path: '/login',
    element: (
      <LazyLoad>
        <LoginLayout />
      </LazyLoad>
    ),
    children: [{ index: true, element: <Login /> }],
  },
  {
    path: '/',
    element: (
      <AuthGuard>
        <MainLayout />
      </AuthGuard>
    ),
    children: [
      { index: true, element: <Navigate to='/dashboard' replace /> },
      { path: 'dashboard', element: <LazyLoad><Dashboard /></LazyLoad> },
      { path: 'user', element: <LazyLoad><User /></LazyLoad> },
      { path: 'role', element: <LazyLoad><Role /></LazyLoad> },
      { path: 'menu', element: <LazyLoad><Menu /></LazyLoad> },
      { path: 'settings', element: <LazyLoad><Settings /></LazyLoad> },
      { path: 'department', element: <LazyLoad><Department /></LazyLoad> },
      { path: 'operation-log', element: <LazyLoad><OperationLog /></LazyLoad> },
      { path: 'file', element: <LazyLoad><File /></LazyLoad> },
      { path: 'announcement', element: <LazyLoad><Announcement /></LazyLoad> },
    ],
  },
  {
    path: '*',
    element: <LazyLoad><NotFound /></LazyLoad>,
  },
])
