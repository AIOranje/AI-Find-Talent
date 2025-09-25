"use client"

import { Button } from "@/components/ui/button"
import { useLocale } from "@/components/locale-provider"
import { Globe } from "lucide-react"

export function DomainNavbar() {
  const { locale, setLocale } = useLocale()

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="160" height="24" viewBox="0 0 160 24" className="text-primary">
            <g fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="6" />
              <path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M17 17l3 3M5 19l3-3M17 7l3-3" />
            </g>
            <text x="30" y="17" fontFamily="Inter" fontSize="16" fill="currentColor">
              AI FindTalent
            </text>
          </svg>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocale(locale === "en" ? "nl" : "en")}
            className="flex items-center space-x-1"
          >
            <Globe className="h-4 w-4" />
            <span>{locale === "en" ? "NL" : "EN"}</span>
          </Button>
        </div>
      </div>
    </nav>
  )
}
