"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"

interface ServiceCardProps {
  title: string
  description: string
  icon: LucideIcon
  badge?: string
}

export default function ServiceCard({ title, description, icon: Icon, badge }: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className="relative group rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all"
    >
      {/* Card background */}
      <div className="relative bg-white dark:bg-slate-900 rounded-xl p-6 h-full flex flex-col items-start justify-start border border-gray-200 dark:border-slate-700">
        {/* Badge */}
        {badge && (
          <div className="mb-4">
            <span className="text-xs font-semibold uppercase tracking-wide text-white bg-blue-600 px-3 py-1 rounded-full">
              {badge}
            </span>
          </div>
        )}

        {/* Icon */}
        <div className="flex justify-start items-center mb-4">
          <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/30">
            <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300" />
          </div>
        </div>

        {/* Title + Description */}
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{title}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{description}</p>
        </div>
      </div>
    </motion.div>
  )
}
