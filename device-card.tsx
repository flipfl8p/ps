"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function DeviceCard() {
  const router = useRouter()
  return (
    <section className="px-4 pb-8">
      <h2 className="text-lg font-semibold text-foreground mb-4">
        Popular Repairs
      </h2>
      <Card className="overflow-hidden border border-border bg-card">
        <div className="relative aspect-[4/3] bg-muted">
          <Image
            src="/iphone-14.jpg"
            alt="iPhone 14 with cracked screen"
            fill
            className="object-cover"
            priority
          />
        </div>
        <CardContent className="p-4">
          <h3 className="text-xl font-semibold text-card-foreground mb-1">
            Screen Replacement
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            iPhone 14 • OEM Quality Parts Available
          </p>
          <Button 
            onClick={() => router.push('/product/661-41478')}
            className="w-full h-12 text-base font-medium"
          >
            Get part + quotes
          </Button>
        </CardContent>
      </Card>
    </section>
  )
}
