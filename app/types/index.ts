export interface Service {
  id: string
  title: string
  description: string
  icon?: string
}

export interface ContactForm {
  name: string
  email: string
  company?: string
  message: string
  serviceInterest?: string
}

export interface Project {
  id: string
  title: string
  description: string
  tech: string[]
  year: number
}

export interface Testimonial {
  id: string
  name: string
  company: string
  text: string
  rating: number
}

/* Extended types for Phase 2 */

export interface ServiceDetail {
  id: string
  title: string
  shortTitle: string
  description: string
  icon: string
  category: string
  platforms: ReadonlyArray<string>
  features: ReadonlyArray<string>
}

export interface PricingPackage {
  id: string
  name: string
  description: string
  price: string
  priceNote: string
  platforms: ReadonlyArray<string>
  features: ReadonlyArray<string>
  cta: string
  popular?: boolean
}

export interface PortfolioProject {
  id: string
  title: string
  category: string
  description: string
  platforms: string[]
  image: string
  status: string
}

export interface FAQItem {
  id: string
  question: string
  answer: string
}

export interface QuoteFormData {
  // Customer information
  fullName: string
  email: string
  whatsapp: string
  country: string
  preferredContact: string

  // Project information
  platform: string
  instrument: string
  timeframe: string
  strategyDescription: string
  entryConditions: string
  exitConditions: string
  stopLoss: string
  takeProfit: string
  lotSizing: string
  trailingStop: string
  indicatorsUsed: string
  additionalRequirements: string
  budget: string
  timeline: string

  // File attachments
  attachments: File[]

  // Consent
  ownershipConsent: boolean
}

export interface NavItem {
  href: string
  label: string
}
