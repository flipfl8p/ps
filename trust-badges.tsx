import { Truck, RotateCcw, PackageCheck } from "lucide-react"

const badges = [
  {
    icon: Truck,
    label: "Fast shipping",
  },
  {
    icon: RotateCcw,
    label: "30-day returns",
  },
  {
    icon: PackageCheck,
    label: "In stock",
  },
]

export function TrustBadges() {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
      {badges.map((badge) => (
        <div
          key={badge.label}
          className="flex items-center gap-2 text-muted-foreground"
        >
          <badge.icon className="h-5 w-5 text-primary" aria-hidden="true" />
          <span className="text-sm font-medium">{badge.label}</span>
        </div>
      ))}
    </div>
  )
}
