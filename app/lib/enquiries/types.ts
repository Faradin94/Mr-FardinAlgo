/**
 * Enquiry domain types shared by the public form, API routes and admin area.
 */

export const ENQUIRY_STATUSES = [
  "NEW",
  "UNDER REVIEW",
  "REQUIREMENTS DISCUSSION",
  "QUOTATION SENT",
  "APPROVED",
  "IN DEVELOPMENT",
  "TESTING",
  "DELIVERED",
  "CLOSED",
] as const

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number]

export const ENQUIRY_STATUS_LABELS: Record<EnquiryStatus, string> = {
  NEW: "New",
  "UNDER REVIEW": "Under Review",
  "REQUIREMENTS DISCUSSION": "Requirements Discussion",
  "QUOTATION SENT": "Quotation Sent",
  APPROVED: "Approved",
  "IN DEVELOPMENT": "In Development",
  TESTING: "Testing",
  DELIVERED: "Delivered",
  CLOSED: "Closed",
}

export const OPEN_STATUSES: ReadonlyArray<EnquiryStatus> = [
  "NEW",
  "UNDER REVIEW",
  "REQUIREMENTS DISCUSSION",
  "QUOTATION SENT",
  "APPROVED",
  "IN DEVELOPMENT",
  "TESTING",
]

export function isEnquiryStatus(value: unknown): value is EnquiryStatus {
  return (
    typeof value === "string" &&
    (ENQUIRY_STATUSES as ReadonlyArray<string>).includes(value)
  )
}

export const PREFERRED_CONTACT_METHODS = ["email", "whatsapp", "phone"] as const
export type PreferredContactMethod = (typeof PREFERRED_CONTACT_METHODS)[number]

export const PLATFORMS = ["MT4", "MT5"] as const
export type TradingPlatform = (typeof PLATFORMS)[number]

export const PROJECT_TYPES = [
  { value: "ea-development", label: "MT4/MT5 EA Development" },
  { value: "pine-conversion", label: "TradingView Pine Script Conversion" },
  { value: "indicator-development", label: "Custom Indicator Development" },
  { value: "ea-modification", label: "EA Modification / Debugging" },
  { value: "other", label: "Other / Not Sure Yet" },
] as const

export type ProjectTypeValue = (typeof PROJECT_TYPES)[number]["value"]

export const BUDGETS = [
  { value: "under-500", label: "Under $500" },
  { value: "500-1000", label: "$500 - $1,000" },
  { value: "1000-2500", label: "$1,000 - $2,500" },
  { value: "2500-5000", label: "$2,500 - $5,000" },
  { value: "5000-plus", label: "$5,000+" },
] as const

export type BudgetValue = (typeof BUDGETS)[number]["value"]

export const TIMELINES = [
  { value: "1-2-weeks", label: "1-2 Weeks" },
  { value: "2-4-weeks", label: "2-4 Weeks" },
  { value: "1-2-months", label: "1-2 Months" },
  { value: "2-plus-months", label: "2+ Months" },
] as const

export type TimelineValue = (typeof TIMELINES)[number]["value"]

export interface EnquiryInput {
  fullName: string
  email: string
  whatsapp: string
  country: string
  preferredContact: PreferredContactMethod
  projectType: ProjectTypeValue
  platform: TradingPlatform
  instrument: string
  timeframe: string
  strategyDescription: string
  entryConditions: string
  exitConditions: string
  stopLoss: string
  takeProfit: string
  riskManagement: string
  lotSizing: string
  trailingStop: string
  indicatorsUsed: string
  additionalRequirements: string
  budget: BudgetValue
  timeline: TimelineValue
  ownershipConsent: true
}

export interface EnquiryFileRow {
  id: string
  enquiry_id: string
  original_filename: string
  storage_path: string
  mime_type: string
  file_size: number
  uploaded_at: string
}

export interface CustomerRow {
  id: string
  full_name: string
  email: string
  whatsapp: string
  country: string
  preferred_contact_method: PreferredContactMethod
  created_at: string
  updated_at: string
}

export interface EnquiryRow {
  id: string
  reference: string
  customer_id: string
  project_type: string
  platform: string
  instrument: string
  timeframe: string
  strategy_description: string
  entry_conditions: string
  exit_conditions: string
  stop_loss: string | null
  take_profit: string | null
  risk_management: string | null
  lot_sizing: string | null
  trailing_stop: string | null
  indicators: string | null
  additional_requirements: string | null
  budget: string
  expected_timeline: string
  status: EnquiryStatus
  assigned_admin: string | null
  internal_notes: string | null
  created_at: string
  updated_at: string
  deleted_at: string | null
  deleted_by: string | null
}

export interface EnquiryActivityRow {
  id: string
  enquiry_id: string
  activity_type: string
  previous_value: string | null
  new_value: string | null
  administrator: string | null
  created_at: string
}

export interface EnquiryWithCustomer extends EnquiryRow {
  customers: CustomerRow | CustomerRow[] | null
}

export function getCustomer(
  enquiry: EnquiryWithCustomer
): CustomerRow | null {
  if (!enquiry.customers) return null
  return Array.isArray(enquiry.customers)
    ? enquiry.customers[0] ?? null
    : enquiry.customers
}
