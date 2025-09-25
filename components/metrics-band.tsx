"use client"

import { useTranslations } from "@/lib/i18n"

export function MetricsBand() {
  const t = useTranslations("en")

  const metrics = [{ value: t.metrics.one }, { value: t.metrics.two }, { value: t.metrics.three }]

  return (
    <section className="bg-primary py-16 text-primary-foreground">
      <div className="container max-w-screen-xl">
        <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-3">
          {metrics.map((metric, index) => (
            <div key={index} className="space-y-2">
              <div className="text-2xl font-bold sm:text-3xl">{metric.value}</div>
              <div className="text-sm text-primary-foreground/80" aria-describedby="metrics-disclaimer">
                Results may vary based on implementation
              </div>
            </div>
          ))}
        </div>
        <div id="metrics-disclaimer" className="mt-8 text-center text-xs text-primary-foreground/60">
          * Metrics based on customer case studies and may vary depending on specific use cases and implementation.
        </div>
      </div>
    </section>
  )
}
