import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, X } from "lucide-react"

export function ComparisonTable() {
  const comparisons = [
    {
      feature: "Time to shortlist",
      manual: "2-3 weeks",
      aiTalent: "<48 hours",
      manualIcon: X,
      aiIcon: Check,
    },
    {
      feature: "Candidate quality",
      manual: "Inconsistent",
      aiTalent: "Consistently high",
      manualIcon: X,
      aiIcon: Check,
    },
    {
      feature: "Sourcing coverage",
      manual: "Limited channels",
      aiTalent: "Multi-source aggregation",
      manualIcon: X,
      aiIcon: Check,
    },
    {
      feature: "Bias reduction",
      manual: "Human bias present",
      aiTalent: "Structured, bias-aware",
      manualIcon: X,
      aiIcon: Check,
    },
    {
      feature: "Outreach personalization",
      manual: "Generic templates",
      aiTalent: "AI-personalized",
      manualIcon: X,
      aiIcon: Check,
    },
    {
      feature: "Scalability",
      manual: "Linear with headcount",
      aiTalent: "Exponential scaling",
      manualIcon: X,
      aiIcon: Check,
    },
    {
      feature: "Cost per hire",
      manual: "High & increasing",
      aiTalent: "Reduced by 60%+",
      manualIcon: X,
      aiIcon: Check,
    },
  ]

  return (
    <section className="bg-muted/30 py-20 sm:py-32">
      <div className="container max-w-screen-xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Manual vs. AI FindTalent
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">See the difference AI makes in your recruitment process</p>
        </div>

        <div className="mx-auto mt-16 max-w-4xl">
          <Card className="border-border/50">
            <CardHeader>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div></div>
                <CardTitle className="text-lg text-muted-foreground">Manual Process</CardTitle>
                <CardTitle className="text-lg text-primary">AI FindTalent</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {comparisons.map((comparison, index) => (
                <div key={index} className="grid grid-cols-3 gap-4 border-t border-border/50 p-6">
                  <div className="font-medium text-foreground">{comparison.feature}</div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <comparison.manualIcon className="h-4 w-4 text-destructive" />
                    {comparison.manual}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <comparison.aiIcon className="h-4 w-4 text-primary" />
                    {comparison.aiTalent}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
