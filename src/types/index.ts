export interface UserInfo {
  id: number
  username: string
  nickname: string
  avatar?: string
  gender?: '男' | '女'
  email?: string
  phone?: string
  department?: string
  employeeNo?: string
  role: string
  status: 0 | 1
  createdAt: string
  lastLoginTime?: string
}

export interface LoginParams {
  username: string
  password: string
  remember?: boolean
}

export interface LoginResult {
  token: string
  userInfo: UserInfo
}

export interface MenuItem {
  id: number
  name: string
  path: string
  icon?: string
  parentId: number | null
  sort: number
  hidden: boolean
  type?: 'directory' | 'menu' | 'button'
  permission?: string
  children?: MenuItem[]
}

export interface RoleItem {
  id: number
  name: string
  code: string
  description: string
  menuIds: number[]
  status: 0 | 1
  userCount?: number
  createdAt?: string
}

export interface ApiResponse<T = unknown> {
  code: number
  data: T
  message: string
}

export interface PageParams {
  page: number
  pageSize: number
}

export interface PageResult<T> {
  list: T[]
  total: number
}

export interface DepartmentItem {
  id: number
  name: string
  parentId: number | null
  sort: number
  leader: string
  status: 0 | 1
  code?: string
  memberCount?: number
  createdAt?: string
  children?: DepartmentItem[]
}

export interface OperationLogItem {
  id: number
  operator: string
  action: string
  module: string
  detail: string
  ip: string
  time: string
  status?: 0 | 1
  duration?: number
}

export interface FileItem {
  id: number
  name: string
  type: string
  size: number
  url: string
  uploadTime: string
  category?: string
  uploader?: string
}

export interface AnnouncementItem {
  id: number
  title: string
  type: '通知' | '公告' | '警告'
  status: '草稿' | '已发布' | '已归档'
  publisher: string
  publishTime: string
  content: string
  pinned?: boolean
  targetType?: 'all' | 'department' | 'role'
  targetIds?: number[]
  readCount?: number
  expireTime?: string
}
