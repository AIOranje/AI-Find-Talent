"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { X, Cookie, Settings } from "lucide-react"
import Link from "next/link"

export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent")
    if (!consent) {
      setShowBanner(true)
    }
  }, [])

  const acceptAll = () => {
    localStorage.setItem("cookie-consent", JSON.stringify({ essential: true, analytics: true, functional: true }))
    setShowBanner(false)
  }

  const acceptEssential = () => {
    localStorage.setItem("cookie-consent", JSON.stringify({ essential: true, analytics: false, functional: false }))
    setShowBanner(false)
  }

  const saveSettings = (settings: { essential: boolean; analytics: boolean; functional: boolean }) => {
    localStorage.setItem("cookie-consent", JSON.stringify(settings))
    setShowBanner(false)
    setShowSettings(false)
  }

  if (!showBanner) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <Card className="mx-auto max-w-4xl border-border/50 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
              <Cookie className="h-4 w-4 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-foreground">We use cookies</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                We use essential cookies to make our site work. We'd also like to set analytics cookies to help us
                improve our website.{" "}
                <Link href="/cookies" className="text-primary hover:underline">
                  Learn more
                </Link>
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button onClick={acceptAll} size="sm">
                  Accept all
                </Button>
                <Button onClick={acceptEssential} variant="outline" size="sm">
                  Essential only
                </Button>
                <Button onClick={() => setShowSettings(true)} variant="ghost" size="sm">
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Button>
              </div>
            </div>
            <Button
              onClick={() => setShowBanner(false)}
              variant="ghost"
              size="sm"
              className="flex-shrink-0 h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {showSettings && <CookieSettings onSave={saveSettings} onClose={() => setShowSettings(false)} />}
    </div>
  )
}

function CookieSettings({
  onSave,
  onClose,
}: {
  onSave: (settings: { essential: boolean; analytics: boolean; functional: boolean }) => void
  onClose: () => void
}) {
  const [settings, setSettings] = useState({
    essential: true,
    analytics: false,
    functional: false,
  })

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <Card className="w-full max-w-md border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-foreground">Cookie Settings</h3>
              <Button onClick={onClose} variant="ghost" size="sm" className="h-8 w-8 p-0">
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-foreground">Essential</div>
                  <div className="text-xs text-muted-foreground">Required for the site to function</div>
                </div>
                <div className="text-sm text-muted-foreground">Always on</div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-foreground">Analytics</div>
                  <div className="text-xs text-muted-foreground">Help us improve our website</div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.analytics}
                  onChange={(e) => setSettings({ ...settings, analytics: e.target.checked })}
                  className="rounded"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-foreground">Functional</div>
                  <div className="text-xs text-muted-foreground">Remember your preferences</div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.functional}
                  onChange={(e) => setSettings({ ...settings, functional: e.target.checked })}
                  className="rounded"
                />
              </div>
            </div>
            <div className="mt-6 flex gap-2">
              <Button onClick={() => onSave(settings)} className="flex-1">
                Save Settings
              </Button>
              <Button onClick={onClose} variant="outline" className="flex-1 bg-transparent">
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
