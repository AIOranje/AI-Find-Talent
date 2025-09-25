"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Check, HelpCircle } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import Link from "next/link"

export function PricingTable() {
  const [isAnnual, setIsAnnual] = useState(false)

  const plans = [
    {
      name: "Starter",
      description: "Perfect for small teams getting started",
      monthlyPrice: 49,
      annualPrice: 39,
      currency: "€",
      features: [
        "1 seat included",
        "2 active roles",
        "200 contacts/month",
        "Email support",
        "Basic analytics",
        "CSV export",
      ],
      cta: "Start Free Trial",
      popular: false,
    },
    {
      name: "Growth",
      description: "For growing teams with higher volume needs",
      monthlyPrice: 199,
      annualPrice: 159,
      currency: "€",
      features: [
        "5 seats included",
        "10 active roles",
        "2,000 contacts/month",
        "ATS CSV sync",
        "Priority support",
        "Advanced analytics",
        "Custom branding",
        "A/B testing",
      ],
      cta: "Start Free Trial",
      popular: true,
    },
    {
      name: "Scale",
      description: "Enterprise-grade features for large teams",
      monthlyPrice: 499,
      annualPrice: 399,
      currency: "€",
      features: [
        "20 seats included",
        "50 active roles",
        "10,000 contacts/month",
        "SSO/SAML",
        "Audit logs",
        "Dedicated support",
        "Custom integrations",
        "White-label options",
        "SLA guarantee",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ]

  return (
    <TooltipProvider>
      <section className="py-20 sm:py-32">
        <div className="container max-w-screen-xl">
          {/* Billing Toggle */}
          <div className="mx-auto mb-16 flex max-w-sm items-center justify-center gap-4">
            <span className={`text-sm ${!isAnnual ? "text-foreground" : "text-muted-foreground"}`}>Monthly</span>
            <Switch checked={isAnnual} onCheckedChange={setIsAnnual} />
            <span className={`text-sm ${isAnnual ? "text-foreground" : "text-muted-foreground"}`}>Annual</span>
            {isAnnual && (
              <Badge variant="secondary" className="ml-2">
                Save 20%
              </Badge>
            )}
          </div>

          {/* Pricing Cards */}
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-3">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative border-border/50 ${plan.popular ? "border-primary shadow-lg shadow-primary/10" : ""}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                  </div>
                )}

                <CardHeader className="text-center">
                  <CardTitle className="text-2xl font-bold text-foreground">{plan.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-foreground">
                      {plan.currency}
                      {isAnnual ? plan.annualPrice : plan.monthlyPrice}
                    </span>
                    <span className="text-sm text-muted-foreground">/month</span>
                    {isAnnual && <div className="text-xs text-muted-foreground">Billed annually</div>}
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3">
                        <Check className="h-4 w-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-foreground flex items-center gap-1">
                          {feature}
                          {feature.includes("contacts") && (
                            <Tooltip>
                              <TooltipTrigger>
                                <HelpCircle className="h-3 w-3 text-muted-foreground" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Contacts are candidates you can reach out to per month</p>
                              </TooltipContent>
                            </Tooltip>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Button asChild className="w-full" variant={plan.popular ? "default" : "outline"}>
                    <Link href={plan.name === "Scale" ? "/contact" : "/demo"}>{plan.cta}</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Enterprise Card */}
          <div className="mx-auto mt-12 max-w-2xl">
            <Card className="border-border/50 text-center">
              <CardContent className="p-8">
                <h3 className="font-heading text-2xl font-bold text-foreground">Custom Enterprise</h3>
                <p className="mt-2 text-muted-foreground">
                  Need more seats, custom integrations, or on-premise deployment?
                </p>
                <Button asChild className="mt-6 bg-transparent" variant="outline">
                  <Link href="/contact">Contact Sales</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </TooltipProvider>
  )
}
