import {
  BUDGETS,
  PREFERRED_CONTACT_METHODS,
  PLATFORMS,
  PROJECT_TYPES,
  TIMELINES,
  type BudgetValue,
  type EnquiryInput,
  type PreferredContactMethod,
  type ProjectTypeValue,
  type TimelineValue,
  type TradingPlatform,
} from "./types"

/**
 * Upload policy shared by the browser and the server.
 *
 * The server performs the authoritative checks (including file signatures);
 * the browser uses the same limits for fast feedback.
 */
export const MAX_FILES = 5
export const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10 MB per file
export const MAX_TOTAL_SIZE = 25 * 1024 * 1024 // 25 MB per submission

export const ALLOWED_FILE_EXTENSIONS = [
  "pdf",
  "png",
  "jpg",
  "jpeg",
  "txt",
  "mq4",
  "mq5",
  "mqh",
  "pine",
] as const

export type AllowedFileExtension = (typeof ALLOWED_FILE_EXTENSIONS)[number]

export function getFileExtension(filename: string): string {
  const clean = filename.split(/[\\/]/).pop() ?? ""
  const index = clean.lastIndexOf(".")
  if (index < 0 || index === clean.length - 1) return ""
  return clean.slice(index + 1).toLowerCase()
}

export function isAllowedFileExtension(
  extension: string
): extension is AllowedFileExtension {
  return (ALLOWED_FILE_EXTENSIONS as ReadonlyArray<string>).includes(extension)
}

export function getStorageContentType(extension: string): string {
  switch (extension) {
    case "pdf":
      return "application/pdf"
    case "png":
      return "image/png"
    case "jpg":
    case "jpeg":
      return "image/jpeg"
    default:
      // MQL, Pine Script and plain text files.
      return "text/plain"
  }
}

const FIELD_LIMITS = {
  fullName: 120,
  email: 254,
  whatsapp: 40,
  country: 100,
  instrument: 120,
  timeframe: 60,
  strategyDescription: 5000,
  entryConditions: 4000,
  exitConditions: 4000,
  stopLoss: 1000,
  takeProfit: 1000,
  riskManagement: 2000,
  lotSizing: 2000,
  trailingStop: 1000,
  indicatorsUsed: 1000,
  additionalRequirements: 4000,
} as const

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
export const PHONE_PATTERN = /^\+?[\d\s().-]{7,25}$/

export interface ValidationResult {
  ok: boolean
  errors: Record<string, string>
}

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : ""
}

function tooLong(value: string, limit: number): boolean {
  return value.length > limit
}

export function validateEnquiryFields(
  input: Record<string, unknown>
): { ok: boolean; errors: Record<string, string>; data?: EnquiryInput } {
  const errors: Record<string, string> = {}

  const fullName = asString(input.fullName)
  const email = asString(input.email).toLowerCase()
  const whatsapp = asString(input.whatsapp)
  const country = asString(input.country)
  const preferredContact = asString(input.preferredContact) || "email"
  const projectType = asString(input.projectType)
  const platform = asString(input.platform)
  const instrument = asString(input.instrument)
  const timeframe = asString(input.timeframe)
  const strategyDescription = asString(input.strategyDescription)
  const entryConditions = asString(input.entryConditions)
  const exitConditions = asString(input.exitConditions)
  const stopLoss = asString(input.stopLoss)
  const takeProfit = asString(input.takeProfit)
  const riskManagement = asString(input.riskManagement)
  const lotSizing = asString(input.lotSizing)
  const trailingStop = asString(input.trailingStop)
  const indicatorsUsed = asString(input.indicatorsUsed)
  const additionalRequirements = asString(input.additionalRequirements)
  const budget = asString(input.budget)
  const timeline = asString(input.timeline)
  const ownershipConsent =
    input.ownershipConsent === true || input.ownershipConsent === "true" || input.ownershipConsent === "on"

  if (!fullName) errors.fullName = "Full name is required"
  else if (fullName.length < 2) errors.fullName = "Name must be at least 2 characters"
  else if (tooLong(fullName, FIELD_LIMITS.fullName)) errors.fullName = "Name is too long"

  if (!email) errors.email = "Email is required"
  else if (!EMAIL_PATTERN.test(email)) errors.email = "Enter a valid email address"
  else if (tooLong(email, FIELD_LIMITS.email)) errors.email = "Email is too long"

  if (!whatsapp) errors.whatsapp = "WhatsApp/mobile number is required"
  else if (!PHONE_PATTERN.test(whatsapp)) errors.whatsapp = "Enter a valid phone number"
  else if (tooLong(whatsapp, FIELD_LIMITS.whatsapp)) errors.whatsapp = "Phone number is too long"

  if (!country) errors.country = "Country is required"
  else if (tooLong(country, FIELD_LIMITS.country)) errors.country = "Country is too long"

  if (!(PREFERRED_CONTACT_METHODS as ReadonlyArray<string>).includes(preferredContact)) {
    errors.preferredContact = "Choose a preferred contact method"
  }

  if (!(PROJECT_TYPES as ReadonlyArray<{ value: string }>).some((item) => item.value === projectType)) {
    errors.projectType = "Choose a project type"
  }

  if (!(PLATFORMS as ReadonlyArray<string>).includes(platform)) {
    errors.platform = "Choose MT4 or MT5"
  }

  if (!instrument) errors.instrument = "Trading instrument is required"
  else if (tooLong(instrument, FIELD_LIMITS.instrument)) errors.instrument = "Instrument is too long"

  if (!timeframe) errors.timeframe = "Timeframe is required"
  else if (tooLong(timeframe, FIELD_LIMITS.timeframe)) errors.timeframe = "Timeframe is too long"

  if (!strategyDescription) errors.strategyDescription = "Strategy description is required"
  else if (strategyDescription.length < 20) {
    errors.strategyDescription = "Please describe your strategy in more detail (at least 20 characters)"
  } else if (tooLong(strategyDescription, FIELD_LIMITS.strategyDescription)) {
    errors.strategyDescription = "Strategy description is too long"
  }

  if (!entryConditions) errors.entryConditions = "Entry conditions are required"
  else if (tooLong(entryConditions, FIELD_LIMITS.entryConditions)) {
    errors.entryConditions = "Entry conditions are too long"
  }

  if (!exitConditions) errors.exitConditions = "Exit conditions are required"
  else if (tooLong(exitConditions, FIELD_LIMITS.exitConditions)) {
    errors.exitConditions = "Exit conditions are too long"
  }

  const optionalFields: Array<[string, string, number]> = [
    ["stopLoss", stopLoss, FIELD_LIMITS.stopLoss],
    ["takeProfit", takeProfit, FIELD_LIMITS.takeProfit],
    ["riskManagement", riskManagement, FIELD_LIMITS.riskManagement],
    ["lotSizing", lotSizing, FIELD_LIMITS.lotSizing],
    ["trailingStop", trailingStop, FIELD_LIMITS.trailingStop],
    ["indicatorsUsed", indicatorsUsed, FIELD_LIMITS.indicatorsUsed],
    ["additionalRequirements", additionalRequirements, FIELD_LIMITS.additionalRequirements],
  ]
  for (const [key, value, limit] of optionalFields) {
    if (tooLong(value, limit)) errors[key] = "This field is too long"
  }

  if (!(BUDGETS as ReadonlyArray<{ value: string }>).some((item) => item.value === budget)) {
    errors.budget = "Choose a budget range"
  }

  if (!(TIMELINES as ReadonlyArray<{ value: string }>).some((item) => item.value === timeline)) {
    errors.timeline = "Choose an expected timeline"
  }

  if (!ownershipConsent) {
    errors.ownershipConsent =
      "You must confirm ownership or permission to use the submitted strategy/code"
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors }
  }

  return {
    ok: true,
    errors,
    data: {
      fullName,
      email,
      whatsapp,
      country,
      preferredContact: preferredContact as PreferredContactMethod,
      projectType: projectType as ProjectTypeValue,
      platform: platform as TradingPlatform,
      instrument,
      timeframe,
      strategyDescription,
      entryConditions,
      exitConditions,
      stopLoss,
      takeProfit,
      riskManagement,
      lotSizing,
      trailingStop,
      indicatorsUsed,
      additionalRequirements,
      budget: budget as BudgetValue,
      timeline: timeline as TimelineValue,
      ownershipConsent: true,
    },
  }
}

export interface FileMeta {
  name: string
  size: number
  type?: string
}

export function validateFileMeta(
  file: FileMeta,
  totalBytesSoFar = 0
): string | null {
  const extension = getFileExtension(file.name)
  if (!extension) return `${file.name}: missing file extension`
  if (!isAllowedFileExtension(extension)) {
    return `${file.name}: file type is not allowed (${ALLOWED_FILE_EXTENSIONS.join(", ")})`
  }
  if (file.size <= 0) return `${file.name}: file is empty`
  if (file.size > MAX_FILE_SIZE) return `${file.name}: exceeds the 10 MB limit`
  if (totalBytesSoFar + file.size > MAX_TOTAL_SIZE) {
    return "Total upload size exceeds the 25 MB limit"
  }
  return null
}

export function getProjectTypeLabel(value: string): string {
  return PROJECT_TYPES.find((item) => item.value === value)?.label ?? value
}

export function getBudgetLabel(value: string): string {
  return BUDGETS.find((item) => item.value === value)?.label ?? value
}

export function getTimelineLabel(value: string): string {
  return TIMELINES.find((item) => item.value === value)?.label ?? value
}
