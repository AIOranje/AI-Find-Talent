import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { DemoHero } from "@/components/demo/demo-hero"
import { DemoForm } from "@/components/demo/demo-form"
import { CalendarEmbed } from "@/components/demo/calendar-embed"
import { SalesPopup } from "@/components/sales-popup"

export const metadata = {
  title: "Book a Demo - AI FindTalent",
  description:
    "See AI FindTalent in action. Book a personalized demo and discover how we can transform your recruitment process.",
}

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <DemoHero />
        <section className="py-20">
          <div className="container max-w-screen-xl">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2">
              <DemoForm />
              <CalendarEmbed />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <SalesPopup />
    </div>
  )
}
