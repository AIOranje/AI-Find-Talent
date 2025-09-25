"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { X, Clock } from "lucide-react"
import { useLocale } from "@/components/locale-provider"
import { motion, AnimatePresence } from "framer-motion"

export function SalesPopup() {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useLocale()

  useEffect(() => {
    // Show popup after 3 seconds
    const timer = setTimeout(() => {
      setIsOpen(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const scrollToContact = () => {
    setIsOpen(false)
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={() => setIsOpen(false)}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", duration: 0.5 }}
          onClick={(e) => e.stopPropagation()}
        >
          <Card className="w-full max-w-md mx-auto shadow-2xl border-2">
            <CardHeader className="text-center pb-4">
              <div className="flex justify-between items-start">
                <Badge variant="secondary" className="bg-accent text-accent-foreground">
                  <Clock className="w-3 h-3 mr-1" />
                  {t("aifindtalent.com.limited")}
                </Badge>
                <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)} className="h-6 w-6 p-0">
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">€25,000</div>
                <p className="text-muted-foreground text-sm">For sale - press the button for information</p>
              </div>
              <div className="text-center">
                <Button
                  asChild
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => setIsOpen(false)}
                >
                  <a href="https://sedo.com/search/?keyword=aifindtalent.com" target="_blank" rel="noopener noreferrer">
                    View on Sedo
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
