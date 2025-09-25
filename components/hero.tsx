"use client"
import { Badge } from "@/components/ui/badge"
import { Shield, Zap } from "lucide-react"
import { useTranslations } from "@/lib/i18n"
import Image from "next/image"

export function Hero() {
  const t = useTranslations("en")

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 sm:py-32">
      <div className="container relative z-10 max-w-screen-xl">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-12 flex justify-center">
            <Image
              src="/images/large-logo.png"
              alt="AI Find Talent Logo"
              width={600}
              height={200}
              className="h-auto w-full max-w-lg"
              priority
            />
          </div>

          <div className="mb-8 flex justify-center">
            <Badge variant="secondary" className="px-4 py-2">
              <Zap className="mr-2 h-4 w-4" />
              AI-Powered Recruitment
            </Badge>
          </div>

          <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            <span className="text-balance">{t.hero.title}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">{t.hero.subtitle}</p>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              GDPR Ready
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              ISO Compliant
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              EU Data Residency
            </div>
          </div>
        </div>

        {/* Hero Illustration */}
        <div className="mx-auto mt-16 max-w-4xl">
          <div className="relative">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {/* Job Card */}
              <div className="rounded-lg border bg-card p-4 shadow-sm">
                <div className="mb-2 h-2 w-16 rounded bg-primary/20"></div>
                <div className="mb-1 h-4 w-full rounded bg-muted"></div>
                <div className="h-3 w-3/4 rounded bg-muted"></div>
                <div className="mt-3 text-xs font-medium text-primary">Job Description</div>
              </div>

              {/* Parse Card */}
              <div className="rounded-lg border bg-card p-4 shadow-sm">
                <div className="mb-2 h-2 w-20 rounded bg-secondary/20"></div>
                <div className="space-y-2">
                  <div className="h-2 w-full rounded bg-muted"></div>
                  <div className="h-2 w-5/6 rounded bg-muted"></div>
                  <div className="h-2 w-4/5 rounded bg-muted"></div>
                </div>
                <div className="mt-3 text-xs font-medium text-secondary">AI Analysis</div>
              </div>

              {/* Score Card */}
              <div className="rounded-lg border bg-card p-4 shadow-sm">
                <div className="mb-2 h-2 w-12 rounded bg-accent/20"></div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary"></div>
                    <div className="h-2 w-8 rounded bg-muted"></div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-secondary"></div>
                    <div className="h-2 w-6 rounded bg-muted"></div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-accent"></div>
                    <div className="h-2 w-10 rounded bg-muted"></div>
                  </div>
                </div>
                <div className="mt-3 text-xs font-medium text-accent">Smart Ranking</div>
              </div>

              {/* Outreach Card */}
              <div className="rounded-lg border bg-card p-4 shadow-sm">
                <div className="mb-2 h-2 w-14 rounded bg-primary/20"></div>
                <div className="mb-2 h-3 w-full rounded bg-muted"></div>
                <div className="h-2 w-4/5 rounded bg-muted"></div>
                <div className="mt-3 flex gap-1">
                  <div className="h-1 w-1 rounded-full bg-primary"></div>
                  <div className="h-1 w-1 rounded-full bg-primary"></div>
                  <div className="h-1 w-1 rounded-full bg-primary"></div>
                </div>
                <div className="mt-2 text-xs font-medium text-primary">Personalized Outreach</div>
              </div>
            </div>

            {/* Connection Lines */}
            <div className="absolute inset-0 -z-10 hidden lg:block">
              <svg className="h-full w-full" viewBox="0 0 100 20">
                <defs>
                  <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgb(37, 99, 235)" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="rgb(16, 185, 129)" stopOpacity="0.3" />
                  </linearGradient>
                </defs>
                <path
                  d="M 20 10 Q 40 5 60 10 Q 80 15 100 10"
                  stroke="url(#line-gradient)"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="5,5"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
