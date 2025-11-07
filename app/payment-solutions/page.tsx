"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import SectionHeader from "@/components/section-header"
import FAQAccordion from "@/components/faq-accordion"
import { motion } from "framer-motion"
import Link from "next/link"
import { CheckCircle, Zap, Shield } from "lucide-react"
import Image from "next/image"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

export default function PaymentSolutionsPage() {
  const paymentMethods = [
    {
      name: "WeChat Pay",
      description: "Instant payments to suppliers via WeChat Pay. Fast, secure, and widely accepted.",
      icon: "W",
      color: "from-green-400 to-green-600",
      features: ["Instant transfer", "Low fees", "24/7 availability"],
    },
    {
      name: "Alipay",
      description: "Seamless Alipay transfers for your supplier payments across Asia.",
      icon: "A",
      color: "from-blue-400 to-blue-600",
      features: ["Secure transactions", "Real-time updates", "Multi-currency"],
    },
    {
      name: "Bank Transfer",
      description: "Direct bank transfers with competitive rates and transparent pricing.",
      icon: "B",
      color: "from-purple-400 to-purple-600",
      features: ["Transparent rates", "Secure", "Flexible amounts"],
    },
  ]

  const faqItems = [
    {
      question: "How long does a payment take?",
      answer:
        "WeChat Pay and Alipay transfers typically complete within minutes. Bank transfers may take 1-3 business days depending on the destination bank.",
    },
    {
      question: "What are the fees?",
      answer:
        "Our fees are competitive and transparent. WeChat Pay and Alipay have a flat 2% fee, while bank transfers have a fixed fee of ₵50 plus 1% of the transfer amount.",
    },
    {
      question: "Is my payment secure?",
      answer:
        "Yes, all payments are encrypted and processed through secure channels. We comply with international payment security standards.",
    },
    {
      question: "Can I track my payment?",
      answer: "Absolutely. You'll receive real-time updates on your payment status via email and SMS.",
    },
    {
      question: "What's the minimum transfer amount?",
      answer: "The minimum transfer amount is ₵100. There's no maximum limit for verified accounts.",
    },
    {
      question: "Do you support multiple currencies?",
      answer: "Yes, we support CNY, USD, EUR, and GHS. Conversions are done at real-time market rates.",
    },
  ]

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <Image src="/payment-solutions-digital-transaction-fintech.jpg" alt="Payment Solutions" fill className="object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
              Pay Your Suppliers, Stress-Free
            </h1>
            <p className="text-lg md:text-xl text-gray-300">
              Multiple payment methods for seamless supplier payments across Asia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Payment Methods" subtitle="Choose the payment method that works best for you" />

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12"
          >
            {paymentMethods.map((method, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div
                  className={`w-16 h-16 rounded-full bg-gradient-to-br ${method.color} flex items-center justify-center text-white font-bold text-2xl mb-6 mx-auto`}
                >
                  {method.icon}
                </div>

                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 text-center">{method.name}</h3>

                <p className="text-gray-600 dark:text-gray-400 text-center mb-6">{method.description}</p>

                <ul className="space-y-3 mb-8">
                  {method.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className="w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300">
                  Get Started
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="How It Works" subtitle="Simple 3-step process to send payments" />

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12"
          >
            {[
              {
                step: 1,
                title: "Initiate Payment",
                description: "Enter supplier details and payment amount",
                icon: Zap,
              },
              {
                step: 2,
                title: "Verify Details",
                description: "Review and confirm all payment information",
                icon: Shield,
              },
              {
                step: 3,
                title: "Send & Track",
                description: "Send payment and track in real-time",
                icon: CheckCircle,
              },
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div key={index} variants={fadeInUp} className="relative">
                  <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 text-center h-full">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-600 to-blue-600 flex items-center justify-center text-white font-bold text-2xl mb-6 mx-auto">
                      {item.step}
                    </div>

                    <Icon className="w-8 h-8 text-indigo-600 dark:text-indigo-400 mx-auto mb-4" />

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{item.title}</h3>

                    <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
                  </div>

                  {index < 2 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                      <div className="w-8 h-8 rounded-full border-2 border-indigo-600 flex items-center justify-center bg-white dark:bg-slate-900">
                        <span className="text-indigo-600 font-bold">→</span>
                      </div>
                    </div>
                  )}
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about our payment solutions"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12"
          >
            <FAQAccordion items={faqItems} />
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-indigo-100 mb-8">
              Send your first payment today and experience hassle-free supplier payments.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300"
            >
              Start Payment Now
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  )
}
