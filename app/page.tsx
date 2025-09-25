import { Hero } from "@/components/hero"
import { ValueGrid } from "@/components/value-grid"
import { SocialProof } from "@/components/social-proof"
import { HowItWorks } from "@/components/how-it-works"
import { MetricsBand } from "@/components/metrics-band"
import { SecuritySection } from "@/components/security-section"
import { CtaBand } from "@/components/cta-band"
import { SalesPopup } from "@/components/sales-popup"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <Hero />
        <ValueGrid />
        <SocialProof />
        <HowItWorks />
        <MetricsBand />
        <SecuritySection />
        <CtaBand />
      </main>
      <SalesPopup />
    </div>
  )
}
