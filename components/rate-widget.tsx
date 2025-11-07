"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { TrendingUp } from "lucide-react"

interface ExchangeRate {
  rate: number
  timestamp: string
  loading: boolean
  error?: string
}

export default function RateWidget() {
  const [rateData, setRateData] = useState<ExchangeRate>({
    rate: 13.5,
    timestamp: new Date().toLocaleTimeString(),
    loading: false,
  })

  useEffect(() => {
    const fetchRate = async () => {
      setRateData((prev) => ({ ...prev, loading: true }))
      try {
        // Using exchangerate.host API (free, no key required)
        const response = await fetch("https://api.exchangerate-api.com/v4/latest/CNY")
        const data = await response.json()
        const ghsRate = data.rates.GHS || 13.5

        setRateData({
          rate: Number.parseFloat(ghsRate.toFixed(2)),
          timestamp: new Date().toLocaleTimeString(),
          loading: false,
        })
      } catch (error) {
        console.error("Failed to fetch exchange rate:", error)
        setRateData((prev) => ({
          ...prev,
          loading: false,
          error: "Unable to fetch live rate",
        }))
      }
    }

    fetchRate()
    const interval = setInterval(fetchRate, 60000) // Update every minute

    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-br from-indigo-600 to-blue-600 rounded-2xl p-8 text-white shadow-lg"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold">Today's RMB Rate</h3>
        <TrendingUp className="w-6 h-6" />
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-sm text-indigo-100 mb-2">CNY to GHS</p>
          <p className="text-5xl font-bold">{rateData.loading ? "..." : `₵${rateData.rate}`}</p>
        </div>

        <div className="text-xs text-indigo-100">Last updated: {rateData.timestamp}</div>

        {rateData.error && <p className="text-sm text-red-200">{rateData.error}</p>}
      </div>
    </motion.div>
  )
}
