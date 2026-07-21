import api from './axiosInstance'
import type { ApiResponse } from '../types/api'
import type { Order } from '../types/order'

export const createOrder = () =>
  api.post<ApiResponse<Order>>('/api/orders')

export const getOrders = () =>
  api.get<ApiResponse<Order[]>>('/api/orders')

export const getOrder = (id: number) =>
  api.get<ApiResponse<Order>>(`/api/orders/${id}`)
