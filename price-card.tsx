import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function PriceCard() {
  return (
    <Card className="border-border bg-card">
      <CardContent className="p-6 space-y-6">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground uppercase tracking-wide">Starting at</p>
          <p className="text-4xl md:text-5xl font-bold text-foreground">
            From $49.99
          </p>
        </div>

        <div className="space-y-3">
          <Button 
            size="lg" 
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-semibold h-14"
          >
            Buy on Amazon
          </Button>
          <Button 
            variant="secondary" 
            size="lg" 
            className="w-full h-12"
          >
            Fix-it for me
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
