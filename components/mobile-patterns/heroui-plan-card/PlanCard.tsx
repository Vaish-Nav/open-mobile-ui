// PlanCard — a subscription card for mobile paywalls, built from HeroUI v3 (Apache-2.0).
import { Button, Card, Chip } from "@heroui/react"
import { Check } from "lucide-react"

export interface PlanCardProps {
  name: string
  price: string
  period?: string
  features: string[]
  badge?: string
  cta?: string
}

export function PlanCard({ name, price, period = "/ month", features, badge, cta = "Start free trial" }: PlanCardProps) {
  return (
    <Card className="w-full">
      <Card.Header>
        <div className="flex items-center justify-between">
          <Card.Title>{name}</Card.Title>
          {badge && <Chip color="accent" variant="soft">{badge}</Chip>}
        </div>
        <Card.Description>Cancel any time.</Card.Description>
      </Card.Header>
      <Card.Content className="space-y-3">
        <p className="text-4xl font-semibold">{price} <span className="text-sm font-normal opacity-60">{period}</span></p>
        <ul className="space-y-2 text-sm">
          {features.map((f) => (
            <li key={f} className="flex items-center gap-2"><Check className="size-4 text-emerald-500" /> {f}</li>
          ))}
        </ul>
      </Card.Content>
      <Card.Footer>
        <Button fullWidth size="lg">{cta}</Button>
      </Card.Footer>
    </Card>
  )
}
