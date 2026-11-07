import LegalPage from "@/components/legal/LegalPage"
import { pageSeo } from "@/lib/seo"

export const metadata = pageSeo({
  title: "Terms of Service",
  description:
    "Draft terms of service for Mr.FardinAlgo trading software development services, covering trading risk, confidentiality, intellectual property, and liability.",
  path: "/terms-of-service",
})

const sections = [
  {
    heading: "1. Agreement to these terms",
    paragraphs: [
      "These terms govern the use of this website and the custom trading software development services offered by Mr.FardinAlgo, including MT4/MT5 Expert Advisors, TradingView Pine Script conversion, custom indicators, and EA modification or debugging.",
      "By using the website, requesting a quote, or engaging our services, you agree to these terms to the extent permitted by applicable law. If you do not agree, do not use the website or services. These terms are a draft and must be reviewed by qualified legal counsel before publication.",
    ],
  },
  {
    heading: "2. Services",
    paragraphs: [
      "We provide custom software development and technical consulting services for trading platforms. The specific scope, deliverables, assumptions, dependencies, exclusions, timeline, and fees for a project are set out in an individual quote, proposal, statement of work, or written agreement.",
      "Descriptions on this website are general and do not create a binding obligation to deliver a particular feature unless it is included in the agreed project scope. Third-party platform changes, broker limitations, and data quality issues may affect what can be delivered.",
    ],
  },
  {
    heading: "3. No investment advice or portfolio management",
    paragraphs: [
      "We are not a broker, investment adviser, fund manager, or portfolio manager. We do not provide investment advice, trading recommendations, signals, discretionary trading, or account management.",
      "Any strategy logic, parameters, or examples discussed during a project are technical inputs supplied or confirmed by you. You are responsible for deciding whether a strategy, product, or trading approach is suitable for your circumstances and for seeking independent professional advice where appropriate.",
    ],
  },
  {
    heading: "4. Quotes, fees, and payment",
    paragraphs: [
      "Quotes are prepared individually and remain subject to the assumptions and validity period stated in the quote. Fees, milestone payments, currencies, taxes, and payment methods are set out in the applicable quote or written agreement.",
      "Work may begin only after the agreed deposit or approval has been received. Additional work outside the agreed scope may require a separate quote or change order. Late or failed payments may result in suspension of work or withholding of deliverables, subject to applicable law.",
    ],
  },
  {
    heading: "5. Client responsibilities and lawful use",
    paragraphs: [
      "You agree to provide accurate requirements, timely feedback, and the materials needed to perform the services. You are responsible for ensuring that you have the right to use, modify, and share any strategy, code, data, or file you provide.",
      "You agree not to use our services or deliverables for unlawful trading, market manipulation, fraud, circumvention of platform rules, or any purpose that infringes the rights of another person. You are responsible for complying with the rules of your broker, platform, and jurisdiction.",
    ],
  },
  {
    heading: "6. Delivery, testing, and acceptance",
    paragraphs: [
      "Deliverables are provided in the format described in the agreed scope. Unless stated otherwise, delivery may include source files, compiled files, and setup documentation.",
      "You are responsible for testing deliverables in a demo environment and for verifying behaviour with your broker, symbols, account settings, and execution conditions before using them on a live account. Acceptance periods and revision rights should be defined in the applicable quote or agreement.",
    ],
  },
  {
    heading: "7. Revisions, maintenance, and support",
    paragraphs: [
      "Revisions, bug fixes, maintenance, and ongoing support are provided only to the extent stated in the agreed scope or a separate support arrangement. Changes caused by new requirements, third-party platform updates, broker changes, or user modifications may be treated as new work.",
      "Support does not include guaranteeing trading outcomes, recovering losses, or resolving issues caused by third-party software, connectivity, or market conditions.",
    ],
  },
  {
    heading: "8. Intellectual property",
    paragraphs: [
      "Unless otherwise agreed in writing, you retain ownership of your strategy, data, and materials. We retain ownership of our pre-existing tools, code libraries, know-how, and general development techniques.",
      "Ownership of custom deliverables and the licence terms for their use should be defined in the applicable agreement. We will not display your project, strategy, or code in a portfolio or marketing material without your permission.",
      "MetaTrader, MQL4, MQL5, TradingView, Pine Script, and other product names are trademarks or property of their respective owners. We are not affiliated with or endorsed by those owners unless expressly stated.",
    ],
  },
  {
    heading: "9. Confidentiality",
    paragraphs: [
      "Each party should protect the other party's non-public information and use it only for the purpose of the engagement. This includes strategy logic, source code, project specifications, business information, and uploaded files.",
      "Confidentiality obligations do not apply to information that is already public, independently developed without use of the other party's materials, or required to be disclosed by law. Confidentiality obligations may survive the end of the engagement.",
    ],
  },
  {
    heading: "10. Trading risk and no performance guarantees",
    paragraphs: [
      "Trading foreign exchange, contracts for difference, and other leveraged products involves a high level of risk and may not be suitable for everyone. You may lose some or all of your capital, and in some cases lose more than your initial deposit.",
      "Backtests, hypothetical results, optimisations, and historical simulations have inherent limitations. They do not reflect all market conditions, execution delays, slippage, spreads, commissions, liquidity constraints, or technical failures, and they do not guarantee future results.",
      "We make no guarantee of profitability, specific returns, win rates, drawdown limits, or freedom from defects. Any software deliverable is a technical tool, and you use it at your own risk.",
    ],
  },
  {
    heading: "11. Third-party platforms and services",
    paragraphs: [
      "Our services may involve third-party platforms, brokers, data feeds, hosting providers, or tools. We do not control and are not responsible for their availability, accuracy, terms, fees, or changes.",
      "You are responsible for maintaining appropriate accounts, licences, virtual private servers, and backups. We are not responsible for losses caused by outages, platform restrictions, broker actions, or connectivity failures.",
    ],
  },
  {
    heading: "12. Limitation of liability",
    paragraphs: [
      "To the maximum extent permitted by applicable law, we are not liable for indirect, incidental, special, consequential, or punitive damages, or for lost profits, lost trading opportunities, lost data, or business interruption arising from the use of the website or services.",
      "Our total aggregate liability for a claim relating to a project should be limited as set out in the applicable agreement. Nothing in these terms is intended to exclude liability that cannot lawfully be excluded, and the final wording must be reviewed for the governing jurisdiction.",
    ],
  },
  {
    heading: "13. Indemnification",
    paragraphs: [
      "To the extent permitted by applicable law, you agree to indemnify and hold harmless the business and its personnel from claims, losses, or expenses arising from your materials, your unlawful use of the services, or your breach of these terms.",
      "This provision is a draft and must be reviewed to ensure it is enforceable and appropriate for the governing jurisdiction.",
    ],
  },
  {
    heading: "14. Termination",
    paragraphs: [
      "Either party may end an engagement in accordance with the applicable agreement. Fees for work already performed and expenses already incurred remain payable unless the agreement states otherwise.",
      "On termination, each party should return or delete confidential materials as agreed, subject to legal, accounting, and dispute-resolution retention requirements.",
    ],
  },
  {
    heading: "15. Governing law and disputes",
    paragraphs: [
      "These terms and any engagement should be governed by the laws of [Governing jurisdiction], without regard to conflict-of-law rules. The courts or dispute-resolution forum located in [Governing jurisdiction] should have jurisdiction unless another forum is agreed in writing.",
      "Before starting formal proceedings, the parties should attempt to resolve disputes in good faith through written notice and discussion.",
    ],
  },
  {
    heading: "16. Changes to these terms",
    paragraphs: [
      "These terms may be updated to reflect changes in the services, website, or applicable law. The updated version should be published with a revised effective date. Changes do not retroactively alter an agreed statement of work unless the parties agree in writing.",
    ],
  },
  {
    heading: "17. Contact and legal review",
    paragraphs: [
      "Questions about these terms should be directed to [Business email address] or through the website contact page.",
      "This document is a draft template and is not legal advice. Business identity, contact details, jurisdiction, liability limits, indemnity wording, dispute resolution, and consumer-law requirements must be reviewed and completed by qualified legal counsel before publication.",
    ],
  },
] as const

export default function TermsOfServicePage() {
  return (
    <LegalPage
      title="Terms of Service"
      subtitle="Draft terms for custom trading software development engagements, risk, confidentiality, and intellectual property."
      lastUpdated="5 November 2026"
      sections={sections}
    />
  )
}
