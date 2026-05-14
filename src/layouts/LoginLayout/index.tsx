import { Outlet } from 'react-router-dom'
import { Layout } from 'antd'
import styles from './index.module.css'

export default function LoginLayout() {
  return (
    <Layout className={styles.container}>
      <div className={styles.card}>
        <div className={styles.brand}>
          <h1>BackTeam Admin</h1>
          <p>企业级后台管理系统</p>
        </div>
        <Outlet />
      </div>
    </Layout>
  )
}
