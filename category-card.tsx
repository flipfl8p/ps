import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface CategoryCardProps {
  name: string
  partCount: number
  slug: string
}

export function CategoryCard({ name, partCount, slug }: CategoryCardProps) {
  return (
    <div className="group relative rounded-2xl border border-border/50 bg-background/60 backdrop-blur-md p-6 transition-all duration-300 hover:shadow-lg hover:shadow-foreground/5 hover:border-border">
      <div className="flex flex-col gap-4">
        <div className="space-y-1">
          <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
            {name}
          </h3>
          <p className="text-sm text-muted-foreground">
            {partCount.toLocaleString()} {partCount === 1 ? "part" : "parts"}
          </p>
        </div>
        <Link
          href={`/category/${slug}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          View parts
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  )
}
