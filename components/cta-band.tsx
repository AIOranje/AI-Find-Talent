"use client"
import { useTranslations } from "@/lib/i18n"

export function CtaBand() {
  const t = useTranslations("en")

  return (
    <section className="bg-gradient-to-r from-primary to-secondary py-20 text-primary-foreground">
      <div className="container max-w-screen-xl text-center">
        <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">{t.cta.title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90">
          Join hundreds of companies already using AI to transform their hiring process.
        </p>
      </div>
    </section>
  )
}
