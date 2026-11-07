"use client"

import { useState, useEffect, useCallback } from "react"
import { motion } from "framer-motion"
import { useReducedMotion } from "framer-motion"
import { Quote as QuoteIcon, ChevronLeft, ChevronRight } from "lucide-react"

const quotes = [
  "Discipline builds the strategy. Automation helps you follow it.",
  "Successful trading begins with a plan, not an impulse.",
  "Let technology handle repetition while you focus on the bigger picture.",
  "A well-defined strategy deserves well-engineered execution.",
  "Trade with a plan. Automate with purpose.",
  "Consistency comes from following rules, not chasing emotions.",
]

export default function TradingInspiration() {
  const [index, setIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const isReducedMotion = useReducedMotion() ?? false

  // Auto-rotate every 7 seconds unless reduced motion is preferred
  useEffect(() => {
    if (isReducedMotion || !isPlaying) return
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % quotes.length)
    }, 7000)
    return () => clearInterval(timer)
  }, [isPlaying, isReducedMotion])

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % quotes.length)
  }, [])
  const prev = useCallback(() => {
    setIndex((prev) => (prev - 1 + quotes.length) % quotes.length)
  }, [])

  return (
    <section
      id="trading-inspiration"
      className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
      aria-labelledby="inspiration-heading"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#080D18] via-[#0f1A2B] to-[#080D18]" />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/4 w-[700px] h-[700px] rounded-full bg-emerald/5 blur-[120px] -translate-x-1/2"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 right-1/4 w-[600px] h-[600px] rounded-full bg-cyan/5 blur-[120px] translate-x-1/2"
      />

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center gap-3 mb-12">
          <h2 id="inspiration-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink">
            Trading Inspiration
          </h2>
          <span className="px-3 py-1 rounded-full border border-emerald/20 text-emerald text-xs font-semibold">
            Quotes
          </span>
        </div>

        <motion.div
          className="relative max-w-2xl mx-auto min-h-[220px]"
        >
          {quotes.map((quote, i) => (
            <motion.div
              key={quote}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              className={`absolute inset-0 flex flex-col items-center justify-center ${
                i === index ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
              style={{ transition: isReducedMotion ? "none" : undefined }}
            >
              <QuoteIcon className="w-9 h-9 mb-6 text-emerald/30" />
              <blockquote className="text-2xl sm:text-3xl font-light italic text-ink leading-relaxed text-balance max-w-lg mx-auto">
                “{quote}”
              </blockquote>
            </motion.div>
          ))}
        </motion.div>

        {/* Navigation dots */}
        <div className="mt-12 flex items-center justify-center gap-2.5">
          {quotes.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to quote ${i + 1}`}
              aria-pressed={i === index}
              className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                i === index ? "bg-emerald" : "bg-border hover:bg-ink-muted"
              }`}
            />
          ))}
        </div>

        {/* Navigation arrows */}
        <div className="mt-16 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            onKeyDown={(e) => e.key === "Enter" && prev()}
            aria-label="Previous quote"
            className="w-10 h-10 rounded-full border border-border bg-surface flex items-center justify-center text-ink-muted hover:text-ink hover:border-emerald/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? "Pause rotation" : "Resume rotation"}
            className="w-10 h-10 rounded-full border border-border bg-surface flex items-center justify-center text-ink-muted hover:text-ink hover:border-emerald/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
          >
            {isPlaying ? (
              <motion.span
                animate={{ width: [4, 0, 4, 0], height: [4, 0, 4, 0] }}
                transition={{
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 1,
                  times: [0, 0.5, 0.5, 1],
                }}
                className="bg-current rounded-full"
              />
            ) : (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="3"
                aria-hidden="true"
              >
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            )}
          </button>
          <button
            onClick={next}
            onKeyDown={(e) => e.key === "Enter" && next()}
            aria-label="Next quote"
            className="w-10 h-10 rounded-full border border-border bg-surface flex items-center justify-center text-ink-muted hover:text-ink hover:border-emerald/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-12 text-xs text-ink-muted max-w-2xl mx-auto leading-relaxed">
          These quotes reflect our trading philosophy. Automation follows your
          predefined trading rules — it does not guarantee profits, accuracy,
          or risk-free results.
        </p>
      </div>
    </section>
  )
}
