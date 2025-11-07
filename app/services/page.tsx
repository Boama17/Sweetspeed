"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import SectionHeader from "@/components/section-header"
import ServiceCard from "@/components/service-card"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Ship, Plane, Truck, Package, CheckCircle, TrendingUp, ArrowRight } from "lucide-react"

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

export default function ServicesPage() {
  const services = [
    {
      title: "Sea Freight",
      description:
        "Efficient container shipping and LCL services across major ports worldwide. We handle full container loads (FCL) and less than container loads (LCL) with competitive rates.",
      icon: Ship,
      gradient: "from-sky-500 via-blue-600 to-indigo-700",
      badge: "Ocean Cargo",
      details: ["FCL and LCL services", "Major port coverage", "Competitive rates", "Real-time tracking"],
    },
    {
      title: "Air Freight",
      description:
        "Fast and reliable air cargo delivery to global destinations. Perfect for time-sensitive shipments and high-value goods.",
      icon: Plane,
      gradient: "from-purple-500 via-pink-500 to-red-400",
      badge: "Express",
      details: ["Express delivery", "Global coverage", "Secure handling", "Door-to-door service"],
    },
    {
      title: "Local Transport",
      description:
        "Seamless inland delivery and pickup within Ghana and West Africa. Our fleet ensures timely and safe delivery of your goods.",
      icon: Truck,
      gradient: "from-emerald-500 via-teal-500 to-cyan-500",
      badge: "Domestic",
      details: ["Same-day delivery", "Regional coverage", "Fleet tracking", "Flexible scheduling"],
    },
    {
      title: "Warehousing",
      description:
        "Secure storage facilities with inventory management solutions. Climate-controlled warehouses for sensitive goods.",
      icon: Package,
      gradient: "from-amber-500 via-orange-500 to-red-400",
      badge: "Storage",
      details: ["Climate control", "24/7 security", "Inventory management", "Flexible terms"],
    },
    {
      title: "Custom Solutions",
      description:
        "Tailored logistics solutions for your unique business needs. We work with you to create the perfect logistics strategy.",
      icon: CheckCircle,
      gradient: "from-indigo-600 via-blue-500 to-cyan-400",
      badge: "Tailored",
      details: ["Customized plans", "Dedicated support", "Flexible pricing", "Scalable solutions"],
    },
    {
      title: "Logistics Solution",
      description:
        "Enterprise-grade logistics management and optimization. Complete supply chain solutions for large-scale operations.",
      icon: TrendingUp,
      gradient: "from-slate-600 via-gray-600 to-zinc-700",
      badge: "Enterprise",
      details: ["End-to-end solutions", "Advanced analytics", "API integration", "24/7 support"],
    },
  ]

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <Image src="/professional-logistics-services-warehouse.jpg" alt="Services" fill className="object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive logistics solutions tailored to your business needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <div className="h-full flex flex-col">
                  <ServiceCard {...service} />
                  <div className="mt-6 space-y-2">
                    {service.details.map((detail, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">{detail}</span>
                      </div>
                    ))}
                  </div>
                  <button className="mt-6 w-full px-4 py-2 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300 flex items-center justify-center gap-2">
                    Request Quote
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Our Services Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Why Choose Our Services"
            subtitle="Industry-leading expertise and customer commitment"
          />

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12"
          >
            {[
              {
                title: "Expert Team",
                description:
                  "Our experienced logistics professionals have decades of combined experience in international shipping and supply chain management.",
              },
              {
                title: "Competitive Pricing",
                description:
                  "We offer transparent, competitive rates without hidden fees. Get the best value for your logistics needs.",
              },
              {
                title: "Real-Time Tracking",
                description:
                  "Track your shipments in real-time with our advanced tracking system. Know exactly where your cargo is at all times.",
              },
              {
                title: "Global Network",
                description:
                  "With partnerships across the globe, we can handle shipments to virtually any destination worldwide.",
              },
              {
                title: "Secure Handling",
                description:
                  "Your cargo is handled with care using industry-standard security protocols and insurance coverage.",
              },
              {
                title: "24/7 Support",
                description:
                  "Our customer support team is available around the clock to assist with any questions or concerns.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
              Contact our team today to discuss your logistics needs and get a personalized quote.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300"
            >
              Contact Us Today
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  )
}
