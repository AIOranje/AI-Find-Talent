"use server"

import { z } from "zod"

const contactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  topic: z.enum(["general", "sales", "support", "partnership", "press"]),
  message: z.string().min(10),
})

export async function submitContactForm(data: z.infer<typeof contactFormSchema>) {
  // Validate the data
  const validatedData = contactFormSchema.parse(data)

  // Log to server (placeholder for MailerLite/Sendgrid integration)
  console.log("Contact form submitted:", {
    ...validatedData,
    timestamp: new Date().toISOString(),
    type: "contact_form",
  })

  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // In production, this would:
  // 1. Send email via MailerLite/Sendgrid
  // 2. Route to appropriate team based on topic
  // 3. Add to support system
  // 4. Send confirmation email

  return { success: true }
}
