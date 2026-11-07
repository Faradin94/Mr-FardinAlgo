"use client"

import { motion, AnimatePresence } from "framer-motion"
import React from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

interface FAQAccordionProps {
  faqItems: ReadonlyArray<{ id: string; question: string; answer: string }>
}

export default function FAQAccordion({
  faqItems,
}: FAQAccordionProps) {
  const [openId, setOpenId] = React.useState<string | null>(null)

  return (
    <div className="space-y-4">
      {faqItems.map((faq) => {
        const isOpen = openId === faq.id
        return (
          <motion.div
            key={faq.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            className="group rounded-2xl bg-[#111827] border border-gray-800 overflow-hidden transition-all hover:border-electric-cyan/50"
          >
            <button
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              aria-expanded={isOpen}
              aria-controls={`faq-${faq.id}`}
            >
              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                {isOpen ? (
                  <ChevronUp className="w-5 h-5 text-electric-cyan" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                )}
              </motion.div>
              <span className="text-gray-300 font-medium text-lg">
                {faq.question}
              </span>
            </button>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-gray-800 bg-[#0f1428]"
                >
                  <div className="px-6 pb-6">
                    <p className="text-gray-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )
      })}
    </div>
  )
}
