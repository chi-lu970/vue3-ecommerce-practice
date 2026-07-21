export interface Product {
  id: number
  name: string
  description: string | null
  price: number
  stock: number
  imageUrl: string | null
  categoryId: number
  categoryName: string
}

export interface ProductDto {
  name: string
  description: string
  price: number
  stock: number
  imageUrl: string
  categoryId: number
}
