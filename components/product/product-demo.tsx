import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"

export function ProductDemo() {
  return (
    <section className="py-20 sm:py-32">
      <div className="container max-w-screen-xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            See it in action
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Watch how AI FindTalent transforms a job description into a qualified shortlist
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-4xl">
          <Card className="border-border/50 overflow-hidden">
            <CardContent className="p-0">
              <div className="relative aspect-video bg-gradient-to-br from-primary/10 to-secondary/10">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button size="lg" className="h-16 w-16 rounded-full">
                    <Play className="h-6 w-6" />
                  </Button>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="rounded-lg bg-background/90 p-4 backdrop-blur">
                    <div className="text-sm font-medium text-foreground">Product Demo</div>
                    <div className="text-xs text-muted-foreground">
                      See how we turn a Senior Developer job posting into 5 qualified candidates in under 2 minutes
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
