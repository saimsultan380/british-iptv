"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAVY = "#0B1E5C";
const RED = "#D72C2C";

const faqs = [
  {
    question: "1. What is an IPTV reseller?",
    answer:
      "An IPTV reseller is an individual or business that offers authorised IPTV subscriptions to customers. Resellers use an available reseller platform to manage customer accounts, activations, and renewals.",
  },
  {
    question: "2. What is an IPTV reseller panel?",
    answer:
      "An IPTV reseller panel is a management dashboard that allows authorised resellers to create customer subscriptions, monitor credits, manage accounts, and organise renewals from one place.",
  },
  {
    question: "3. How can I become an IPTV reseller in the UK?",
    answer:
      "Contact Brit IPTV to enquire about reseller access. Discuss the available packages, choose an option that meets your requirements, and follow the account activation instructions.",
  },
  {
    question: "4. Do I need technical knowledge to use a reseller IPTV panel?",
    answer:
      "Basic computer and internet skills are generally sufficient for common account management tasks. You should also familiarise yourself with the panel features and available instructions.",
  },
  {
    question: "5. How do IPTV reseller credits work?",
    answer:
      "Credits are used to create eligible customer subscriptions and process renewals. The required number of credits depends on the subscription duration and applicable reseller terms.",
  },
  {
    question: "6. Can beginners start an IPTV reseller business?",
    answer:
      "Yes. Beginners can explore available starter options, understand the credit system, and develop their customer base gradually.",
  },
  {
    question: "7. Can I manage multiple customers through an IPTV reseller panel?",
    answer:
      "A reseller panel is designed to help manage multiple customer accounts from one dashboard. The number of accounts you can manage depends on your available credits and account terms.",
  },
  {
    question: "8. What is the difference between an IPTV reseller and an IPTV affiliate?",
    answer:
      "An IPTV reseller manages customer subscriptions through an authorised reseller platform. An affiliate generally refers customers to a provider and receives a commission under the affiliate programme.",
  },
  {
    question: "9. How much does an IPTV reseller package cost?",
    answer:
      "Pricing depends on the available reseller package, credit quantity, and applicable terms. Contact Brit IPTV for current prices and package information.",
  },
  {
    question: "10. How can I get IPTV reseller panel access?",
    answer:
      "Contact our team through the available enquiry channel to discuss reseller requirements, package options, and account activation.",
  },
];

export default function ResellerFAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="mx-auto max-w-4xl w-full px-5 sm:px-8 py-12 sm:py-16 lg:py-20 bg-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center mb-8 sm:mb-14"
      >
        <span
          className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase mb-3 block"
          style={{ color: RED }}
        >
          FAQs
        </span>
        <h2
          className="text-[26px] sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.15]"
          style={{ color: NAVY }}
        >
          Frequently Asked Questions About{" "}
          <span style={{ color: RED }}>IPTV Reseller UK</span>
        </h2>
      </motion.div>

      <div className="space-y-2 sm:space-y-3">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.4,
              delay: Math.min(index * 0.03, 0.3),
              ease: "easeOut",
            }}
            className={`rounded-xl border transition-all duration-200 overflow-hidden ${
              openIndex === index
                ? "border-[#D72C2C] shadow-[0_4px_20px_rgba(215,44,44,0.08)]"
                : "border-zinc-200 hover:border-zinc-300"
            }`}
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-5 text-left focus:outline-none gap-3 sm:gap-4"
            >
              <span
                className="text-[13px] sm:text-[15px] font-bold leading-snug transition-colors"
                style={{ color: openIndex === index ? RED : NAVY }}
              >
                {faq.question}
              </span>
              <motion.div
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="shrink-0"
              >
                <ChevronDown
                  className="h-5 w-5"
                  style={{ color: openIndex === index ? RED : "#a1a1aa" }}
                />
              </motion.div>
            </button>

            <AnimatePresence initial={false}>
              {openIndex === index && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                >
                  <div className="px-5 sm:px-6 pb-5 pt-1 border-t border-zinc-100">
                    <p className="text-[#343341] text-[12px] sm:text-[14px] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
