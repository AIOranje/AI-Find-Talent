import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactHero } from "@/components/contact/contact-hero"
import { ContactForm } from "@/components/contact/contact-form"
import { ContactInfo } from "@/components/contact/contact-info"
import { SalesPopup } from "@/components/sales-popup"

export const metadata = {
  title: "Contact Us - AI FindTalent",
  description: "Get in touch with our team. We're here to help with your recruitment challenges and questions.",
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <ContactHero />
        <section className="py-20">
          <div className="container max-w-screen-xl">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2">
              <ContactForm />
              <ContactInfo />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <SalesPopup />
    </div>
  )
}
