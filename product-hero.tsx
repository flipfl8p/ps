import Image from 'next/image'
import { Package, Tag } from 'lucide-react'

interface ProductHeroProps {
  name: string
  sku: string
  imageUrl: string
  category: string
}

export function ProductHero({ name, sku, imageUrl, category }: ProductHeroProps) {
  return (
    <section className="rounded-2xl bg-background/80 backdrop-blur-xl border border-border/40 shadow-sm overflow-hidden">
      <div className="flex flex-col md:flex-row">
        {/* Image Section */}
        <div className="md:w-[400px] shrink-0 p-6 flex items-center justify-center bg-muted/20">
          <div className="relative w-full max-w-[400px] aspect-[4/3] rounded-lg overflow-hidden bg-background">
            <Image
              src={imageUrl || "/placeholder.svg"}
              alt={name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 400px"
              priority
            />
          </div>
        </div>

        {/* Content Section */}
        <div className="flex-1 p-6 md:p-8 flex flex-col justify-center">
          <div className="space-y-3">
            <h1 className="text-2xl md:text-3xl font-semibold text-foreground text-balance leading-tight">
              {name}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted/50">
                <Package className="size-3.5" />
                {sku}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted/50">
                <Tag className="size-3.5" />
                {category}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
