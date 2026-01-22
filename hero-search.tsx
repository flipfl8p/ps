"use client"

import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export function HeroSearch() {
  return (
    <section className="px-4 py-8 md:py-12">
      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2 text-balance">
        Find the right part, fast.
      </h1>
      <p className="text-muted-foreground mb-6 text-pretty">
        Search for your device and get instant quotes from trusted suppliers.
      </p>
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="What's broken? (e.g. iPhone 14)"
          className="w-full h-14 pl-12 pr-4 text-base bg-card border-border rounded-xl shadow-sm focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>
    </section>
  )
}
