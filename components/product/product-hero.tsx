import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowRight, Play } from "lucide-react"

export function ProductHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 sm:py-32">
      <div className="container relative z-10 max-w-screen-xl">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-8 px-4 py-2">
            Product Overview
          </Badge>

          <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            From job spec to shortlist — <span className="text-primary">step by step</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
            See exactly how AI FindTalent transforms your recruitment process with intelligent sourcing, smart ranking,
            and personalized outreach that delivers results.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg" className="text-base">
              <Link href="/demo">
                Book a Demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="text-base bg-transparent">
              <Play className="mr-2 h-4 w-4" />
              Watch Overview
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
