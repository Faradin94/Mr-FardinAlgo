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
  email: "fardinawati94@gmail.com",
  whatsapp: "+91 7892036423",
  phone: "+91 7892036423",
  address: {
    line1: "Belagavi",
    city: "Karnataka",
    state: "India",
    postalCode: "",
    country: "",
  },
  hours: "Monday – Saturday, 10:00 AM – 10:00 PM IST",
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

export const pricingServices = [
  {
    id: "mt4-ea-development",
    name: "MT4 Expert Advisor Development",
    startingPrice: 69,
    description:
      "Custom MetaTrader 4 Expert Advisor development with full strategy implementation, entry/exit logic, risk management, and MQL4 source code delivery.",
    features: [
      "Custom EA strategy implementation",
      "Entry/exit signal coding",
      "Stop loss & take profit logic",
      "Trailing stop & break-even",
      "Lot sizing & risk management",
      "Alerts & notifications",
      "MQL4 source code delivery",
      "Compiled ex4 file",
    ],
    platforms: ["MT4"],
    projectType: "ea-development",
  },
  {
    id: "mt5-ea-development",
    name: "MT5 Expert Advisor Development",
    startingPrice: 69,
    description:
      "Custom MetaTrader 5 Expert Advisor development with advanced features, multi-currency/multi-timeframe support, and MQL5 source code delivery.",
    features: [
      "Custom EA strategy implementation",
      "Entry/exit signal coding",
      "Stop loss & take profit logic",
      "Trailing stop & break-even",
      "Lot sizing & dynamic risk management",
      "Alerts & push notifications",
      "MQL5 source code delivery",
      "Compiled ex5 file",
    ],
    platforms: ["MT5"],
    projectType: "ea-development",
  },
  {
    id: "tradingview-indicator",
    name: "TradingView Indicator Development",
    startingPrice: 15,
    description:
      "Custom TradingView Pine Script indicator with visual plotting, custom alerts, and multi-timeframe support.",
    features: [
      "Custom Pine Script v4/v5 indicator",
      "Visual plotting & colors",
      "Custom alert conditions",
      "Multi-timeframe support",
      "Parameter inputs",
      "Source code delivery",
      "Installation guide",
    ],
    platforms: ["TradingView"],
    projectType: "indicator-development",
  },
  {
    id: "pine-script-strategy",
    name: "Pine Script Strategy Development",
    startingPrice: 19,
    description:
      "Custom TradingView Pine Script strategy with entry/exit logic, backtesting parity, and alert condition mapping.",
    features: [
      "Custom Pine Script strategy",
      "Entry/exit signal logic",
      "Stop loss & take profit",
      "Alert condition mapping",
      "Backtesting parity validation",
      "Source code delivery",
      "Installation guide",
    ],
    platforms: ["TradingView"],
    projectType: "pine-conversion",
  },
  {
    id: "indicator-to-ea-conversion",
    name: "Indicator-to-EA Conversion",
    startingPrice: 39,
    description:
      "Convert your TradingView indicator or Pine Script strategy into a MetaTrader Expert Advisor with full automation.",
    features: [
      "Pine Script to MQL4/MQL5 conversion",
      "Strategy automation",
      "Entry/exit signal logic",
      "Stop loss & take profit",
      "Risk management integration",
      "MQL source code delivery",
      "Installation guide",
    ],
    platforms: ["MT4", "MT5", "TradingView"],
    projectType: "pine-conversion",
  },
  {
    id: "ea-modification",
    name: "Existing EA Modification",
    startingPrice: 19,
    description:
      "Modify your existing MetaTrader Expert Advisor: add features, adjust parameters, or optimise performance.",
    features: [
      "Feature addition/modification",
      "Parameter tuning",
      "Code optimisation",
      "Execution speed improvement",
      "Bug fixing & error resolution",
      "Code refactoring",
      "Source code delivery",
    ],
    platforms: ["MT4", "MT5"],
    projectType: "ea-modification",
  },
  {
    id: "ea-bug-fixing",
    name: "EA Bug Fixing & Troubleshooting",
    startingPrice: 29,
    description:
      "Diagnose and fix errors in your existing MetaTrader EA, including crashes, wrong signals, and execution issues.",
    features: [
      "Error diagnosis & resolution",
      "Signal accuracy fixes",
      "Execution issue troubleshooting",
      "Code optimisation",
      "Parameter tuning",
      "Backtesting & validation",
      "Source code delivery",
    ],
    platforms: ["MT4", "MT5"],
    projectType: "ea-modification",
  },
  {
    id: "custom-trading-automation",
    name: "Custom Trading Automation",
    startingPrice: 89,
    description:
      "Complete end-to-end trading automation from strategy concept to deployed Expert Advisor with advanced risk management and VPS setup.",
    features: [
      "Full strategy implementation",
      "Advanced risk management",
      "VPS setup & installation",
      "Priority support",
      "Backtesting & technical report",
      "Source code delivery",
      "Unlimited revisions during development",
    ],
    platforms: ["MT4", "MT5"],
    projectType: "ea-development",
  },
] as const

export const PRICING_DISCLAIMER =
  "All prices are starting prices. Final pricing depends on strategy complexity, required features, development time, and project requirements. Contact us for a custom quotation."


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
