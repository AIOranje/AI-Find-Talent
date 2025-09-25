"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useTranslations } from "@/lib/i18n"

export function SocialProof() {
  const t = useTranslations("en")

  const testimonials = [
    {
      quote: t.social_proof.quote1,
      author: t.social_proof.author1,
      role: t.social_proof.role1,
      initials: "SC",
    },
    {
      quote: t.social_proof.quote2,
      author: t.social_proof.author2,
      role: t.social_proof.role2,
      initials: "MJ",
    },
    {
      quote: t.social_proof.quote3,
      author: t.social_proof.author3,
      role: t.social_proof.role3,
      initials: "ER",
    },
  ]

  const companies = ["Company A", "Company B", "Company C", "Company D", "Company E", "Company F"]

  return (
    <section className="bg-muted/30 py-20 sm:py-32">
      <div className="container max-w-screen-xl">
        {/* Logo Cloud */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t.social_proof.title}
          </h2>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {companies.map((company, index) => (
            <div key={index} className="flex items-center justify-center">
              <div className="rounded-lg bg-card px-4 py-2 text-sm font-medium text-muted-foreground border">
                {company}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mx-auto mt-20 grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border/50">
              <CardContent className="p-6">
                <blockquote className="text-sm leading-relaxed text-foreground">"{testimonial.quote}"</blockquote>
                <div className="mt-6 flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary/10 text-primary font-medium">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium text-foreground">{testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
