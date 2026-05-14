import { RouterProvider } from 'react-router-dom'
import { ConfigProvider, App as AntApp, theme } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { useAppStore } from '@/stores/useAppStore'
import { router } from '@/router'

const { darkAlgorithm, defaultAlgorithm } = theme

export default function App() {
  const currentTheme = useAppStore(s => s.theme)

  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        cssVar: {},
        hashed: false,
        algorithm: currentTheme === 'dark' ? darkAlgorithm : defaultAlgorithm,
        token: {
          colorPrimary: '#1677ff',
        },
      }}
    >
      <AntApp>
        <RouterProvider router={router} />
      </AntApp>
    </ConfigProvider>
  )
}
