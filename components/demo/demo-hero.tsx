import { Badge } from "@/components/ui/badge"
import { Clock, Users, Zap } from "lucide-react"

export function DemoHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 sm:py-32">
      <div className="container relative z-10 max-w-screen-xl">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-8 px-4 py-2">
            <Zap className="mr-2 h-4 w-4" />
            Live Demo
          </Badge>

          <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            See AI FindTalent <span className="text-primary">in action</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
            Book a personalized demo and discover how AI FindTalent can transform your recruitment process. See real
            results with your actual job requirements.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex flex-col items-center gap-2">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <div className="text-sm font-medium text-foreground">30 minutes</div>
              <div className="text-xs text-muted-foreground">Personalized walkthrough</div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                <Users className="h-6 w-6 text-secondary" />
              </div>
              <div className="text-sm font-medium text-foreground">Your use case</div>
              <div className="text-xs text-muted-foreground">Tailored to your needs</div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <Zap className="h-6 w-6 text-accent" />
              </div>
              <div className="text-sm font-medium text-foreground">Live results</div>
              <div className="text-xs text-muted-foreground">See real candidate matches</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
