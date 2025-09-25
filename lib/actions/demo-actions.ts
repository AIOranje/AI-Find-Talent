"use server"

import { z } from "zod"

const demoFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().min(2),
  role: z.string().min(2),
  urgency: z.enum(["immediate", "1-2-weeks", "1-month", "exploring"]),
  message: z.string().optional(),
})

export async function submitDemoRequest(data: z.infer<typeof demoFormSchema>) {
  // Validate the data
  const validatedData = demoFormSchema.parse(data)

  // Log to server (placeholder for MailerLite/Sendgrid integration)
  console.log("Demo request received:", {
    ...validatedData,
    timestamp: new Date().toISOString(),
    type: "demo_request",
  })

  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // In production, this would:
  // 1. Send email via MailerLite/Sendgrid
  // 2. Create calendar event
  // 3. Add to CRM
  // 4. Send confirmation email

  return { success: true }
}
