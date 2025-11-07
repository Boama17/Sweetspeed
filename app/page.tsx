"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ServiceCard from "@/components/service-card"
import SectionHeader from "@/components/section-header"
import RateWidget from "@/components/rate-widget"
import Calculator from "@/components/calculator"
import TestimonialCarousel from "@/components/testimonial-carousel"
import Counter from "@/components/counter"
import { Ship, Plane, Truck, Package, Clock, CheckCircle, Globe, TrendingUp } from "lucide-react"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
}

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
  viewport: { once: true },
}

export default function Home() {
  const services = [
    {
      title: "Sea Freight",
      description: "Efficient container shipping and LCL services across major ports worldwide.",
      icon: Ship,
      gradient: "from-sky-500 via-blue-600 to-indigo-700",
      badge: "Ocean Cargo",
    },
    {
      title: "Air Freight",
      description: "Fast and reliable air cargo delivery to global destinations.",
      icon: Plane,
      gradient: "from-purple-500 via-pink-500 to-red-400",
      badge: "Express",
    },
    {
      title: "Local Transport",
      description: "Seamless inland delivery and pickup within Ghana and West Africa.",
      icon: Truck,
      gradient: "from-emerald-500 via-teal-500 to-cyan-500",
      badge: "Domestic",
    },
    {
      title: "Warehousing",
      description: "Secure storage facilities with inventory management solutions.",
      icon: Package,
      gradient: "from-amber-500 via-orange-500 to-red-400",
      badge: "Storage",
    },
  ]

  const stats = [
    { label: "24/7 Support", icon: Clock, count: 365 },
    { label: "On-Time Delivery", icon: CheckCircle, count: 99, suffix: "%" },
    { label: "Global Reach", icon: Globe, count: 150, suffix: "+" },
    { label: "Trusted Partners", icon: TrendingUp, count: 500, suffix: "+" },
  ]

  const testimonials = [
    {
      name: "Kwame Asante",
      company: "Asante Trading Co.",
      message:
        "SweetSpeed has transformed our supply chain. Their rates are competitive and their service is exceptional. Highly recommended!",
      rating: 5,
    },
    {
      name: "Ama Osei",
      company: "Osei Imports Ltd.",
      message:
        "The RMB payment solution has made paying our suppliers so much easier. Fast, secure, and transparent pricing.",
      rating: 5,
    },
    {
      name: "Kofi Mensah",
      company: "Mensah Enterprises",
      message:
        "Professional team, reliable service, and excellent customer support. They handle all our logistics needs.",
      rating: 5,
    },
  ]

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <motion.div
            initial={{ scale: 1 }}
            whileInView={{ scale: 1.05 }}
            transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
            className="w-full h-full"
          >
            <Image
              src="/modern-logistics-warehouse-with-shipping-container.jpg"
              alt="Logistics warehouse"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/85" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="font-serif text-4xl md:text-5xl lg:text-5xl font-bold text-white leading-tight">
              Seamless Global <span className="text-blue-500">Logistics</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto">
              Delivering trust across air, sea, and land — and helping you pay your suppliers with ease.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Link
                href="/rate-calculator"
                className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300"
              >
                Get a Quote
              </Link>
              <Link
                href="/payment-solutions"
                className="px-8 py-3 bg-white/10 backdrop-blur-md text-white font-semibold rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                Send RMB Now
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Core Services"
            subtitle="Comprehensive logistics solutions tailored to your business needs"
          />

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12"
          >
            {services.map((service, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Rate & Calculator Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Quick Tools" subtitle="Get instant rates and shipping cost estimates" />

          <motion.div
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            variants={{
              whileInView: {
                transition: {
                  staggerChildren: 0.15,
                  delayChildren: 0.1,
                },
              },
            }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12"
          >
            <motion.div variants={fadeInUp}>
              <RateWidget />
            </motion.div>
            <motion.div variants={fadeInUp}>
              <Calculator />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Why Choose SweetSpeed"
            subtitle="Industry-leading logistics expertise and customer service"
          />

          <motion.div
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div key={index} variants={fadeInUp}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="text-center p-6 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-center mb-4">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.8 }}
                        className="p-3 rounded-lg bg-gradient-to-br from-indigo-100 to-blue-100 dark:from-indigo-900/30 dark:to-blue-900/30"
                      >
                        <Icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                      </motion.div>
                    </div>
                    <motion.div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                      <Counter end={stat.count} suffix={stat.suffix} />
                    </motion.div>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">{stat.label}</p>
                  </motion.div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Payment Solutions Highlight */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-6">
                Pay Your Suppliers, Stress-Free
              </h2>
              <p className="text-base text-gray-600 dark:text-gray-400 mb-8">
                Let's help you pay your suppliers through WeChat, Alipay, and Bank Transfer — hassle-free!
              </p>
              <motion.div whileHover={{ x: 8 }} transition={{ type: "spring", stiffness: 300 }}>
                <Link
                  href="/payment-solutions"
                  className="inline-block px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300"
                >
                  Explore Payment Options
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex justify-center gap-8"
            >
              {[
                { label: "WeChat Pay", color: "green", icon: "W" },
                { label: "Alipay", color: "blue", icon: "A" },
                { label: "Bank Transfer", color: "blue", icon: "B" },
              ].map((method, i) => (
                <motion.div key={i} whileHover={{ scale: 1.1, rotate: 5 }} className="text-center">
                  <motion.div
                    className={`w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-2xl mb-4 mx-auto shadow-lg bg-${method.color}-600`}
                    whileHover={{ boxShadow: "0 0 30px currentColor" }}
                  >
                    {method.icon}
                  </motion.div>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">{method.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="What Our Clients Say" subtitle="Real feedback from businesses we've helped" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12"
          >
            <TestimonialCarousel testimonials={testimonials} />
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  )
}
