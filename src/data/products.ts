import type { Product } from '@/types'

// Eagerly import all images so their paths resolve through Vite at build time.
const imageModules = import.meta.glob('../assets/images/**/*.{png,svg,jpg,jpeg}', {
  eager: true,
  import: 'default'
}) as Record<string, string>

/** Resolve an image by its path relative to src/assets/images. */
export function img(relativePath: string): string {
  return imageModules[`../assets/images/${relativePath}`] ?? ''
}

export interface Category {
  slug: string
  title: string
}

export const categories: Category[] = [
  { slug: 'all', title: 'Вся коллекция' },
  { slug: 'tshirts', title: 'Футболки' },
  { slug: 'pants', title: 'Брюки' },
  { slug: 'jumpsuits', title: 'Комбинезоны' },
  { slug: 'hats', title: 'Шапки' }
]

const standardSizes = ['2-3', '3-4', '4-5', '5-6', '6-7', '7-8', '8-9', '9-10']

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Футболка Hamra Trees Navy',
    price: 35,
    image: img('7frame/2__1.png'),
    category: 'tshirts',
    sizes: standardSizes
  },
  {
    id: 'p2',
    name: 'Футболка Forest Green',
    price: 32,
    image: img('7frame/2__2.png'),
    category: 'tshirts',
    sizes: standardSizes
  },
  {
    id: 'p3',
    name: 'Футболка Sunrise',
    price: 30,
    image: img('7frame/3__1.png'),
    category: 'tshirts',
    sizes: standardSizes
  },
  {
    id: 'p4',
    name: 'Брюки Adventure Khaki',
    price: 48,
    image: img('7frame/3__2.png'),
    category: 'pants',
    sizes: standardSizes
  },
  {
    id: 'p5',
    name: 'Брюки Cozy Cotton',
    price: 45,
    image: img('7frame/4.png'),
    category: 'pants',
    sizes: standardSizes
  },
  {
    id: 'p6',
    name: 'Комбинезон Playground',
    price: 65,
    image: img('7frame/1.png'),
    category: 'jumpsuits',
    sizes: standardSizes
  },
  {
    id: 'p7',
    name: 'Комбинезон Forest School',
    price: 70,
    image: img('7frame/5.png'),
    category: 'jumpsuits',
    sizes: standardSizes
  },
  {
    id: 'p8',
    name: 'Шапка Little Explorer',
    price: 22,
    image: img('5frame/clothes.png'),
    category: 'hats',
    sizes: ['One Size']
  }
]

export function getProductsByCategory(slug: string): Product[] {
  if (!slug || slug === 'all') return products
  return products.filter((p) => p.category === slug)
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase()
  if (!q) return products
  return products.filter((p) => p.name.toLowerCase().includes(q))
}
