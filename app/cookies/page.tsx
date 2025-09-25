import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { LegalLayout } from "@/components/legal/legal-layout"

export const metadata = {
  title: "Cookie Policy - AI FindTalent",
  description: "Learn about how AI FindTalent uses cookies and similar technologies.",
}

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <LegalLayout
          title="Cookie Policy"
          lastUpdated="December 2024"
          description="This policy explains how we use cookies and similar technologies on our website."
        >
          <div className="prose prose-gray max-w-none dark:prose-invert">
            <h2>What Are Cookies</h2>
            <p>
              Cookies are small text files stored on your device when you visit our website. They help us provide you
              with a better experience by remembering your preferences and analyzing how you use our site.
            </p>

            <h2>Types of Cookies We Use</h2>

            <h3>Essential Cookies</h3>
            <p>
              These cookies are necessary for the website to function properly. They enable core functionality such as
              security, network management, and accessibility.
            </p>

            <h3>Analytics Cookies</h3>
            <p>
              We use analytics cookies to understand how visitors interact with our website. This helps us improve our
              services and user experience. These cookies collect information anonymously.
            </p>

            <h3>Functional Cookies</h3>
            <p>
              These cookies enable enhanced functionality and personalization, such as remembering your preferences and
              settings.
            </p>

            <h2>Managing Cookies</h2>
            <p>
              You can control and manage cookies through your browser settings. You can choose to accept or decline
              cookies, or set your browser to prompt you before accepting cookies.
            </p>

            <h2>Third-Party Cookies</h2>
            <p>
              We may use third-party services that set their own cookies, such as analytics providers. These services
              have their own privacy policies and cookie practices.
            </p>

            <h2>Updates to This Policy</h2>
            <p>
              We may update this Cookie Policy from time to time. Any changes will be posted on this page with an
              updated revision date.
            </p>

            <h2>Contact Us</h2>
            <p>If you have questions about our use of cookies, please contact us at privacy@aifindtalent.com.</p>
          </div>
        </LegalLayout>
      </main>
      <Footer />
    </div>
  )
}
