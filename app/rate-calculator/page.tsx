"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import RateWidget from "@/components/rate-widget"
import Calculator from "@/components/calculator"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"

export default function RateCalculatorPage() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <Image src="/shipping-rate-calculator-logistics-dashboard.jpg" alt="Rate Calculator" fill className="object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Rate & Calculator</h1>
            <p className="text-lg md:text-xl text-gray-300">
              Get real-time exchange rates and estimate your shipping costs instantly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <RateWidget />
            <Calculator />
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 text-center"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Need a Custom Quote?</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              Contact our team for personalized shipping solutions and rates.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300"
            >
              Contact an Agent
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  )
}
