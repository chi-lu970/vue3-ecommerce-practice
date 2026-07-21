export interface OrderItem {
  id: number
  productId: number
  productName: string
  unitPrice: number
  quantity: number
  subtotal: number
}

export interface Order {
  id: number
  createdAt: string
  totalAmount: number
  status: 'Pending' | 'Paid' | 'Shipped' | 'Completed' | 'Cancelled'
  items: OrderItem[]
}
