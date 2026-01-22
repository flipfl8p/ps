import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ShoppingCart, Wrench, Shield, Check } from 'lucide-react'
import type { RelatedProduct } from '@/lib/product-types'

interface ProductSidebarProps {
  price: number
  warranty: string
  relatedProducts: RelatedProduct[]
}

export function ProductSidebar({ price, warranty, relatedProducts }: ProductSidebarProps) {
  return (
    <aside className="lg:sticky lg:top-6 space-y-4">
      {/* Price & Actions Card */}
      <div className="rounded-xl bg-background/80 backdrop-blur-xl border border-border/40 shadow-sm p-5">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-2xl font-semibold text-foreground">
            ${price.toFixed(2)}
          </span>
          <span className="text-xs text-muted-foreground">USD</span>
        </div>
        <p className="text-xs text-emerald-600 font-medium mb-4">In Stock</p>

        <div className="space-y-2.5">
          <Button 
            size="default" 
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium"
          >
            <ShoppingCart className="size-4" />
            Buy Part
          </Button>
          <Button 
            size="default" 
            variant="outline"
            className="w-full border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-medium bg-transparent"
          >
            <Wrench className="size-4" />
            Get Repaired
          </Button>
        </div>

        <div className="mt-4 pt-4 border-t border-border/50">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="size-4 text-emerald-600" />
            <span>{warranty}</span>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="rounded-xl bg-background/80 backdrop-blur-xl border border-border/40 shadow-sm p-5">
        <ul className="space-y-2.5 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <Check className="size-4 text-emerald-600" />
            Free shipping over $50
          </li>
          <li className="flex items-center gap-2">
            <Check className="size-4 text-emerald-600" />
            30-day returns
          </li>
          <li className="flex items-center gap-2">
            <Check className="size-4 text-emerald-600" />
            Expert support
          </li>
        </ul>
      </div>

      {/* Cross-sell Section */}
      {relatedProducts.length > 0 && (
        <div className="rounded-xl bg-background/80 backdrop-blur-xl border border-border/40 shadow-sm p-5">
          <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3">
            People Also Viewed
          </h3>

          <div className="space-y-3">
            {relatedProducts.map((product) => (
              <Link
                key={product.sku}
                href={`/product/${product.sku}`}
                className="flex gap-3 group"
              >
                <div className="relative w-12 h-12 rounded-md overflow-hidden shrink-0 bg-muted/30">
                  <Image
                    src={product.imageUrl || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground group-hover:text-emerald-600 truncate transition-colors">
                    {product.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </aside>
  )
}
