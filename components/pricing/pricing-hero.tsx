import { Badge } from "@/components/ui/badge"

export function PricingHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 sm:py-32">
      <div className="container relative z-10 max-w-screen-xl">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-8 px-4 py-2">
            Transparent Pricing
          </Badge>

          <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Simple pricing for <span className="text-primary">every team</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
            Start free and scale as you grow. No hidden fees, no surprises. Cancel anytime with full data export.
          </p>
        </div>
      </div>
    </section>
  )
}
