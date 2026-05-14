import { create } from 'zustand'
import type { UserInfo } from '@/types'
import { getToken, setToken, setUserInfo, removeUserInfo, clearAuth } from '@/utils/auth'

interface UserState {
  token: string | null
  userInfo: UserInfo | null
  setAuth: (token: string, userInfo: UserInfo) => void
  logout: () => void
}

export const useUserStore = create<UserState>((set) => ({
  token: getToken(),
  userInfo: null,
  setAuth: (token, userInfo) => {
    setToken(token)
    setUserInfo(userInfo)
    set({ token, userInfo })
  },
  logout: () => {
    clearAuth()
    set({ token: null, userInfo: null })
  },
}))
