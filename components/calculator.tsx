"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight } from "lucide-react"

interface CalculatorResult {
  baseCost: number
  tax: number
  total: number
}

export default function Calculator() {
  const [formData, setFormData] = useState({
    origin: "Accra",
    destination: "Shanghai",
    weight: "100",
    serviceType: "sea",
  })

  const [result, setResult] = useState<CalculatorResult | null>(null)

  const serviceRates: Record<string, number> = {
    sea: 0.5, // per kg
    air: 2.5,
    local: 0.1,
  }

  const handleCalculate = () => {
    const weight = Number.parseFloat(formData.weight) || 0
    const rate = serviceRates[formData.serviceType] || 0.5
    const baseCost = weight * rate
    const tax = baseCost * 0.15
    const total = baseCost + tax

    setResult({ baseCost, tax, total })
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg"
    >
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Shipping Cost Estimator</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Origin</label>
          <Input
            type="text"
            name="origin"
            value={formData.origin}
            onChange={handleInputChange}
            placeholder="e.g., Accra"
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Destination</label>
          <Input
            type="text"
            name="destination"
            value={formData.destination}
            onChange={handleInputChange}
            placeholder="e.g., Shanghai"
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Weight (kg)</label>
          <Input
            type="number"
            name="weight"
            value={formData.weight}
            onChange={handleInputChange}
            placeholder="100"
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Service Type</label>
          <select
            name="serviceType"
            value={formData.serviceType}
            onChange={handleInputChange}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
          >
            <option value="sea">Sea Freight</option>
            <option value="air">Air Freight</option>
            <option value="local">Local Transport</option>
          </select>
        </div>
      </div>

      <Button
        onClick={handleCalculate}
        className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:shadow-lg hover:shadow-indigo-500/50 mb-6"
      >
        Calculate Cost
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>

      {result && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-800 rounded-xl p-6 space-y-3"
        >
          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Base Cost:</span>
            <span className="font-semibold text-gray-900 dark:text-white">₵{result.baseCost.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Tax (15%):</span>
            <span className="font-semibold text-gray-900 dark:text-white">₵{result.tax.toFixed(2)}</span>
          </div>
          <div className="border-t border-gray-300 dark:border-slate-600 pt-3 flex justify-between items-center">
            <span className="font-bold text-gray-900 dark:text-white">Total Cost:</span>
            <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              ₵{result.total.toFixed(2)}
            </span>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
