import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Mail, Phone, Clock } from "lucide-react"

export function ContactInfo() {
  return (
    <div className="space-y-6">
      <Card className="border-border/50">
        <CardContent className="p-6 space-y-6">
          <div>
            <h3 className="font-heading text-xl font-semibold text-foreground mb-4">Get in touch</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                  <Mail className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="font-medium text-foreground">Email</div>
                  <div className="text-sm text-muted-foreground">hello@aifindtalent.com</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/10 flex-shrink-0">
                  <Phone className="h-4 w-4 text-secondary" />
                </div>
                <div>
                  <div className="font-medium text-foreground">Phone</div>
                  <div className="text-sm text-muted-foreground">+31 20 123 4567</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 flex-shrink-0">
                  <MapPin className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <div className="font-medium text-foreground">Address</div>
                  <div className="text-sm text-muted-foreground">
                    Herengracht 123
                    <br />
                    1015 BG Amsterdam
                    <br />
                    Netherlands
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                  <Clock className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="font-medium text-foreground">Business Hours</div>
                  <div className="text-sm text-muted-foreground">
                    Monday - Friday: 9:00 - 18:00 CET
                    <br />
                    Weekend: Emergency support only
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Map Placeholder */}
      <Card className="border-border/50">
        <CardContent className="p-0">
          <div className="aspect-video bg-gradient-to-br from-muted/50 to-muted/20 rounded-lg flex items-center justify-center">
            <div className="text-center space-y-2">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto" />
              <div className="text-sm font-medium text-foreground">Amsterdam Office</div>
              <div className="text-xs text-muted-foreground">Interactive map would be embedded here</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
