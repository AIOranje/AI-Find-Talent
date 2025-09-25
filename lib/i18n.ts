"use client"

import en from "./i18n/en.json"
import nl from "./i18n/nl.json"

export type Locale = "en" | "nl"

const translations = {
  en,
  nl,
}

export function getTranslations(locale: Locale = "en") {
  return translations[locale] || translations.en
}

export function useTranslations(locale: Locale = "en") {
  return getTranslations(locale)
}
