import "server-only"

import { businessContact, siteConfig } from "@/lib/config"
import type { EnquiryInput } from "@/lib/enquiries/types"
import {
  getBudgetLabel,
  getProjectTypeLabel,
  getTimelineLabel,
} from "@/lib/enquiries/validation"

/**
 * Resend email integration.
 *
 * Delivery is completely disabled until RESEND_API_KEY,
 * OWNER_NOTIFICATION_EMAIL and CONTACT_FROM_EMAIL are configured.
 * Email failure never fails an enquiry that was already saved.
 */

const RESEND_ENDPOINT = "https://api.resend.com/emails"
const REQUEST_TIMEOUT_MS = 10_000

interface EmailConfig {
  apiKey: string
  ownerEmail: string
  fromEmail: string
}

export interface EmailStatus {
  configured: boolean
  ownerSent: boolean
  customerSent: boolean
}

export function getEmailConfig(): EmailConfig | null {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  const ownerEmail = process.env.OWNER_NOTIFICATION_EMAIL?.trim()
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim()

  if (!apiKey || !ownerEmail || !fromEmail) return null
  return { apiKey, ownerEmail, fromEmail }
}

export function isEmailConfigured(): boolean {
  return getEmailConfig() !== null
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function textToHtml(text: string): string {
  return `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#111827">${escapeHtml(
    text
  ).replace(/\n/g, "<br />")}</div>`
}

async function sendEmail(
  config: EmailConfig,
  message: {
    to: string
    subject: string
    text: string
    replyTo?: string
  }
): Promise<boolean> {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: config.fromEmail,
        to: [message.to],
        subject: message.subject,
        text: message.text,
        html: textToHtml(message.text),
        ...(message.replyTo ? { reply_to: message.replyTo } : {}),
      }),
      signal: controller.signal,
      cache: "no-store",
    })

    return response.ok
  } catch {
    return false
  } finally {
    clearTimeout(timeout)
  }
}

function buildOwnerEmail(
  reference: string,
  input: EnquiryInput
): { subject: string; text: string } {
  const lines = [
    `New enquiry received: ${reference}`,
    "",
    `Customer: ${input.fullName}`,
    `Email: ${input.email}`,
    `WhatsApp / mobile: ${input.whatsapp}`,
    `Country: ${input.country}`,
    `Preferred contact: ${input.preferredContact}`,
    "",
    `Project type: ${getProjectTypeLabel(input.projectType)}`,
    `Platform: ${input.platform}`,
    `Instrument: ${input.instrument}`,
    `Timeframe: ${input.timeframe}`,
    `Budget: ${getBudgetLabel(input.budget)}`,
    `Expected timeline: ${getTimelineLabel(input.timeline)}`,
    "",
    "Strategy description:",
    input.strategyDescription,
    "",
    "Entry conditions:",
    input.entryConditions,
    "",
    "Exit conditions:",
    input.exitConditions,
    "",
    `Stop loss: ${input.stopLoss || "Not provided"}`,
    `Take profit: ${input.takeProfit || "Not provided"}`,
    `Risk management: ${input.riskManagement || "Not provided"}`,
    `Lot sizing: ${input.lotSizing || "Not provided"}`,
    `Trailing stop: ${input.trailingStop || "Not provided"}`,
    `Indicators: ${input.indicatorsUsed || "Not provided"}`,
    "",
    "Additional requirements:",
    input.additionalRequirements || "Not provided",
    "",
    `Open the admin dashboard: ${siteConfig.url}/admin`,
  ]

  return {
    subject: `[${reference}] New enquiry - ${getProjectTypeLabel(input.projectType)}`,
    text: lines.join("\n"),
  }
}

function buildCustomerEmail(
  reference: string,
  input: EnquiryInput
): { subject: string; text: string } {
  const lines = [
    `Hello ${input.fullName},`,
    "",
    `Thank you for contacting ${siteConfig.name}. We have received your enquiry and our team will review your requirements.`,
    "",
    `Your enquiry reference: ${reference}`,
    "",
    "Summary of your request:",
    `- Project type: ${getProjectTypeLabel(input.projectType)}`,
    `- Platform: ${input.platform}`,
    `- Instrument: ${input.instrument}`,
    `- Timeframe: ${input.timeframe}`,
    `- Budget: ${getBudgetLabel(input.budget)}`,
    `- Expected timeline: ${getTimelineLabel(input.timeline)}`,
    "",
    "If you need to add information or files, reply to this email and quote your reference number.",
    "",
    "Important: We develop trading software only. We do not provide investment advice, portfolio management, or guaranteed trading results. Trading involves substantial risk.",
    "",
    `Need help sooner? Email ${businessContact.email} or message us on WhatsApp at ${businessContact.whatsapp}.`,
    "",
    `${siteConfig.name}`,
    siteConfig.tagline,
  ]

  return {
    subject: `We received your enquiry - ${reference}`,
    text: lines.join("\n"),
  }
}

/**
 * Sends both notifications. Returns delivery status; never throws.
 */
export async function sendEnquiryEmails(
  reference: string,
  input: EnquiryInput
): Promise<EmailStatus> {
  const config = getEmailConfig()
  if (!config) {
    return { configured: false, ownerSent: false, customerSent: false }
  }

  const owner = buildOwnerEmail(reference, input)
  const customer = buildCustomerEmail(reference, input)

  const [ownerSent, customerSent] = await Promise.all([
    sendEmail(config, {
      to: config.ownerEmail,
      subject: owner.subject,
      text: owner.text,
      replyTo: input.email,
    }),
    sendEmail(config, {
      to: input.email,
      subject: customer.subject,
      text: customer.text,
    }),
  ])

  return { configured: true, ownerSent, customerSent }
}
