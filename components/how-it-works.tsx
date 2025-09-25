"use client"

import { Card, CardContent } from "@/components/ui/card"
import { FileText, Link2, BarChart3, Send } from "lucide-react"
import { useTranslations } from "@/lib/i18n"

export function HowItWorks() {
  const t = useTranslations("en")

  const steps = [
    {
      icon: FileText,
      title: t.how_it_works.step1_title,
      description: t.how_it_works.step1_desc,
      number: "01",
    },
    {
      icon: Link2,
      title: t.how_it_works.step2_title,
      description: t.how_it_works.step2_desc,
      number: "02",
    },
    {
      icon: BarChart3,
      title: t.how_it_works.step3_title,
      description: t.how_it_works.step3_desc,
      number: "03",
    },
    {
      icon: Send,
      title: t.how_it_works.step4_title,
      description: t.how_it_works.step4_desc,
      number: "04",
    },
  ]

  return (
    <section className="py-20 sm:py-32">
      <div className="container max-w-screen-xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t.how_it_works.title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">From job description to shortlist in four simple steps</p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="border-border/50 transition-all hover:shadow-lg hover:shadow-primary/5">
                <CardContent className="p-6 text-center">
                  <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <step.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="mb-2 text-2xl font-bold text-primary">{step.number}</div>
                  <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>

              {/* Connection Arrow */}
              {index < steps.length - 1 && (
                <div className="absolute -right-4 top-1/2 hidden -translate-y-1/2 lg:block">
                  <div className="h-0.5 w-8 bg-gradient-to-r from-primary/50 to-secondary/50"></div>
                  <div className="absolute -right-1 -top-1 h-2 w-2 rotate-45 bg-secondary/50"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
