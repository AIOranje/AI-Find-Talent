import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Target, MessageSquare, Users, Database, Shield } from "lucide-react"

export function ProductFeatures() {
  const features = [
    {
      icon: Search,
      title: "AI Sourcing",
      description: "Intelligent candidate discovery across multiple channels",
      details: [
        "Multi-source candidate aggregation",
        "Policy-compliant data collection",
        "Private talent pool integration",
        "Real-time candidate enrichment",
      ],
      badge: "Core Feature",
    },
    {
      icon: Target,
      title: "Smart Matching",
      description: "Multi-factor scoring that goes beyond keywords",
      details: [
        "Skills and experience analysis",
        "Cultural fit assessment",
        "Career trajectory evaluation",
        "Intent signal detection",
      ],
      badge: "AI Powered",
    },
    {
      icon: MessageSquare,
      title: "Automated Outreach",
      description: "Personalized communication at scale",
      details: ["Brand voice customization", "A/B testing capabilities", "Response tracking", "Follow-up sequences"],
      badge: "High Impact",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Streamlined workflow for hiring teams",
      details: ["Role-based permissions", "Candidate feedback loops", "Interview scheduling", "Decision tracking"],
      badge: "Team Feature",
    },
    {
      icon: Database,
      title: "ATS Integration",
      description: "Seamless connection with your existing tools",
      details: ["CSV import/export", "API connectivity", "Data synchronization", "Custom field mapping"],
      badge: "Integration",
    },
    {
      icon: Shield,
      title: "Compliance & Security",
      description: "Enterprise-grade data protection",
      details: ["GDPR compliance", "Data residency options", "Audit logging", "Access controls"],
      badge: "Enterprise",
    },
  ]

  return (
    <section className="py-20 sm:py-32">
      <div className="container max-w-screen-xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Complete recruitment platform
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Every tool you need to transform your hiring process, powered by advanced AI
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-2">
          {features.map((feature, index) => (
            <Card key={index} className="border-border/50 transition-all hover:shadow-lg hover:shadow-primary/5">
              <CardContent className="p-8">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl font-semibold text-foreground">{feature.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {feature.badge}
                  </Badge>
                </div>

                <ul className="mt-6 space-y-2">
                  {feature.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                      {detail}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
