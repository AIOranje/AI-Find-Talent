import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { LegalLayout } from "@/components/legal/legal-layout"

export const metadata = {
  title: "Terms of Service - AI FindTalent",
  description: "Terms and conditions for using AI FindTalent's recruitment platform.",
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <LegalLayout
          title="Terms of Service"
          lastUpdated="December 2024"
          description="These terms govern your use of AI FindTalent's services and platform."
        >
          <div className="prose prose-gray max-w-none dark:prose-invert">
            <h2>Acceptance of Terms</h2>
            <p>
              By accessing or using AI FindTalent's services, you agree to be bound by these Terms of Service and all
              applicable laws and regulations.
            </p>

            <h2>Service Description</h2>
            <p>
              AI FindTalent provides AI-powered recruitment services including candidate sourcing, ranking, and outreach
              automation. Our services are designed to help companies find qualified candidates more efficiently.
            </p>

            <h2>User Responsibilities</h2>
            <p>You agree to:</p>
            <ul>
              <li>Use our services in compliance with all applicable laws</li>
              <li>Provide accurate and complete information</li>
              <li>Maintain the security of your account credentials</li>
              <li>Respect candidate privacy and consent requirements</li>
            </ul>

            <h2>Prohibited Uses</h2>
            <p>You may not use our services to:</p>
            <ul>
              <li>Violate any laws or regulations</li>
              <li>Infringe on intellectual property rights</li>
              <li>Engage in discriminatory hiring practices</li>
              <li>Spam or harass candidates</li>
            </ul>

            <h2>Payment Terms</h2>
            <p>
              Subscription fees are billed in advance on a monthly or annual basis. All fees are non-refundable except
              as required by law. We may change our pricing with 30 days' notice.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              AI FindTalent's liability is limited to the amount paid for our services in the 12 months preceding any
              claim. We are not liable for indirect, incidental, or consequential damages.
            </p>

            <h2>Termination</h2>
            <p>
              Either party may terminate this agreement at any time. Upon termination, you may export your data and we
              will delete your account according to our data retention policy.
            </p>

            <h2>Contact Information</h2>
            <p>For questions about these terms, contact us at legal@aifindtalent.com or through our contact form.</p>
          </div>
        </LegalLayout>
      </main>
      <Footer />
    </div>
  )
}
