export interface Product {
  sku: string
  name: string
  price: number
  category: string
  imageUrl: string
  details: string
  specs: Record<string, string>
  warranty: string
  relatedProducts: RelatedProduct[]
}

export interface RelatedProduct {
  sku: string
  name: string
  price: number
  imageUrl: string
}
