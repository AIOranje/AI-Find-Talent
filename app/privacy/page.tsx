import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { LegalLayout } from "@/components/legal/legal-layout"

export const metadata = {
  title: "Privacy Policy - AI FindTalent",
  description: "Learn how AI FindTalent protects your privacy and handles your personal data.",
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <LegalLayout
          title="Privacy Policy"
          lastUpdated="December 2024"
          description="This Privacy Policy explains how AI FindTalent collects, uses, and protects your personal information."
        >
          <div className="prose prose-gray max-w-none dark:prose-invert">
            <h2>Information We Collect</h2>
            <p>
              We collect information you provide directly to us, such as when you create an account, use our services,
              or contact us for support. This may include:
            </p>
            <ul>
              <li>Name, email address, and contact information</li>
              <li>Company information and job requirements</li>
              <li>Usage data and analytics</li>
              <li>Communication preferences</li>
            </ul>

            <h2>How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Provide and improve our recruitment services</li>
              <li>Process candidate matching and outreach</li>
              <li>Communicate with you about our services</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2>Data Protection</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal data against
              unauthorized access, alteration, disclosure, or destruction. All data is encrypted in transit and at rest.
            </p>

            <h2>Your Rights</h2>
            <p>Under GDPR, you have the right to:</p>
            <ul>
              <li>Access your personal data</li>
              <li>Correct inaccurate data</li>
              <li>Delete your data</li>
              <li>Restrict processing</li>
              <li>Data portability</li>
              <li>Object to processing</li>
            </ul>

            <h2>Data Retention</h2>
            <p>
              We retain personal data only for as long as necessary to fulfill the purposes outlined in this policy or
              as required by law. You can request deletion of your data at any time.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at privacy@aifindtalent.com or use our
              contact form.
            </p>
          </div>
        </LegalLayout>
      </main>
      <Footer />
    </div>
  )
}
