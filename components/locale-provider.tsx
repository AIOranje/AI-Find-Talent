"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Locale = "en" | "nl"

interface LocaleContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string) => string
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined)

const translations = {
  en: {
    "hero.title": "AI-findtalent.com For Sale – €25,000",
    "hero.subtitle":
      "Premium domain perfect for AI-driven recruitment or HR-tech platforms. Contact us for acquisition.",
    "hero.price": "€25,000",
    "hero.cta": "Contact Us",
    "info.why.title": "Why This Domain?",
    "info.why.description": "Short, memorable, high-value for HR/AI markets.",
    "info.secure.title": "Secure Transfer",
    "info.secure.description": "Escrow.com or Dan.com safe transaction.",
    "info.contact.title": "Contact Details",
    "info.contact.description": "info@aifindtalent.com",
    "contact.title": "Interested? Get In Touch",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.offer": "Your Offer (Optional)",
    "contact.message": "Message",
    "contact.submit": "Send Inquiry",
    "contact.success": "Thank you! We will contact you shortly.",
    "footer.copyright": "©2025 AI FindTalent. All rights reserved.",
  },
  nl: {
    "hero.title": "AI-findtalent.com te koop – €25.000",
    "hero.subtitle":
      "Sterke, internationaal klinkende domeinnaam voor AI-gedreven recruitment en HR-tech. Geïnteresseerd? Neem contact op.",
    "hero.price": "€25.000",
    "hero.cta": "Contact Opnemen",
    "info.why.title": "Waarom Dit Domein?",
    "info.why.description": "Kort, memorabel, hoogwaardige waarde voor HR/AI markten.",
    "info.secure.title": "Veilige Overdracht",
    "info.secure.description": "Escrow.com of Dan.com veilige transactie.",
    "info.contact.title": "Contact Gegevens",
    "info.contact.description": "info@aifindtalent.com",
    "contact.title": "Geïnteresseerd? Neem Contact Op",
    "contact.name": "Naam",
    "contact.email": "E-mail",
    "contact.offer": "Uw Bod (Optioneel)",
    "contact.message": "Bericht",
    "contact.submit": "Verstuur Aanvraag",
    "contact.success": "Bedankt! We nemen binnenkort contact met u op.",
    "footer.copyright": "©2025 AI FindTalent. Alle rechten voorbehouden.",
  },
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en")

  const t = (key: string): string => {
    return translations[locale][key as keyof typeof translations.en] || key
  }

  return <LocaleContext.Provider value={{ locale, setLocale, t }}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (context === undefined) {
    throw new Error("useLocale must be used within a LocaleProvider")
  }
  return context
}
