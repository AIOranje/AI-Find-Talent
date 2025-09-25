import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FaqHero } from "@/components/faq/faq-hero"
import { FaqSection } from "@/components/faq/faq-section"
import { CtaBand } from "@/components/cta-band"

export const metadata = {
  title: "FAQ - AI FindTalent",
  description: "Frequently asked questions about AI FindTalent's recruitment platform and services.",
}

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <FaqHero />
        <FaqSection />
        <CtaBand />
      </main>
      <Footer />
    </div>
  )
}
