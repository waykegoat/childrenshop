export type UserRole = 'user' | 'admin'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
}

export interface Product {
  id: string
  name: string
  price: number
  image: string
  category: string
  sizes: string[]
  description?: string
}

export interface CartItem extends Product {
  quantity: number
  size: string
}

export interface AuthState {
  user: User | null
  token: string | null
}

export interface CartState {
  items: CartItem[]
  total: number
}
