import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PricingHero } from "@/components/pricing/pricing-hero"
import { PricingTable } from "@/components/pricing/pricing-table"
import { PricingFaq } from "@/components/pricing/pricing-faq"
import { CtaBand } from "@/components/cta-band"
import { SalesPopup } from "@/components/sales-popup"

export const metadata = {
  title: "Pricing - AI FindTalent",
  description: "Simple, transparent pricing for teams of all sizes. Start free and scale as you grow.",
}

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <PricingHero />
        <PricingTable />
        <PricingFaq />
        <CtaBand />
      </main>
      <Footer />
      <SalesPopup />
    </div>
  )
}
