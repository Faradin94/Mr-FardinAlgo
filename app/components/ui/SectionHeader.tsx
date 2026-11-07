"use client"

import { motion } from "framer-motion"
import React from "react"

interface SectionHeaderProps {
  title: string
  subtitle?: string | React.ReactNode
  titleColor?: string
  className?: string
  as?: "h1" | "h2"
}

export default function SectionHeader({
  title,
  subtitle,
  titleColor = "text-electric-cyan",
  className,
  as = "h2",
}: SectionHeaderProps) {
  const Heading = as

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`text-center mb-12 ${className ?? ""}`}
    >
      <Heading className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight ${titleColor}`}>
        {title}
      </Heading>
      {subtitle && (
        <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
