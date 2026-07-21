import api from './axiosInstance'
import type { ApiResponse } from '../types/api'
import type { Cart } from '../types/cart'

export const getCart = () =>
  api.get<ApiResponse<Cart>>('/api/cart')

export const addCartItem = (dto: { productId: number; quantity: number }) =>
  api.post<ApiResponse<Cart>>('/api/cart/items', dto)

export const updateCartItem = (id: number, dto: { quantity: number }) =>
  api.put<ApiResponse<Cart>>(`/api/cart/items/${id}`, dto)

export const removeCartItem = (id: number) =>
  api.delete<ApiResponse<Cart>>(`/api/cart/items/${id}`)
