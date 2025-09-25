import { Badge } from "@/components/ui/badge"
import { MessageSquare } from "lucide-react"

export function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-20 sm:py-32">
      <div className="container relative z-10 max-w-screen-xl">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-8 px-4 py-2">
            <MessageSquare className="mr-2 h-4 w-4" />
            Get in Touch
          </Badge>

          <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            We're here to <span className="text-primary">help</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
            Have questions about AI FindTalent? Need help with your recruitment challenges? Our team is ready to assist
            you.
          </p>
        </div>
      </div>
    </section>
  )
}
