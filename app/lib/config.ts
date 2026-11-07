/**
 * Central business configuration for Mr.FardinAlgo.
 *
 * Update contact details, social links and site information here.
 * These values are used across the website (footer, contact page, quote form, metadata).
 *
 * Server-only secrets (Supabase service role, Resend API key, owner notification
 * email) are read from environment variables inside server-only modules and are
 * never bundled into browser JavaScript.
 */

import {
  MAX_FILES,
  MAX_FILE_SIZE,
  MAX_TOTAL_SIZE,
} from "@/lib/enquiries/validation"

export const siteConfig = {
  name: "Mr.FardinAlgo",
  tagline: "Your Strategy. Our Technology. Automated Trading.",
  description:
    "Professional custom trading software development services worldwide. MT4/MT5 Expert Advisors, Pine Script to MQL4/MQL5 conversion, custom indicators, EA debugging, and strategy automation.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ogImage: "/og-image.jpg",
  links: {
    twitter: "https://twitter.com/mrfardinalgo",
    linkedin: "https://linkedin.com/company/mrfardinalgo",
    telegram: "https://t.me/mrfardinalgo",
  },
} as const

export const businessContact = {
  email: "contact@mrfardinalgo.com",
  whatsapp: "+91 98765 43210",
  phone: "+91 98765 43210",
  address: {
    line1: "Trade Tower, Sector 62",
    city: "Noida",
    state: "Uttar Pradesh",
    postalCode: "201301",
    country: "India",
  },
  hours: "Mon - Sat, 10:00 AM - 7:00 PM IST",
} as const

export const services = [
  {
    id: "mt4-mt5-ea-development",
    title: "Custom MT4/MT5 EA Development",
    shortTitle: "MT4/MT5 Expert Advisors",
    description:
      "Custom Expert Advisor development for MetaTrader 4 and MetaTrader 5 platforms with full strategy implementation, risk management, and execution logic.",
    icon: "Code",
    category: "ea",
    platforms: ["MT4", "MT5"],
    features: [
      "Full strategy implementation",
      "Entry/exit logic coding",
      "Stop loss & take profit",
      "Trailing stop & break-even",
      "Lot sizing & risk management",
      "Alerts & notifications",
      "Source code (.mq4/.mq5) delivery",
      "Compiled ex4/ex5 files",
    ],
  },
  {
    id: "pine-script-conversion",
    title: "TradingView Pine Script Conversion",
    shortTitle: "Pine Script to MQL Conversion",
    description:
      "Seamless conversion of TradingView Pine Script strategies and indicators to MQL4/MQL5 for live and automated trading on MetaTrader.",
    icon: "Terminal",
    category: "conversion",
    platforms: ["MT4", "MT5"],
    features: [
      "Pine Script v4/v5 to MQL4/MQL5",
      "Strategy & indicator conversion",
      "Alert condition mapping",
      "Plot & visual element conversion",
      "Backtesting parity validation",
      "MQL source code delivery",
      "Installation guide",
    ],
  },
  {
    id: "custom-indicator-development",
    title: "Custom Indicator Development",
    shortTitle: "Custom Indicators",
    description:
      "Professional custom indicator development for MT4 and MT5 with advanced visualizations, multi-timeframe support, and custom alerts.",
    icon: "Zap",
    category: "indicator",
    platforms: ["MT4", "MT5"],
    features: [
      "Custom indicator logic",
      "Multi-timeframe support",
      "Visual plotting & colors",
      "Custom alerts & notifications",
      "Parameter inputs",
      "MT4/MT5 compatible",
      "Source code delivery",
    ].filter(Boolean),
  },
  {
    id: "ea-modification-debugging",
    title: "EA Modification and Debugging",
    shortTitle: "EA Debugging & Optimisation",
    description:
      "Expert debugging, modification, and performance optimisation of existing MetaTrader Expert Advisors and indicators.",
    icon: "Shield",
    category: "debugging",
    platforms: ["MT4", "MT5"],
    features: [
      "Bug fixing & error resolution",
      "Code optimisation",
      "Feature addition/modification",
      "Parameter tuning",
      "Execution speed improvement",
      "Backtesting & validation",
      "Code refactoring",
    ],
  },
] as const

export const pricingPackages = [
  {
    id: "starter",
    name: "Starter",
    description:
      "Ideal for simple strategies and single-indicator EAs. Get your trading idea automated quickly and affordably.",
    price: "Custom Quote",
    priceNote: "Pricing depends on strategy complexity",
    platforms: ["MT4", "MT5"],
    features: [
      "One strategy implementation",
      "Basic entry/exit logic",
      "Fixed stop loss & take profit",
      "Manual lot sizing",
      "Basic alerts",
      "Source code delivery",
      "3 days support after delivery",
      "1 revision included",
    ],
    cta: "Request Quote",
    popular: false,
  },
  {
    id: "professional",
    name: "Professional",
    description:
      "For medium-complexity strategies with multiple indicators, risk management, and advanced execution features.",
    price: "Custom Quote",
    priceNote: "Pricing depends on strategy complexity",
    platforms: ["MT4", "MT5"],
    features: [
      "Multiple strategy conditions",
      "Multiple indicators & filters",
      "Trailing stop & break-even",
      "Dynamic lot sizing & risk management",
      "Email & push notifications",
      "Time filters & session filters",
      "Source code delivery",
      "7 days support after delivery",
      "2 revisions included",
    ],
    cta: "Request Quote",
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description:
      "For complex multi-strategy EAs, institutional-grade risk management, Pine Script conversions, and full technical support.",
    price: "Custom Quote",
    priceNote: "Pricing depends on strategy complexity",
    platforms: ["MT4", "MT5", "TradingView"],
    features: [
      "Complex multi-strategy logic",
      "Custom indicators & Pine Script conversion",
      "Advanced risk management",
      "VPS setup & installation",
      "Priority email & WhatsApp support",
      "Backtesting & technical report",
      "Source code delivery",
      "14 days support after delivery",
      "Unlimited revisions during development",
    ],
    cta: "Request Quote",
    popular: false,
  },
] as const

export const portfolioProjects = [
  {
    id: "mt4-scalping-ea",
    title: "MT4 Scalping Expert Advisor",
    category: "mt4-ea",
    description:
      "High-frequency scalping EA for MT4 with tight spread filters, session-based trading, and dynamic lot sizing.",
    platforms: ["MT4"],
    image: "/projects/mt4-scalping.jpg",
    status: "Demo",
  },
  {
    id: "mt5-swing-ea",
    title: "MT5 Swing Trading EA",
    category: "mt5-ea",
    description:
      "Multi-timeframe swing trading EA for MT5 with RSI and moving average filters, trailing stop, and equity protection.",
    platforms: ["MT5"],
    image: "/projects/mt5-swing.jpg",
    status: "Demo",
  },
  {
    id: "pine-to-mql5-conversion",
    title: "Pine Script to MQL5 Conversion",
    category: "conversion",
    description:
      "Conversion of a TradingView Pine Script v5 strategy to MQL5 with alert condition mapping and backtesting parity.",
    platforms: ["MT5", "TradingView"],
    image: "/projects/pine-conversion.jpg",
    status: "Demo",
  },
  {
    id: "mt4-indicator-suite",
    title: "Custom MT4 Indicator Suite",
    category: "indicator",
    description:
      "Set of 5 custom MT4 indicators including trend, momentum, and volatility tools with multi-timeframe alerts.",
    platforms: ["MT4"],
    image: "/projects/mt4-indicators.jpg",
    status: "Demo",
  },
  {
    id: "mt5-news-ea",
    title: "MT5 News Trading EA",
    category: "mt5-ea",
    description:
      "News-based EA for MT5 with economic calendar filtering, spread widening protection, and slippage control.",
    platforms: ["MT5"],
    image: "/projects/mt5-news.jpg",
    status: "Demo",
  },
  {
    id: "mt4-martingale-ea",
    title: "MT4 Grid & Martingale EA",
    category: "mt4-ea",
    description:
      "Grid trading EA with martingale lot progression, max drawdown limits, and automatic recovery mode.",
    platforms: ["MT4"],
    image: "/projects/mt4-grid.jpg",
    status: "Demo",
  },
] as const

/**
 * Business configuration shared by the public site and the admin console.
 *
 * Placeholders:
 *   - Business contact details in `businessContact` above.
 *   - Social profile URLs in `siteConfig.links`.
 *   - The owner notification email is supplied at runtime through the
 *     server-only OWNER_NOTIFICATION_EMAIL environment variable.
 */
export const businessConfig = {
  name: siteConfig.name,
  tagline: siteConfig.tagline,
  description: siteConfig.description,
  contact: businessContact,
  social: siteConfig.links,
  supportedPlatforms: ["MT4", "MT5", "TradingView"] as const,
  serviceCategories: services.map((service) => ({
    id: service.id,
    title: service.title,
  })),
  enquiry: {
    referencePrefix: "MFA",
    maxFiles: MAX_FILES,
    maxFileSizeMb: MAX_FILE_SIZE / (1024 * 1024),
    maxTotalSizeMb: MAX_TOTAL_SIZE / (1024 * 1024),
  },
} as const

export const faqItems = [
  {
    id: "1",
    question: "What platforms do you develop for?",
    answer:
      "We develop custom Expert Advisors and indicators for MetaTrader 4 (MT4) and MetaTrader 5 (MT5), and convert TradingView Pine Script strategies to MQL4/MQL5.",
  },
  {
    id: "2",
    question: "Do you provide source code?",
    answer:
      "Yes. All deliverables include the full MQL4/MQL5 source code (.mq4/.mq5) along with compiled files (.ex4/.ex5) and an installation guide.",
  },
  {
    id: "3",
    question: "How long does development take?",
    answer:
      "Delivery time depends on strategy complexity. Simple EAs typically take 3-7 business days, while complex multi-strategy EAs may take 2-4 weeks. We provide a timeline estimate after reviewing your requirements.",
  },
  {
    id: "4",
    question: "Do you offer support after delivery?",
    answer:
      "Yes. All packages include post-delivery support (3, 7, or 14 days depending on the package) for bug fixes and minor adjustments.",
  },
  {
    id: "5",
    question: "Can you convert my Pine Script strategy?",
    answer:
      "Yes. We convert TradingView Pine Script v4/v5 strategies and indicators to MQL4/MQL5, preserving alert conditions and plotting behavior as closely as possible.",
  },
  {
    id: "6",
    question: "Do you guarantee profits?",
    answer:
      "No. We develop trading software based on your strategy, but we do not guarantee profits, trading results, or performance. Trading involves risk.",
  },
  {
    id: "7",
    question: "How do I request a quote?",
    answer:
      "Fill out the Request a Quote form with your strategy details, platform preference, and requirements. We will review and respond with a custom quote and timeline.",
  },
] as const
