import api from './axiosInstance'
import type { ApiResponse } from '../types/api'
import type { Product, ProductDto } from '../types/product'

export const getProducts = (params?: { pageNumber?: number; pageSize?: number; categoryId?: number }) =>
  api.get<ApiResponse<Product[]>>('/api/products', { params })

export const getProduct = (id: number) =>
  api.get<ApiResponse<Product>>(`/api/products/${id}`)

export const createProduct = (dto: ProductDto) =>
  api.post<ApiResponse<Product>>('/api/products', dto)

export const updateProduct = (id: number, dto: ProductDto) =>
  api.put<ApiResponse<Product>>(`/api/products/${id}`, dto)

export const deleteProduct = (id: number) =>
  api.delete<ApiResponse<{ message: string }>>(`/api/products/${id}`)
