import LegalPage from "@/components/legal/LegalPage"
import { pageSeo } from "@/lib/seo"

export const metadata = pageSeo({
  title: "Privacy Policy",
  description:
    "Draft privacy policy for Mr.FardinAlgo trading software development services, covering customer data, strategy confidentiality, uploaded files, and risk.",
  path: "/privacy-policy",
})

const sections = [
  {
    heading: "1. Who we are",
    paragraphs: [
      "Mr.FardinAlgo provides custom trading software development services, including MT4/MT5 Expert Advisors, TradingView Pine Script conversion, custom indicators, and EA modification or debugging.",
      "For the purposes of this draft, the responsible business is [Business legal name], with its registered address at [Registered business address] and contact email at [Business email address]. These details must be verified and completed before this policy is published.",
    ],
  },
  {
    heading: "2. Scope of this policy",
    paragraphs: [
      "This policy describes how information may be collected, used, stored, and shared when you visit this website, contact us, request a quote, submit project requirements, or receive our services.",
      "It applies to information provided through the website and through related communication channels such as email, messaging applications, and file-sharing services. It does not govern third-party websites or platforms that we do not control.",
    ],
  },
  {
    heading: "3. Information you provide",
    paragraphs: [
      "We may collect information that you choose to provide, including:",
    ],
    bullets: [
      "Contact details such as your name, email address, WhatsApp or mobile number, and country.",
      "Project information such as trading strategy descriptions, rules, parameters, specifications, platform preferences, deadlines, and budget ranges.",
      "Technical materials such as source code, indicator or Expert Advisor files, screenshots, logs, error reports, backtest results, and other attachments you upload or send.",
      "Correspondence and support messages, including the content of enquiries and the record of our responses.",
      "Basic technical information that a web server or hosting provider may record, such as request logs, browser type, and approximate location derived from an IP address.",
    ],
  },
  {
    heading: "4. How we use information",
    paragraphs: [
      "Information may be used to respond to enquiries, prepare quotes, assess project requirements, deliver and support the services, maintain business records, improve our services, and meet legal or accounting obligations.",
      "We do not sell your personal information. We do not use your strategy or project materials for advertising, and we do not publish them as examples without your permission.",
    ],
  },
  {
    heading: "5. Strategy confidentiality and project materials",
    paragraphs: [
      "Non-public trading strategy logic, source code, specifications, and uploaded project files are treated as confidential business information. Access is limited to the people who need the information to evaluate, quote, develop, test, or support your project.",
      "We may use subcontractors or service providers where necessary to deliver a project. Where this happens, they are expected to handle project materials confidentially and only for the purpose of the engagement.",
      "Confidentiality obligations do not apply to information that is already public, independently developed without use of your materials, or required to be disclosed by law. No method of transmission or storage can be guaranteed to be completely secure.",
    ],
  },
  {
    heading: "6. Uploaded files and attachments",
    paragraphs: [
      "Files you upload or send are used to understand your requirements and to perform the agreed services. Please do not upload broker account passwords, trading account credentials, private keys, payment card details, or other secrets that are not needed for the project.",
      "Where possible, remove or redact sensitive information before sending files. If a file is no longer needed, you may ask us to delete it, subject to any legal, accounting, or dispute-resolution retention requirements.",
    ],
  },
  {
    heading: "7. Sharing and disclosure",
    paragraphs: [
      "Information may be shared with service providers that help operate the website or deliver the services, such as hosting providers, email providers, file storage providers, and development collaborators. It may also be disclosed where required by law, to protect legal rights, or in connection with a business transfer.",
      "We do not authorise service providers to use personal information for their own independent marketing. Third-party platforms you use, such as MetaTrader brokers, TradingView, email providers, or messaging services, operate under their own terms and privacy policies.",
    ],
  },
  {
    heading: "8. Data retention",
    paragraphs: [
      "Information is retained for as long as reasonably necessary to respond to enquiries, deliver services, provide support, maintain business records, resolve disputes, and comply with legal obligations.",
      "Retention periods may vary depending on the type of information and the applicable jurisdiction. When information is no longer required, it should be deleted or anonymised where practical.",
    ],
  },
  {
    heading: "9. Security",
    paragraphs: [
      "Reasonable technical and organisational measures are intended to protect information against unauthorised access, loss, misuse, or alteration. These measures may include access controls, secure transmission where available, and limiting access to project materials.",
      "No website, email system, or storage method is completely secure. You provide information at your own risk and should avoid sending credentials or highly sensitive personal data unless it is strictly necessary and an appropriate secure method has been agreed.",
    ],
  },
  {
    heading: "10. Cookies and analytics",
    paragraphs: [
      "This website may use essential cookies or similar technologies required for basic functionality. If analytics, advertising, or other non-essential cookies are added in the future, this policy and any required consent mechanism should be updated before those tools are enabled.",
      "You can control cookies through your browser settings. Disabling essential cookies may affect how parts of the website function.",
    ],
  },
  {
    heading: "11. Your rights",
    paragraphs: [
      "Depending on your jurisdiction, you may have rights to request access to, correction of, or deletion of your personal information, or to object to or restrict certain processing. You may also have the right to withdraw consent where processing is based on consent.",
      "To make a request, use the contact details below. We may need to verify your identity before acting on a request. These rights are subject to applicable legal exceptions and record-keeping obligations.",
    ],
  },
  {
    heading: "12. International transfers",
    paragraphs: [
      "Our services are offered worldwide, and service providers or collaborators may be located in countries other than yours. As a result, information may be processed in a different jurisdiction with different data protection laws.",
      "Where required, appropriate safeguards should be considered before transferring personal information internationally. The final policy should describe the safeguards actually used.",
    ],
  },
  {
    heading: "13. Children's privacy",
    paragraphs: [
      "The website and services are intended for business and professional users and are not directed at children. We do not knowingly collect personal information from children. If you believe a child has provided personal information, please contact us so that it can be reviewed and removed where appropriate.",
    ],
  },
  {
    heading: "14. Trading risk and no investment advice",
    paragraphs: [
      "Mr.FardinAlgo provides software development services. We are not a broker, investment adviser, fund manager, or portfolio manager, and we do not provide investment advice, trading recommendations, or discretionary account management.",
      "Trading foreign exchange, contracts for difference, and other leveraged products involves a high level of risk and may not be suitable for everyone. You can lose more than your initial deposit with some products. Past performance, backtests, and hypothetical results do not guarantee future results.",
      "Any software we develop is a technical tool. You remain responsible for testing it, understanding its behaviour, and deciding whether and how to use it. We make no guarantee of profitability, specific returns, or freedom from errors.",
    ],
  },
  {
    heading: "15. Changes to this policy",
    paragraphs: [
      "This draft may be updated to reflect changes in the website, services, service providers, or applicable law. The updated version should be published with a revised effective date. Where changes are material, additional notice may be appropriate.",
    ],
  },
  {
    heading: "16. Contact and legal review",
    paragraphs: [
      "Questions about this policy or requests relating to personal information should be directed to [Business email address] or through the website contact page.",
      "This document is a draft template and is not legal advice. Business identity, contact details, jurisdiction-specific rights, retention periods, international transfer safeguards, and consent requirements must be reviewed and completed by qualified legal counsel before publication.",
    ],
  },
] as const

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      subtitle="How Mr.FardinAlgo handles personal information, customer strategies, and uploaded project files."
      lastUpdated="5 November 2026"
      sections={sections}
    />
  )
}
