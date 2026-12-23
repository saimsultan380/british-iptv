"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "1. What is British IPTV and how does it work?",
    answer:
      "British IPTV delivers television content over an internet connection instead of traditional satellite or cable services. You can use a compatible IPTV player and subscription details to access available content on supported devices.",
  },
  {
    question: "2. What channels can I watch with a UK IPTV subscription?",
    answer:
      "Your available channel selection depends on the subscription package and service. It may include British entertainment, news, lifestyle, documentaries, children's programming and international channels.",
  },
  {
    question: "3. Does Brit IPTV offer a 12-month subscription plan?",
    answer:
      "Yes, our 12-month IPTV subscription costs £70, which works out at approximately £5.83 per month. It offers better value than purchasing shorter subscription packages.",
  },
  {
    question: "4. Can I get a 24-hour IPTV UK free trial?",
    answer:
      "Yes, you can request a 24-hour free trial to explore the service before purchasing. Test the available features and check compatibility with your preferred device.",
  },
  {
    question: "5. Does British IPTV support 4K streaming?",
    answer:
      "Yes, 4K IPTV content is available where supported. Use a compatible 4K television or streaming device and a suitable internet connection for the best viewing experience.",
  },
  {
    question: "6. Which devices can I use for IPTV streaming in the UK?",
    answer:
      "You can use compatible devices such as Amazon Firestick, Android TV, Google TV, Samsung Smart TVs, LG Smart TVs, Apple TV, iPhones, iPads and computers. Player availability varies by device.",
  },
  {
    question: "7. Which IPTV players work with a British IPTV subscription?",
    answer:
      "Popular IPTV players include TiviMate, IPTV Smarters Pro, IBO Player, VLC Media Player, IPTVX and Kodi. Choose a compatible application and enter your subscription credentials to get started.",
  },
  {
    question: "8. How can I become an IPTV reseller in the UK?",
    answer:
      "Contact our team to enquire about available IPTV reseller packages, panel access and account requirements. We can provide information about the reseller options and the steps involved in getting started.",
  },
  {
    question: "9. What is an IPTV reseller panel?",
    answer:
      "An IPTV reseller panel is a management dashboard that allows authorised resellers to manage customer accounts and subscription allocations. Its available features depend on the reseller package and provider.",
  },
  {
    question: "10. What should I do if my UK IPTV is buffering or channels are not loading?",
    answer:
      "Check your internet connection, restart your streaming device and reopen your IPTV player. If IPTV buffering continues or channels remain unavailable, contact customer support for troubleshooting assistance.",
  },
  {
    question: "11. Why is my IPTV down or not working in the UK?",
    answer:
      "IPTV may stop working because of internet problems, application errors, expired subscriptions or temporary service interruptions. Check your connection and account status before contacting support.",
  },
  {
    question: "12. Can I watch popular sports and leagues through IPTV UK?",
    answer:
      "Available sports content depends on the channels included in your subscription and applicable broadcasting rights. Check the channel list for competitions such as the Premier League, Champions League, Formula 1, cricket and rugby.",
  },
  {
    question: "13. Can I use free IPTV playlists with my subscription?",
    answer:
      "Free M3U playlists are available online, but their content, reliability and broadcasting permissions can vary. Use authorised playlists and the correct subscription details to access the content included in your service.",
  },
  {
    question: "14. How do I purchase a British IPTV subscription?",
    answer:
      "Choose your preferred package, contact our team through the available ordering channel, and follow the payment instructions. Once your order is confirmed, you will receive your login details and setup guidance.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-4xl w-full px-6 py-12 sm:px-8 sm:py-16 lg:py-24">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center mb-8 sm:mb-14"
      >
        <span className="text-[#D72C2C] text-xs font-bold tracking-widest uppercase mb-3 block">
          IPTV UK FAQ
        </span>
        <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B1E5C]">
          Frequently Asked <span className="text-[#D72C2C]">Questions</span>
        </h2>
      </motion.div>

      {/* Accordion */}
      <div className="space-y-2 sm:space-y-3">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.3), ease: "easeOut" }}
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
              <span className={`text-[13px] sm:text-[15px] font-bold leading-snug transition-colors ${
                openIndex === index ? "text-[#D72C2C]" : "text-[#0B1E5C]"
              }`}>
                {faq.question}
              </span>
              <motion.div
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="shrink-0"
              >
                <ChevronDown className={`h-5 w-5 ${openIndex === index ? "text-[#D72C2C]" : "text-zinc-400"}`} />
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
