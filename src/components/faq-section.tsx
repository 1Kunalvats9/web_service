"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export function FAQSection() {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (index: number) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  const faqs = [
    {
      question: "What services do you offer?",
      answer:
        "We build high‑performance websites, run data‑driven digital marketing, manage Meta/Google ads, and create conversion‑focused video content (UGC, shorts, ads, promos).",
    },
    {
      question: "What do I get with website development?",
      answer:
        "A modern, mobile‑first site optimized for speed (Core Web Vitals), SEO‑ready structure, on‑brand UI, CMS integration (if needed), and analytics set‑up. We ship fast and focus on conversions.",
    },
    {
      question: "Do you handle SEO and performance?",
      answer:
        "Yes. We implement technical SEO, clean information architecture, schema where relevant, image optimization, caching, and Lighthouse/Core Web Vitals improvements for faster load and better rankings.",
    },
    {
      question: "How do your marketing and ads services work?",
      answer:
        "We plan strategy, set up tracking, launch campaigns on Meta/Google, run A/B tests, optimize creatives and audiences, and scale what works while reducing CPA. You get transparent dashboards and reports.",
    },
    {
      question: "What results can I expect?",
      answer:
        "Most clients see increased conversions and improved ROAS once tracking and creative testing are in place. While results vary by niche and budget, our focus is 2–5× ROI through steady optimization.",
    },
    {
      question: "Do you create video ads and edits too?",
      answer:
        "Yes. We deliver thumb‑stopping edits for Reels, Shorts, TikTok, and paid ads. We handle script hooks, story structure, captions, and platform‑native formats to boost watch time and conversions.",
    },
    {
      question: "What’s the typical timeline and process?",
      answer:
        "Websites: 2–4 weeks depending on scope. Marketing/ads: 1 week to set up, then ongoing sprints. Process: discovery → strategy → design/dev or campaign set‑up → launch → iterate and optimize.",
    },
    {
      question: "How do you price projects?",
      answer:
        "Websites are fixed‑fee based on scope. Marketing and ads are monthly retainers plus ad spend. Video editing can be per‑asset or bundled. We’ll recommend the most cost‑effective option for your goals.",
    },
    {
      question: "What ad budget do I need?",
      answer:
        "It varies by niche and goals. Many small businesses start at $500–$3,000/month and scale as positive ROAS is achieved. We’ll help you set a test budget and ramp up based on performance.",
    },
    {
      question: "Do you provide maintenance and updates?",
      answer:
        "Yes. We offer ongoing maintenance for websites (content updates, security, performance) and continuous optimization for campaigns and creatives to keep results improving over time.",
    },
  ]

  return (
    <section id="faq" className="relative overflow-hidden pb-120 pt-24">
      {/* Background blur effects */}
      <div className="bg-yellow-200 absolute top-1/2 -right-20 z-[-1] h-64 w-64 rounded-full opacity-40 blur-3xl"></div>
      <div className="bg-yellow-200 absolute top-1/2 -left-20 z-[-1] h-64 w-64 rounded-full opacity-40 blur-3xl"></div>

      <div className="z-10 container mx-auto px-4">
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="border-yellow-200 text-yellow-700 inline-flex items-center gap-2 rounded-full border px-3 py-1 uppercase bg-yellow-100">
            <span>✶</span>
            <span className="text-sm">Faqs</span>
          </div>
        </motion.div>

        <motion.h2
          className="mx-auto mt-6 max-w-xl text-center text-4xl font-medium md:text-[54px] md:leading-[60px] text-black"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Questions? We&apos;ve got{" "}
          <span className="bg-gradient-to-b from-yellow-500 via-yellow-600 to-black bg-clip-text text-transparent">
            answers
          </span>
        </motion.h2>

        <div className="mx-auto mt-12 flex max-w-xl flex-col gap-6">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                className="rounded-2xl border border-yellow-200 bg-white p-6 shadow-lg transition-all duration-300 hover:border-yellow-300 cursor-pointer"
                onClick={() => toggleItem(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    toggleItem(index)
                  }
                }}
                {...(index === faqs.length - 1 && { "data-faq": faq.question })}
              >
                <div className="flex items-start justify-between">
                  <h3 className="m-0 font-medium pr-4 text-black">{faq.question}</h3>
                  <motion.div
                    animate={{ rotate: openItems.includes(index) ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className=""
                  >
                    {openItems.includes(index) ? (
                      <Minus className="text-black flex-shrink-0 transition duration-300" size={24} />
                    ) : (
                      <Plus className="text-black flex-shrink-0 transition duration-300" size={24} />
                    )}
                  </motion.div>
                </div>
                <AnimatePresence>
                  {openItems.includes(index) && (
                    <motion.div
                      className="mt-4 text-gray-600 leading-relaxed overflow-hidden"
                      initial={{ opacity: 0, height: 0, marginTop: 0 }}
                      animate={{ opacity: 1, height: "auto", marginTop: 16 }}
                      exit={{ opacity: 0, height: 0, marginTop: 0 }}
                      transition={{
                        duration: 0.4,
                        ease: "easeInOut",
                        opacity: { duration: 0.2 },
                      }}
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
