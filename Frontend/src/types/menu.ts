export type AppView = 'home' | 'menu' | 'detail' | 'cart' | 'checkout' | 'tracking'

export type FulfillmentMethod = 'pickup' | 'delivery'
export type PaymentMethod = 'cash' | 'card' | 'momo'

export type MenuCategory = {
  id: string
  name: string
  description: string
  icon: string
}

export type ProductOption = {
  id: string
  label: string
  priceDelta: number
}

export type ProductOptionGroup = {
  id: string
  label: string
  type: 'single' | 'multiple'
  required?: boolean
  options: ProductOption[]
}

export type Review = {
  quote: string
  author: string
}

export type ProcessStep = {
  id: string
  title: string
  description: string
}

export type MenuItem = {
  id: string
  name: string
  categoryId: string
  description: string
  longDescription: string
  price: number
  tag: string
  prepTime: string
  imageSrc?: string
  imageLabel: string
  featured?: boolean
  isAvailable: boolean
  isNew?: boolean
  optionGroups: ProductOptionGroup[]
}

export type ComboItem = {
  id: string
  label: string
  title: string
  description: string
  occasion: string
  savingText: string
  price: number
  imageSrc: string
  imageAlt: string
  serves: string
  prepTime: string
  fulfillmentNote: string
  includes: string[]
  highlights?: string[]
  bestFor?: string
  ctaLabel?: string
  featured?: boolean
  emphasis?: 'hero' | 'standard'
}

export type SelectedOption = {
  groupId: string
  optionId: string
  label: string
  priceDelta: number
}

export type CartItem = {
  id: string
  menuItemId: string
  name: string
  quantity: number
  unitPrice: number
  totalPrice: number
  prepTime: string
  imageSrc?: string
  imageLabel: string
  selectedOptions: SelectedOption[]
}

export type CheckoutFormValues = {
  customerName: string
  phone: string
  fulfillmentMethod: FulfillmentMethod
  address: string
  timeSlot: string
  paymentMethod: PaymentMethod
  note: string
}

export type CheckoutErrors = Partial<Record<keyof CheckoutFormValues, string>>

export type OrderStatus = 'received' | 'preparing' | 'ready' | 'completed'

export type OrderTimelineStep = {
  key: OrderStatus
  title: string
  description: string
}

export type OrderSummary = {
  orderCode: string
  status: OrderStatus
  customerName: string
  phone: string
  fulfillmentMethod: FulfillmentMethod
  address?: string
  timeSlot: string
  paymentMethod: PaymentMethod
  note?: string
  subtotal: number
  serviceFee: number
  total: number
  items: CartItem[]
}
