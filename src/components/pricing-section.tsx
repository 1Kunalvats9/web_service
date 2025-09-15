"use client"

import { motion } from "framer-motion"
import { Check, Sparkles } from "lucide-react"
import { useState } from "react"
import { YellowCardSpotlight } from "@/components/ui/yellow-card-spotlight"

const pricingPlans = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for getting started with v0",
    features: ["5 components per month", "Basic templates", "Community support", "Standard components"],
    popular: false,
    cta: "Get Started",
  },
  {
    name: "Pro",
    monthlyPrice: 29,
    annualPrice: 24,
    description: "For professionals building serious projects",
    features: [
      "Unlimited components",
      "Premium templates",
      "Priority support",
      "Advanced animations",
      "Custom themes",
      "Export to GitHub",
    ],
    popular: true,
    cta: "Start Free Trial",
  },
  {
    name: "Team",
    monthlyPrice: 99,
    annualPrice: 79,
    description: "For teams collaborating on projects",
    features: [
      "Everything in Pro",
      "Team collaboration",
      "Shared component library",
      "Advanced analytics",
      "Custom integrations",
      "Dedicated support",
    ],
    popular: false,
    cta: "Contact Sales",
  },
]

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false)

  return (
    <section className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-100 border border-yellow-200 backdrop-blur-sm mb-6"
          >
            <Sparkles className="w-4 h-4 text-yellow-600" />
            <span className="text-sm font-medium text-yellow-700">Pricing</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-500 via-yellow-600 to-black bg-clip-text text-transparent mb-4">
            Choose your plan
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Start building beautiful components today. Upgrade anytime as your needs grow.
          </p>

          {/* Monthly/Annual Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center justify-center gap-4 p-1 bg-yellow-100 rounded-full border border-yellow-200 backdrop-blur-sm w-fit mx-auto"
          >
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                !isAnnual ? "bg-yellow-500 text-black shadow-lg" : "text-yellow-600 hover:text-yellow-800"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 relative ${
                isAnnual ? "bg-yellow-500 text-black shadow-lg" : "text-yellow-600 hover:text-yellow-800"
              }`}
            >
              Annual
              <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">
                Save 20%
              </span>
            </button>
          </motion.div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <YellowCardSpotlight
                className={`p-8 transition-all duration-300 ${
                  plan.popular
                    ? "bg-gradient-to-b from-yellow-500/10 to-transparent border-yellow-500/30 shadow-lg shadow-yellow-500/10"
                    : "bg-white border-yellow-200 hover:border-yellow-300"
                }`}
                color="rgba(255, 215, 0, 0.6)"
                radius={300}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black text-sm font-medium px-4 py-2 rounded-full">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-xl font-bold text-black mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center gap-1 mb-2">
                    {plan.price ? (
                      <span className="text-4xl font-bold text-black">{plan.price}</span>
                    ) : (
                      <>
                        <span className="text-4xl font-bold text-black">
                          ${isAnnual ? plan.annualPrice : plan.monthlyPrice}
                        </span>
                        <span className="text-gray-600 text-lg">{isAnnual ? "/year" : "/month"}</span>
                      </>
                    )}
                  </div>
                  <p className="text-gray-600 text-sm">{plan.description}</p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-black flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
                    plan.popular
                      ? "bg-gradient-to-r from-yellow-500 to-yellow-600 text-black shadow-lg shadow-yellow-500/25 hover:shadow-yellow-500/40"
                      : "bg-yellow-100 text-black border border-yellow-200 hover:bg-yellow-200"
                  }`}
                >
                  {plan.cta}
                </motion.button>
              </YellowCardSpotlight>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-4">Need a custom solution? We&apos;re here to help.</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-yellow-600 hover:text-yellow-700 font-medium transition-colors"
          >
            Contact our sales team →
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
