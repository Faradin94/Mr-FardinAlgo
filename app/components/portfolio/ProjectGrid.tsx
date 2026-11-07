"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import React from "react"
import {
  Code,
  Terminal,
  Zap,
  Monitor,
  CheckCircle,
  ArrowUpRight,
} from "lucide-react"
import { portfolioProjects } from "@/lib/config"

type FilterCategory = "all" | "mt4-ea" | "mt5-ea" | "indicator" | "conversion"

const filterOptions: { value: FilterCategory; label: string; icon: React.ElementType }[] = [
  { value: "all", label: "All Projects", icon: Monitor },
  { value: "mt4-ea", label: "MT4 Expert Advisors", icon: Code },
  { value: "mt5-ea", label: "MT5 Expert Advisors", icon: Terminal },
  { value: "indicator", label: "Indicators", icon: Zap },
  { value: "conversion", label: "Pine Script Conversions", icon: CheckCircle },
]

interface ProjectGridProps {
  projects: typeof portfolioProjects
}

export default function ProjectGrid({ projects }: ProjectGridProps) {
  const [activeFilter, setActiveFilter] = React.useState<FilterCategory>("all")

  const filteredProjects = projects.filter(
    (p) => activeFilter === "all" || p.category === activeFilter
  )

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {filterOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setActiveFilter(opt.value)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
              activeFilter === opt.value
                ? "bg-electric-cyan text-navy border-electric-cyan shadow-lg shadow-electric-cyan/25"
                : "border-white/10 text-gray-400 hover:border-white/30 hover:text-white hover:bg-white/5"
            }`}
          >
            <opt.icon className="w-4 h-4 mr-2" />
            {opt.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative rounded-2xl overflow-hidden bg-[#111827] border border-gray-800 hover:border-electric-cyan/50 transition-all duration-500"
          >
            <div className="relative h-48 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900/50 to-navy/80" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(0,229,255,0.26),transparent_50%),radial-gradient(circle_at_75%_70%,rgba(57,255,20,0.16),transparent_50%)] opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
              <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-white/10 text-xs text-white/70 border border-white/20 backdrop-blur-sm">
                {project.status}
              </span>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                {project.platforms.map((p) => (
                  <span
                    key={p}
                    className="px-2 py-0.5 rounded bg-white/5 text-[10px] text-gray-400 font-mono border border-white/10"
                  >
                    {p}
                  </span>
                ))}
              </div>
              <h2 className="text-lg font-bold mb-1 group-hover:text-electric-cyan transition-colors">
                {project.title}
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">Demo Project</span>
                <Link
                  href="/request-a-quote"
                  className="text-xs font-medium text-electric-cyan hover:text-neon-green transition-colors flex items-center gap-1"
                >
                  Request Similar <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-400">No projects found in this category.</p>
        </div>
      )}
    </div>
  )
}
