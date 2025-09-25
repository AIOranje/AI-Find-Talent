import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function PricingFaq() {
  const faqs = [
    {
      question: "What data sources does AI FindTalent access?",
      answer:
        "We only access data sources that you explicitly approve and configure. This includes your existing talent pools, approved job boards, and professional networks. All data collection is policy-compliant and respects privacy regulations.",
    },
    {
      question: "How does AI FindTalent ensure GDPR compliance?",
      answer:
        "We're built with privacy by design. All candidate data is processed according to GDPR requirements, with built-in consent management, data retention controls, and the right to be forgotten. EU data residency options are available for enterprise customers.",
    },
    {
      question: "Can the AI introduce bias in candidate selection?",
      answer:
        "We use structured, bias-aware prompts and anonymized screening processes to reduce unconscious bias. Our AI is trained to focus on relevant qualifications and skills rather than demographic information, helping create more diverse and inclusive shortlists.",
    },
    {
      question: "How do I export my data if I want to cancel?",
      answer:
        "You can export all your data at any time through our dashboard. We provide comprehensive CSV exports of all candidates, communications, and analytics. There are no lock-in periods or export fees.",
    },
    {
      question: "Is outreach safe and compliant?",
      answer:
        "Yes, all outreach follows best practices and compliance requirements. We include proper unsubscribe mechanisms, respect communication preferences, and maintain sender reputation. You have full control over messaging tone and frequency.",
    },
    {
      question: "Which ATS systems do you integrate with?",
      answer:
        "Currently, we support CSV import/export with all major ATS systems. Native integrations with Greenhouse, Lever, and other popular platforms are coming soon. Our API also allows for custom integrations.",
    },
    {
      question: "Is there a free trial available?",
      answer:
        "Yes, we offer a 14-day free trial with full access to all features in your chosen plan. No credit card required to start. You can upgrade, downgrade, or cancel at any time.",
    },
    {
      question: "What happens if I need to cancel my subscription?",
      answer:
        "You can cancel anytime from your account settings. Your subscription remains active until the end of your billing period, and you can export all your data. We also offer pause options for temporary breaks.",
    },
  ]

  return (
    <section className="bg-muted/30 py-20 sm:py-32">
      <div className="container max-w-screen-xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">Everything you need to know about AI FindTalent</p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border border-border/50 rounded-lg px-6">
                <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
