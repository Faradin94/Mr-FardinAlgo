"use client"

import { useState, useCallback } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  CheckCircle,
  Upload,
  FileText,
  AlertCircle,
} from "lucide-react"

import {
  BUDGETS,
  PROJECT_TYPES,
  TIMELINES,
} from "@/lib/enquiries/types"
import {
  EMAIL_PATTERN,
  MAX_FILES,
  PHONE_PATTERN,
  getBudgetLabel,
  getProjectTypeLabel,
  getTimelineLabel,
  validateEnquiryFields,
  validateFileMeta,
} from "@/lib/enquiries/validation"

type FormSection = "customer" | "project" | "review" | "success"

type PreferredContact = "email" | "whatsapp" | "phone"
type Platform = "MT4" | "MT5"
type Budget = (typeof BUDGETS)[number]["value"]
type Timeline = (typeof TIMELINES)[number]["value"]
type ProjectType = (typeof PROJECT_TYPES)[number]["value"]

interface QuoteFormData {
  fullName: string
  email: string
  whatsapp: string
  country: string
  preferredContact: PreferredContact

  projectType: ProjectType
  platform: Platform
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
  budget: Budget
  timeline: Timeline

  attachments: File[]
  ownershipConsent: boolean

  // Honeypot. Must stay empty for real users.
  website: string
}

const initialFormData: QuoteFormData = {
  fullName: "",
  email: "",
  whatsapp: "",
  country: "",
  preferredContact: "email",

  projectType: "ea-development",
  platform: "MT4",
  instrument: "",
  timeframe: "",
  strategyDescription: "",
  entryConditions: "",
  exitConditions: "",
  stopLoss: "",
  takeProfit: "",
  riskManagement: "",
  lotSizing: "",
  trailingStop: "",
  indicatorsUsed: "",
  additionalRequirements: "",
  budget: "under-500",
  timeline: "1-2-weeks",

  attachments: [],
  ownershipConsent: false,
  website: "",
}

const CUSTOMER_FIELD_NAMES = [
  "fullName",
  "email",
  "whatsapp",
  "country",
  "preferredContact",
]

function isCustomerField(name: string): boolean {
  return CUSTOMER_FIELD_NAMES.includes(name)
}

const sectionTitles: Record<FormSection, string> = {
  customer: "Customer Information",
  project: "Project Details",
  review: "Review & Submit",
  success: "Thank You",
}

interface QuoteFormProps {
  /** Optional project type preselected from a pricing card. */
  initialProjectType?: ProjectType
}

export default function QuoteForm({
  initialProjectType = "ea-development",
}: QuoteFormProps) {
  const [currentSection, setCurrentSection] = useState<FormSection>("customer")
  const [formData, setFormData] = useState<QuoteFormData>(() => ({
    ...initialFormData,
    projectType: initialProjectType,
  }))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")
  const [submission, setSubmission] = useState<{
    reference: string
    warnings: string[]
  } | null>(null)

  const sectionOrder: FormSection[] = ["customer", "project", "review", "success"]
  const currentIndex = sectionOrder.indexOf(currentSection)

  const validateField = useCallback((name: string, value: string): string => {
    switch (name) {
      case "fullName":
        if (!value.trim()) return "Full name is required"
        if (value.trim().length < 2) return "Name must be at least 2 characters"
        return ""
      case "email":
        if (!value.trim()) return "Email is required"
        if (!EMAIL_PATTERN.test(value.trim())) return "Invalid email address"
        return ""
      case "whatsapp":
        if (!value.trim()) return "WhatsApp/mobile number is required"
        if (!PHONE_PATTERN.test(value.trim())) return "Invalid phone number"
        return ""
      case "country":
        if (!value.trim()) return "Country is required"
        return ""
      case "instrument":
        if (!value.trim()) return "Trading instrument is required"
        return ""
      case "timeframe":
        if (!value.trim()) return "Timeframe is required"
        return ""
      case "strategyDescription":
        if (!value.trim()) return "Strategy description is required"
        if (value.trim().length < 20) return "Please describe your strategy in more detail"
        return ""
      case "entryConditions":
        if (!value.trim()) return "Entry conditions are required"
        return ""
      case "exitConditions":
        if (!value.trim()) return "Exit conditions are required"
        return ""
      default:
        return ""
    }
  }, [])

  const validateSection = useCallback((section: FormSection): boolean => {
    const newErrors: Record<string, string> = {}

    if (section === "customer") {
      const { fullName, email, whatsapp, country } = formData
      const eFullName = validateField("fullName", fullName)
      const eEmail = validateField("email", email)
      const eWhatsapp = validateField("whatsapp", whatsapp)
      const eCountry = validateField("country", country)
      if (eFullName) newErrors.fullName = eFullName
      if (eEmail) newErrors.email = eEmail
      if (eWhatsapp) newErrors.whatsapp = eWhatsapp
      if (eCountry) newErrors.country = eCountry
    }

    if (section === "project") {
      const {
        projectType,
        instrument,
        timeframe,
        strategyDescription,
        entryConditions,
        exitConditions,
      } = formData
      if (!PROJECT_TYPES.some((item) => item.value === projectType)) {
        newErrors.projectType = "Choose a project type"
      }
      const eInstrument = validateField("instrument", instrument)
      const eTimeframe = validateField("timeframe", timeframe)
      const eStrategy = validateField("strategyDescription", strategyDescription)
      const eEntry = validateField("entryConditions", entryConditions)
      const eExit = validateField("exitConditions", exitConditions)
      if (eInstrument) newErrors.instrument = eInstrument
      if (eTimeframe) newErrors.timeframe = eTimeframe
      if (eStrategy) newErrors.strategyDescription = eStrategy
      if (eEntry) newErrors.entryConditions = eEntry
      if (eExit) newErrors.exitConditions = eExit
      if (!formData.ownershipConsent) {
        newErrors.ownershipConsent = "You must confirm ownership or permission to use the submitted strategy/code"
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [formData, validateField])

  const handleChange = useCallback(
    (name: keyof QuoteFormData, value: any) => {
      setFormData((prev) => ({ ...prev, [name]: value }))
      if (errors[name]) {
        setErrors((prev) => {
          const next = { ...prev }
          delete next[name]
          return next
        })
      }
    },
    [errors]
  )

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])

    const fileError = (() => {
      if (files.length > MAX_FILES) {
        return `You can upload a maximum of ${MAX_FILES} files.`
      }
      let total = 0
      for (const file of files) {
        const error = validateFileMeta(file, total)
        if (error) return error
        total += file.size
      }
      return ""
    })()

    setFormData((prev) => ({ ...prev, attachments: files }))
    setErrors((prev) => {
      const next = { ...prev }
      if (fileError) next.attachments = fileError
      else delete next.attachments
      return next
    })
  }, [])

  const goToNext = useCallback(() => {
    if (currentSection === "customer") {
      if (!validateSection("customer")) return
      setCurrentSection("project")
    } else if (currentSection === "project") {
      if (!validateSection("project")) return
      setCurrentSection("review")
    }
  }, [currentSection, validateSection])

  const goToPrevious = useCallback(() => {
    if (currentSection === "project") {
      setCurrentSection("customer")
    } else if (currentSection === "review") {
      setCurrentSection("project")
    }
  }, [currentSection])

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError("")

    const validation = validateEnquiryFields({ ...formData })
    if (!validation.ok) {
      setErrors(validation.errors)
      const fieldNames = Object.keys(validation.errors)
      setCurrentSection(
        fieldNames.some(isCustomerField) ? "customer" : "project"
      )
      return
    }

    let totalBytes = 0
    for (const file of formData.attachments) {
      const fileError = validateFileMeta(file, totalBytes)
      if (fileError) {
        setErrors((prev) => ({ ...prev, attachments: fileError }))
        setCurrentSection("project")
        return
      }
      totalBytes += file.size
    }

    setIsSubmitting(true)

    try {
      const body = new FormData()
      const fields: Array<[string, string]> = [
        ["fullName", formData.fullName],
        ["email", formData.email],
        ["whatsapp", formData.whatsapp],
        ["country", formData.country],
        ["preferredContact", formData.preferredContact],
        ["projectType", formData.projectType],
        ["platform", formData.platform],
        ["instrument", formData.instrument],
        ["timeframe", formData.timeframe],
        ["strategyDescription", formData.strategyDescription],
        ["entryConditions", formData.entryConditions],
        ["exitConditions", formData.exitConditions],
        ["stopLoss", formData.stopLoss],
        ["takeProfit", formData.takeProfit],
        ["riskManagement", formData.riskManagement],
        ["lotSizing", formData.lotSizing],
        ["trailingStop", formData.trailingStop],
        ["indicatorsUsed", formData.indicatorsUsed],
        ["additionalRequirements", formData.additionalRequirements],
        ["budget", formData.budget],
        ["timeline", formData.timeline],
        ["ownershipConsent", formData.ownershipConsent ? "true" : "false"],
        ["website", formData.website],
      ]
      for (const [key, value] of fields) {
        body.append(key, value)
      }
      for (const file of formData.attachments) {
        body.append("attachments", file)
      }

      const response = await fetch("/api/enquiries", {
        method: "POST",
        body,
      })

      const payload = (await response.json().catch(() => null)) as
        | {
            success?: boolean
            reference?: string
            message?: string
            errors?: Record<string, string>
            attachmentWarnings?: string[]
          }
        | null

      if (!response.ok || !payload?.success || !payload.reference) {
        const fieldErrors = payload?.errors ?? {}
        setErrors(fieldErrors)
        setSubmitError(
          payload?.message ||
            "Your request could not be submitted. Please try again."
        )

        const fieldNames = Object.keys(fieldErrors)
        if (fieldNames.some(isCustomerField)) {
          setCurrentSection("customer")
        } else if (fieldNames.some((name) => name !== "attachments")) {
          setCurrentSection("project")
        }
        return
      }

      setSubmission({
        reference: payload.reference,
        warnings: Array.isArray(payload.attachmentWarnings)
          ? payload.attachmentWarnings
          : [],
      })
      setIsSubmitting(false)
      setCurrentSection("success")
    } catch {
      setSubmitError(
        "Network error. Please check your connection and try again."
      )
    } finally {
      setIsSubmitting(false)
    }
  }, [formData])

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">
          Request a Custom Quote
        </h1>
        <p className="text-gray-400">
          Tell us about your trading strategy and we will provide a tailored
          quote with timeline and deliverables.
        </p>
      </motion.div>

      <div className="mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between gap-2 sm:gap-4 text-sm font-medium text-gray-500"
        >
          {sectionOrder.map((section, index) => {
            const isCompleted = index < currentIndex
            const isCurrent = index === currentIndex
            return (
              <div key={section} className="flex items-center gap-2 min-w-0">
                <div className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  isCompleted
                    ? "bg-electric-cyan text-navy border border-electric-cyan"
                    : isCurrent
                      ? "bg-white/5 text-white border border-white/30"
                      : "bg-white/5 text-gray-500 border border-white/10"
                }`}>
                  {isCompleted ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    index + 1
                  )}
                </div>
                {index < sectionOrder.length - 1 && (
                  <div className={`h-px w-4 sm:w-auto sm:flex-1 ${
                    isCompleted ? "bg-electric-cyan" : "bg-white/10"
                  }`} />
                )}
                <span className="hidden sm:inline">{sectionTitles[section]}</span>
              </div>
            )
          })}
        </motion.div>
        <p className="mt-3 text-center text-sm font-medium text-electric-cyan sm:hidden">
          {sectionTitles[currentSection]}
        </p>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentSection}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-[#111827] border border-gray-800 rounded-3xl p-6 sm:p-8"
        >
          {currentSection === "customer" && (
            <CustomerSection
              formData={formData}
              errors={errors}
              onChange={handleChange}
              onNext={goToNext}
            />
          )}
          {currentSection === "project" && (
            <ProjectSection
              formData={formData}
              errors={errors}
              onChange={handleChange}
              onFileChange={handleFileChange}
              onBack={goToPrevious}
              onNext={goToNext}
            />
          )}
          {currentSection === "review" && (
            <ReviewSection
              formData={formData}
              onBack={goToPrevious}
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
              submitError={submitError}
            />
          )}
          {currentSection === "success" && (
            <SuccessSection submission={submission} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function CustomerSection({
  formData,
  errors,
  onChange,
  onNext,
}: {
  formData: QuoteFormData
  errors: Record<string, string>
  onChange: (name: keyof QuoteFormData, value: any) => void
  onNext: () => void
}) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onNext() }} className="space-y-6">
      <h2 className="text-2xl font-bold mb-2">Customer Information</h2>
      <p className="text-gray-400 mb-8">Tell us about yourself.</p>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.fullName}
            onChange={(e) => onChange("fullName", e.target.value)}
            placeholder="John Doe"
            className={`w-full px-4 py-3 rounded-lg bg-white/5 border text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors ${
              errors.fullName ? "border-red-500" : "border-gray-700"
            }`}
          />
          {errors.fullName && <p className="text-xs text-red-400">{errors.fullName}</p>}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => onChange("email", e.target.value)}
            placeholder="john@example.com"
            className={`w-full px-4 py-3 rounded-lg bg-white/5 border text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors ${
              errors.email ? "border-red-500" : "border-gray-700"
            }`}
          />
          {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-400">
          WhatsApp / Mobile <span className="text-red-500">*</span>
        </label>
        <input
          type="tel"
          value={formData.whatsapp}
          onChange={(e) => onChange("whatsapp", e.target.value)}
          placeholder="+91 7892036423"
          className={`w-full px-4 py-3 rounded-lg bg-white/5 border text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors ${
            errors.whatsapp ? "border-red-500" : "border-gray-700"
          }`}
        />
        {errors.whatsapp && <p className="text-xs text-red-400">{errors.whatsapp}</p>}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-400">
          Country <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.country}
          onChange={(e) => onChange("country", e.target.value)}
          placeholder="India"
          className={`w-full px-4 py-3 rounded-lg bg-white/5 border text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors ${
            errors.country ? "border-red-500" : "border-gray-700"
          }`}
        />
        {errors.country && <p className="text-xs text-red-400">{errors.country}</p>}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-400">
          Preferred Contact Method
        </label>
        <div className="grid grid-cols-3 gap-3">
          {["email", "whatsapp", "phone"].map((method) => (
            <button
              key={method}
              type="button"
              onClick={() => onChange("preferredContact", method as any)}
              className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors border ${
                formData.preferredContact === method
                  ? "bg-electric-cyan/20 text-electric-cyan border-electric-cyan/50"
                  : "bg-white/5 text-gray-400 border-white/10 hover:bg-white/10 hover:text-white"
              }`}
            >
              {method.charAt(0).toUpperCase() + method.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Honeypot field: hidden from real users, catches basic bots. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="quote-website">Website</label>
        <input
          id="quote-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={(e) => onChange("website", e.target.value)}
        />
      </div>

      <div className="pt-6 flex justify-end">
        <button
          type="button"
          onClick={onNext}
          className="px-8 py-3 rounded-lg bg-electric-cyan text-navy font-semibold hover:bg-electric-cyan/90 transition-colors shadow-lg shadow-electric-cyan/25 flex items-center gap-2"
        >
          Next <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  )
}

function ProjectSection({
  formData,
  errors,
  onChange,
  onFileChange,
  onBack,
  onNext,
}: {
  formData: QuoteFormData
  errors: Record<string, string>
  onChange: (name: keyof QuoteFormData, value: any) => void
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onBack: () => void
  onNext: () => void
}) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onNext() }} className="space-y-8">
      <div className="flex items-center gap-3 mb-2">
        <FileText className="w-5 h-5 text-electric-cyan" />
        <h2 className="text-2xl font-bold">Project Details</h2>
      </div>
      <p className="text-gray-400 mb-8">
        Describe your trading software requirement.
      </p>

      <div className="space-y-2">
        <label htmlFor="project-type" className="text-sm font-medium text-gray-400">
          Project Type <span className="text-red-500">*</span>
        </label>
        <select
          id="project-type"
          value={formData.projectType}
          onChange={(e) => onChange("projectType", e.target.value)}
          className={`w-full px-4 py-3 rounded-lg bg-white/5 border text-white focus:border-electric-cyan focus:outline-none transition-colors ${
            errors.projectType ? "border-red-500" : "border-gray-700"
          }`}
        >
          {PROJECT_TYPES.map((option) => (
            <option key={option.value} value={option.value} className="bg-[#0a0e20]">
              {option.label}
            </option>
          ))}
        </select>
        {errors.projectType && <p className="text-xs text-red-400">{errors.projectType}</p>}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">
            Platform <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            {["MT4", "MT5"].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => onChange("platform", p as any)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors border ${
                  formData.platform === p
                    ? "bg-electric-cyan/20 text-electric-cyan border-electric-cyan/50"
                    : "bg-white/5 text-gray-400 border-white/10 hover:bg-white/10 hover:text-white"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">
            Trading Instrument <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.instrument}
            onChange={(e) => onChange("instrument", e.target.value)}
            placeholder="EUR/USD, Gold, BTC/USD, etc."
            className={`w-full px-4 py-3 rounded-lg bg-white/5 border text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors ${
              errors.instrument ? "border-red-500" : "border-gray-700"
            }`}
          />
          {errors.instrument && <p className="text-xs text-red-400">{errors.instrument}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-400">
          Timeframe <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.timeframe}
          onChange={(e) => onChange("timeframe", e.target.value)}
          placeholder="M15, H1, D1, etc."
          className={`w-full px-4 py-3 rounded-lg bg-white/5 border text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors ${
            errors.timeframe ? "border-red-500" : "border-gray-700"
          }`}
        />
        {errors.timeframe && <p className="text-xs text-red-400">{errors.timeframe}</p>}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-400">
          Strategy Description <span className="text-red-500">*</span>
        </label>
        <textarea
          rows={4}
          value={formData.strategyDescription}
          onChange={(e) => onChange("strategyDescription", e.target.value)}
          placeholder="Describe your trading strategy, logic, and objectives..."
          className={`w-full px-4 py-3 rounded-lg bg-white/5 border text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors ${
            errors.strategyDescription ? "border-red-500" : "border-gray-700"
          }`}
        />
        {errors.strategyDescription && (
          <p className="text-xs text-red-400">{errors.strategyDescription}</p>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">
            Entry Conditions <span className="text-red-500">*</span>
          </label>
          <textarea
            rows={3}
            value={formData.entryConditions}
            onChange={(e) => onChange("entryConditions", e.target.value)}
            placeholder="What triggers a buy/sell entry?"
            className={`w-full px-4 py-3 rounded-lg bg-white/5 border text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors ${
              errors.entryConditions ? "border-red-500" : "border-gray-700"
            }`}
          />
          {errors.entryConditions && (
            <p className="text-xs text-red-400">{errors.entryConditions}</p>
          )}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">
            Exit Conditions <span className="text-red-500">*</span>
          </label>
          <textarea
            rows={3}
            value={formData.exitConditions}
            onChange={(e) => onChange("exitConditions", e.target.value)}
            placeholder="When should positions be closed?"
            className={`w-full px-4 py-3 rounded-lg bg-white/5 border text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors ${
              errors.exitConditions ? "border-red-500" : "border-gray-700"
            }`}
          />
          {errors.exitConditions && (
            <p className="text-xs text-red-400">{errors.exitConditions}</p>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">Stop Loss</label>
          <input
            type="text"
            value={formData.stopLoss}
            onChange={(e) => onChange("stopLoss", e.target.value)}
            placeholder="e.g. 50 pips"
            className="w-full px-4 py-3 rounded-lg bg-white/5 border text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors border-gray-700"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">Take Profit</label>
          <input
            type="text"
            value={formData.takeProfit}
            onChange={(e) => onChange("takeProfit", e.target.value)}
            placeholder="e.g. 100 pips"
            className="w-full px-4 py-3 rounded-lg bg-white/5 border text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors border-gray-700"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">Risk Management</label>
          <input
            type="text"
            value={formData.riskManagement}
            onChange={(e) => onChange("riskManagement", e.target.value)}
            placeholder="e.g. 2% risk per trade, max daily loss"
            className="w-full px-4 py-3 rounded-lg bg-white/5 border text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors border-gray-700"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">Lot Sizing</label>
          <input
            type="text"
            value={formData.lotSizing}
            onChange={(e) => onChange("lotSizing", e.target.value)}
            placeholder="e.g. Fixed 0.1 lot or dynamic"
            className="w-full px-4 py-3 rounded-lg bg-white/5 border text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors border-gray-700"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">
            Trailing Stop
          </label>
          <input
            type="text"
            value={formData.trailingStop}
            onChange={(e) => onChange("trailingStop", e.target.value)}
            placeholder="e.g. 20 pips trailing stop"
            className="w-full px-4 py-3 rounded-lg bg-white/5 border text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors border-gray-700"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">
            Indicators Used
          </label>
          <input
            type="text"
            value={formData.indicatorsUsed}
            onChange={(e) => onChange("indicatorsUsed", e.target.value)}
            placeholder="e.g. RSI, MACD, Bollinger Bands"
            className="w-full px-4 py-3 rounded-lg bg-white/5 border text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors border-gray-700"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-400">
          Additional Requirements
        </label>
        <textarea
          rows={3}
          value={formData.additionalRequirements}
          onChange={(e) => onChange("additionalRequirements", e.target.value)}
          placeholder="Any other details we should know..."
          className="w-full px-4 py-3 rounded-lg bg-white/5 border text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors border-gray-700"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">Budget</label>
          <select
            value={formData.budget}
            onChange={(e) => onChange("budget", e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-white/5 border text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors border-gray-700"
          >
            <option value="under-500">Under $500</option>
            <option value="500-1000">$500 - $1,000</option>
            <option value="1000-2500">$1,000 - $2,500</option>
            <option value="2500-5000">$2,500 - $5,000</option>
            <option value="5000-plus">$5,000+</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400">
            Expected Timeline
          </label>
          <select
            value={formData.timeline}
            onChange={(e) => onChange("timeline", e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-white/5 border text-white placeholder-gray-500 focus:border-electric-cyan focus:outline-none transition-colors border-gray-700"
          >
            <option value="1-2-weeks">1-2 Weeks</option>
            <option value="2-4-weeks">2-4 Weeks</option>
            <option value="1-2-months">1-2 Months</option>
            <option value="2-plus-months">2+ Months</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-400">File Attachments</label>
        <p className="text-xs text-gray-500 mb-2">
          Upload screenshots, documents, or code files. Accepted: PDF, PNG, JPG,
          TXT, MQ4, MQ5, MQH, PINE. Maximum {MAX_FILES} files, 10 MB each, 25 MB total.
        </p>
        <label
          htmlFor="quote-attachments"
          className="flex items-center gap-4 p-4 rounded-lg border-2 border-dashed border-gray-700 hover:border-electric-cyan/50 transition-colors cursor-pointer bg-white/5"
        >
          <Upload className="w-5 h-5 text-electric-cyan" />
          <span className="text-gray-300">Choose files</span>
          <input
            id="quote-attachments"
            type="file"
            multiple
            accept=".pdf,.png,.jpg,.jpeg,.txt,.mq4,.mq5,.mqh,.pine"
            onChange={onFileChange}
            className="hidden"
          />
        </label>
        {formData.attachments.length > 0 && (
          <div className="mt-3 space-y-1">
            {formData.attachments.map((file, index) => (
              <div key={`${file.name}-${index}`} className="flex items-center gap-2 px-3 py-1.5 rounded bg-white/10 text-xs text-gray-300">
                <FileText className="w-3 h-3 text-gray-500 mr-2" />
                <span className="truncate">{file.name}</span>
              </div>
            ))}
          </div>
        )}
        {errors.attachments && (
          <p className="text-xs text-red-400">{errors.attachments}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.ownershipConsent}
            onChange={(e) => onChange("ownershipConsent", e.target.checked)}
            className="w-4 h-4 text-electric-cyan border-gray-600 rounded focus:ring-electric-cyan"
          />
          <div className="text-sm text-gray-300 leading-relaxed">
            I confirm that I own or have permission to use the submitted
            strategy/code.<span className="text-red-500">*</span>
          </div>
        </label>
        {errors.ownershipConsent && (
          <p className="text-xs text-red-400">{errors.ownershipConsent}</p>
        )}
      </div>

      <div className="pt-8 flex justify-between items-center">
        <button
          type="button"
          onClick={onBack}
          className="px-8 py-3 rounded-lg border border-white/20 text-white hover:bg-white/10 transition-colors"
        >
          Back
        </button>
        <button
          type="button"
          onClick={onNext}
          className="px-8 py-3 rounded-lg bg-electric-cyan text-navy font-semibold hover:bg-electric-cyan/90 transition-colors shadow-lg shadow-electric-cyan/25 flex items-center gap-2"
        >
          Next <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  )
}

function ReviewSection({
  formData,
  onBack,
  onSubmit,
  isSubmitting,
  submitError,
}: {
  formData: QuoteFormData
  onBack: () => void
  onSubmit: (e: React.FormEvent) => void
  isSubmitting: boolean
  submitError: string
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold mb-2">Review &amp; Submit</h2>
      <p className="text-gray-400 mb-8">
        Please review your details before submitting.
      </p>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
        >
          <AlertCircle className="mt-0.5 w-4 h-4 shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="space-y-4">
        <ReviewRow label="Full Name" value={formData.fullName} />
        <ReviewRow label="Email" value={formData.email} icon={<Mail className="w-4 h-4" />} />
        <ReviewRow label="WhatsApp / Mobile" value={formData.whatsapp} icon={<Phone className="w-4 h-4" />} />
        <ReviewRow label="Country" value={formData.country} icon={<MapPin className="w-4 h-4" />} />
        <ReviewRow label="Project Type" value={getProjectTypeLabel(formData.projectType)} />
        <ReviewRow label="Platform" value={formData.platform} />
        <ReviewRow label="Instrument" value={formData.instrument} />
        <ReviewRow label="Timeframe" value={formData.timeframe} />
        <ReviewRow label="Budget" value={getBudgetLabel(formData.budget)} />
        <ReviewRow label="Timeline" value={getTimelineLabel(formData.timeline)} />
        <ReviewRow
          label="Attachments"
          value={
            formData.attachments.length > 0
              ? `${formData.attachments.length} file${formData.attachments.length === 1 ? "" : "s"}`
              : "None"
          }
        />
        <ReviewRow label="Strategy ownership" value="Confirmed" />
      </div>

      <div className="mt-8 p-6 rounded-2xl bg-white/5 border border-white/10">
        <h3 className="text-lg font-bold mb-3">Strategy Summary</h3>
        <p className="text-gray-400 text-sm leading-relaxed whitespace-pre-wrap break-words">
          {formData.strategyDescription || "Not provided"}
        </p>
      </div>

      <p className="text-xs text-gray-500 leading-relaxed">
        Your strategy details and files are stored privately and are only
        accessible to authorised administrators. We do not provide investment
        advice or guarantee trading results.
      </p>

      <div className="pt-4 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between sm:items-center">
        <button
          type="button"
          onClick={onBack}
          className="px-8 py-3 rounded-lg border border-white/20 text-white hover:bg-white/10 transition-colors"
        >
          Back
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-8 py-3 rounded-lg bg-electric-cyan text-navy font-semibold hover:bg-electric-cyan/90 transition-colors shadow-lg shadow-electric-cyan/25 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Submitting..." : "Submit Request"}
        </button>
      </div>
    </form>
  )
}

function ReviewRow({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-white/5 border border-white/10">
      <div className="flex items-center gap-3">
        {icon && <span>{icon}</span>}
        <span className="text-gray-400 text-sm">{label}</span>
      </div>
      <span className="text-white text-sm font-medium truncate max-w-xs">{value}</span>
    </div>
  )
}

function SuccessSection({
  submission,
}: {
  submission: { reference: string; warnings: string[] } | null
}) {
  return (
    <div className="text-center py-12">
      <div className="w-16 h-16 rounded-full bg-[#39ff14]/20 flex items-center justify-center text-[#39ff14] mx-auto mb-6">
        <CheckCircle className="w-8 h-8" />
      </div>
      <h2 className="text-2xl font-bold mb-3">Thank You!</h2>
      <p className="text-gray-400 mb-6 max-w-md mx-auto">
        Your quote request has been received and saved. Our team will review
        your details and contact you using your preferred method.
      </p>

      {submission && (
        <div className="mx-auto mb-6 max-w-md rounded-2xl border border-electric-cyan/30 bg-electric-cyan/5 p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-gray-400">
            Your enquiry reference
          </p>
          <p className="mt-2 font-mono text-xl font-bold text-electric-cyan">
            {submission.reference}
          </p>
          <p className="mt-2 text-xs text-gray-500">
            Please save this reference. Quote it in any follow-up email or
            message.
          </p>
        </div>
      )}

      {submission && submission.warnings.length > 0 && (
        <div className="mx-auto mb-6 max-w-md rounded-lg border border-amber-400/30 bg-amber-400/10 p-4 text-left text-xs text-amber-200">
          <p className="font-semibold">Some files could not be uploaded:</p>
          <ul className="mt-1 list-disc pl-4">
            {submission.warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
          <p className="mt-2">
            Your enquiry was still saved. Please contact us with the reference
            above and we will arrange another way to receive those files.
          </p>
        </div>
      )}

      <Link
        href="/services"
        className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-electric-cyan text-navy font-semibold hover:bg-electric-cyan/90 transition-colors shadow-lg shadow-electric-cyan/25"
      >
        Explore Services <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  )
}
