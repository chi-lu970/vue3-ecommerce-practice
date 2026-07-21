import api from './axiosInstance'
import type { ApiResponse } from '../types/api'
import type { AuthResponse, LoginDto, RegisterDto } from '../types/auth'

export const login = (dto: LoginDto) =>
  api.post<ApiResponse<AuthResponse>>('/api/auth/login', dto)

export const register = (dto: RegisterDto) =>
  api.post<ApiResponse<AuthResponse>>('/api/auth/register', dto)
