import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FaqSection() {
  const faqs = [
    {
      category: "Getting Started",
      questions: [
        {
          question: "How does AI FindTalent work?",
          answer:
            "AI FindTalent uses advanced AI to analyze your job requirements, source candidates from approved channels, rank them based on multiple factors, and create personalized outreach messages. The entire process from job description to shortlist typically takes less than 48 hours.",
        },
        {
          question: "What data sources does AI FindTalent access?",
          answer:
            "We only access data sources that you explicitly approve and configure. This includes your existing talent pools, approved job boards, professional networks, and any private databases you choose to connect. All data collection is policy-compliant and respects privacy regulations.",
        },
        {
          question: "How long does it take to get started?",
          answer:
            "You can start using AI FindTalent immediately after signing up. The initial setup takes about 15 minutes to configure your preferences, connect data sources, and customize your outreach templates. Your first candidate shortlist can be ready within hours.",
        },
      ],
    },
    {
      category: "Privacy & Compliance",
      questions: [
        {
          question: "Is AI FindTalent GDPR compliant?",
          answer:
            "Yes, we're built with privacy by design and are fully GDPR compliant. We provide built-in consent management, data retention controls, the right to be forgotten, and EU data residency options for enterprise customers. All candidate data is processed according to strict privacy requirements.",
        },
        {
          question: "How do you prevent bias in AI candidate selection?",
          answer:
            "We use structured, bias-aware prompts and anonymized screening processes to reduce unconscious bias. Our AI is trained to focus on relevant qualifications and skills rather than demographic information, helping create more diverse and inclusive shortlists. We also provide transparency into our ranking factors.",
        },
        {
          question: "What happens to candidate data?",
          answer:
            "Candidate data is encrypted in transit and at rest, stored securely, and only used for the purposes you specify. You maintain full control over data retention periods, and candidates can request removal at any time. We never sell or share candidate data with third parties.",
        },
      ],
    },
    {
      category: "Features & Integrations",
      questions: [
        {
          question: "Which ATS systems do you integrate with?",
          answer:
            "Currently, we support CSV import/export with all major ATS systems including Greenhouse, Lever, Workday, and others. Native API integrations with popular platforms are coming soon. Our flexible API also allows for custom integrations with your existing tools.",
        },
        {
          question: "Can I customize the outreach messages?",
          answer:
            "You have full control over your outreach templates, tone, and messaging. Our AI personalizes each message based on the candidate's background and your brand voice. You can A/B test different approaches and track response rates to optimize performance.",
        },
        {
          question: "How accurate is the candidate matching?",
          answer:
            "Our AI matching considers multiple factors including skills, experience, cultural fit, career trajectory, and intent signals. Customers typically see 85-90% relevance in their shortlists, with continuous improvement as the system learns from your feedback and hiring decisions.",
        },
      ],
    },
    {
      category: "Pricing & Support",
      questions: [
        {
          question: "Is there a free trial?",
          answer:
            "Yes, we offer a 14-day free trial with full access to all features in your chosen plan. No credit card is required to start. You can upgrade, downgrade, or cancel at any time during or after the trial period.",
        },
        {
          question: "What if I need to cancel my subscription?",
          answer:
            "You can cancel anytime from your account settings. Your subscription remains active until the end of your billing period, and you can export all your data. We also offer pause options for temporary breaks and provide full data export capabilities.",
        },
        {
          question: "What kind of support do you provide?",
          answer:
            "We provide email support for all plans, with priority support for Growth and Scale customers. Enterprise customers get dedicated support with guaranteed response times. We also offer comprehensive documentation, video tutorials, and onboarding assistance.",
        },
      ],
    },
  ]

  return (
    <section className="py-20 sm:py-32">
      <div className="container max-w-screen-xl">
        <div className="mx-auto max-w-4xl space-y-12">
          {faqs.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-6">{category.category}</h2>
              <Accordion type="single" collapsible className="space-y-4">
                {category.questions.map((faq, faqIndex) => (
                  <AccordionItem
                    key={faqIndex}
                    value={`${categoryIndex}-${faqIndex}`}
                    className="border border-border/50 rounded-lg px-6"
                  >
                    <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
