"use client"

import { useLocale } from "@/components/locale-provider"

export function DomainFooter() {
  const { t } = useLocale()

  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-sm text-muted-foreground">{t("footer.copyright")}</div>
      </div>
    </footer>
  )
}
