import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Clock, Video } from "lucide-react"

export function CalendarEmbed() {
  return (
    <div className="space-y-6">
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="font-heading text-2xl text-foreground">What to Expect</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
              <Clock className="h-4 w-4 text-primary" />
            </div>
            <div>
              <div className="font-medium text-foreground">30-minute session</div>
              <div className="text-sm text-muted-foreground">
                Focused walkthrough tailored to your specific use case
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/10 flex-shrink-0">
              <Video className="h-4 w-4 text-secondary" />
            </div>
            <div>
              <div className="font-medium text-foreground">Live demonstration</div>
              <div className="text-sm text-muted-foreground">
                See AI FindTalent in action with real candidate matching
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 flex-shrink-0">
              <Calendar className="h-4 w-4 text-accent" />
            </div>
            <div>
              <div className="font-medium text-foreground">Q&A session</div>
              <div className="text-sm text-muted-foreground">
                Get answers to your specific questions and requirements
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Calendar Placeholder */}
      <Card className="border-border/50">
        <CardContent className="p-0">
          <div className="aspect-square bg-gradient-to-br from-muted/50 to-muted/20 rounded-lg flex items-center justify-center">
            <div className="text-center space-y-2">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto" />
              <div className="text-sm font-medium text-foreground">Calendar Integration</div>
              <div className="text-xs text-muted-foreground max-w-xs">
                Calendar booking will be available here once you submit the form above
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
