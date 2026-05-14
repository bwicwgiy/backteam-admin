import request from './request'
import type { LoginParams, LoginResult, ApiResponse } from '@/types'

export function login(data: LoginParams): Promise<ApiResponse<LoginResult>> {
  return request.post('/login', data)
}

export function getCurrentUser(): Promise<ApiResponse<LoginResult>> {
  return request.get('/user/current')
}
