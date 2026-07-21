import api from './axiosInstance'
import type { ApiResponse } from '../types/api'
import type { Category } from '../types/category'

export const getCategories = () =>
  api.get<ApiResponse<Category[]>>('/api/categories')
