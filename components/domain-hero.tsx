"use client"

import { Button } from "@/components/ui/button"
import { useLocale } from "@/components/locale-provider"
import { motion } from "framer-motion"

export function DomainHero() {
  const { t } = useLocale()

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  const openSedoListing = () => {
    window.open("https://sedo.com/search/?keyword=aifindtalent.com", "_blank", "noopener,noreferrer")
  }

  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-background to-muted/20">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">{t("hero.title")}</h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty max-w-3xl mx-auto">
            {t("hero.subtitle")}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <div className="text-3xl md:text-4xl font-bold text-primary">{t("hero.price")}</div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
            <Button size="lg" onClick={openSedoListing} className="px-8 py-3 text-lg bg-primary hover:bg-primary/90">
              {t("hero.sedoCta")}
            </Button>
            <Button size="lg" variant="outline" onClick={scrollToContact} className="px-8 py-3 text-lg bg-transparent">
              {t("hero.contactCta")}
            </Button>
          </div>

          <p className="text-sm text-muted-foreground">{t("hero.sedoNote")}</p>
        </motion.div>
      </div>
    </section>
  )
}
