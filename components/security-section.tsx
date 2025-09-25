import { Card, CardContent } from "@/components/ui/card"
import { Shield, Lock, FileCheck, Globe } from "lucide-react"

export function SecuritySection() {
  const features = [
    {
      icon: Globe,
      title: "Data Residency",
      description: "EU data residency options with full compliance controls",
    },
    {
      icon: Lock,
      title: "SSO/SAML",
      description: "Enterprise-grade single sign-on integration",
    },
    {
      icon: FileCheck,
      title: "Audit Logs",
      description: "Complete activity tracking and compliance reporting",
    },
    {
      icon: Shield,
      title: "GDPR Ready",
      description: "Built-in privacy controls and data protection",
    },
  ]

  return (
    <section className="bg-muted/30 py-20 sm:py-32">
      <div className="container max-w-screen-xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Security & Compliance First
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Enterprise-grade security with comprehensive compliance controls
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={index} className="border-border/50 text-center">
              <CardContent className="p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
