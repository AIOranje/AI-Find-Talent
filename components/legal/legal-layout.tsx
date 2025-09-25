import type React from "react"
import { Badge } from "@/components/ui/badge"
import { FileText } from "lucide-react"

interface LegalLayoutProps {
  title: string
  lastUpdated: string
  description: string
  children: React.ReactNode
}

export function LegalLayout({ title, lastUpdated, description, children }: LegalLayoutProps) {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20">
        <div className="container relative z-10 max-w-screen-xl">
          <div className="mx-auto max-w-4xl text-center">
            <Badge variant="secondary" className="mb-8 px-4 py-2">
              <FileText className="mr-2 h-4 w-4" />
              Legal
            </Badge>

            <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{title}</h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{description}</p>

            <div className="mt-8 text-sm text-muted-foreground">Last updated: {lastUpdated}</div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container max-w-screen-xl">
          <div className="mx-auto max-w-4xl">{children}</div>
        </div>
      </section>
    </div>
  )
}
