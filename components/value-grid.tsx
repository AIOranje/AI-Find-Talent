"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Brain, Target, MessageSquare, Database, Users, Shield } from "lucide-react"
import { useTranslations } from "@/lib/i18n"

export function ValueGrid() {
  const t = useTranslations("en")

  const values = [
    {
      icon: Brain,
      title: t.value.sourcing_title,
      description: t.value.sourcing_desc,
    },
    {
      icon: Target,
      title: t.value.ranking_title,
      description: t.value.ranking_desc,
    },
    {
      icon: MessageSquare,
      title: t.value.outreach_title,
      description: t.value.outreach_desc,
    },
    {
      icon: Database,
      title: t.value.ats_title,
      description: t.value.ats_desc,
    },
    {
      icon: Users,
      title: t.value.diversity_title,
      description: t.value.diversity_desc,
    },
    {
      icon: Shield,
      title: t.value.compliance_title,
      description: t.value.compliance_desc,
    },
  ]

  return (
    <section className="py-20 sm:py-32">
      <div className="container max-w-screen-xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything you need to hire smarter
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Comprehensive AI-powered tools that transform your recruitment process from start to finish.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => (
            <Card
              key={index}
              className="relative overflow-hidden border-border/50 transition-all hover:shadow-lg hover:shadow-primary/5"
            >
              <CardContent className="p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
