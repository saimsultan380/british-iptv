"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "1. How much does a British IPTV subscription cost at Brit IPTV?",
    answer:
      "Brit IPTV offers four subscription packages: £15 for one month, £25 for three months, £40 for six months and £70 for twelve months. The annual package provides the lowest monthly equivalent at approximately £5.83.",
  },
  {
    question: "2. Which is the best-value IPTV UK subscription?",
    answer:
      "The 12-month Brit IPTV subscription is the best-value option based on the listed package prices. It costs £70 for the full year and saves £110 compared with purchasing twelve individual monthly packages.",
  },
  {
    question: "3. Can I get a cheap IPTV UK subscription for £15?",
    answer:
      "Yes. Brit IPTV offers a one-month subscription for £15. You can also choose longer packages for a lower monthly equivalent, with the 12-month plan costing £70.",
  },
  {
    question: "4. What is included in a British IPTV subscription?",
    answer:
      "Brit IPTV packages include live British TV channels, sports and entertainment, movies, TV series, HD and 4K content where available, compatible streaming device support and customer assistance.",
  },
  {
    question: "5. Does Brit IPTV offer a 12-month IPTV subscription?",
    answer:
      "Yes. The annual IPTV UK subscription costs £70 and offers the lowest monthly equivalent across the four available packages. It includes the same core features as the shorter subscription options.",
  },
  {
    question: "6. Which IPTV subscription is best for UK viewers?",
    answer:
      "The best package depends on your budget and preferred subscription duration. Brit IPTV offers monthly, three-month, six-month and annual options. The 12-month package provides the greatest price saving.",
  },
  {
    question: "7. Can I buy an IPTV subscription UK package for three or six months?",
    answer:
      "Yes. Brit IPTV offers a three-month package for £25 and a six-month package for £40. Both options cost less per month than purchasing individual £15 monthly packages.",
  },
  {
    question: "8. Does Brit IPTV provide an IPTV free trial in the UK?",
    answer:
      "Trial availability depends on current offers. Contact Brit IPTV to confirm whether a free IPTV trial is available, including its duration, eligibility and conditions.",
  },
  {
    question: "9. How do I get an IPTV UK subscription?",
    answer:
      "Choose a Brit IPTV package, contact the team through the available ordering channel and follow the payment and activation instructions. Once your account details arrive, install a compatible IPTV player and connect your subscription.",
  },
  {
    question: "10. Which devices support a UK IPTV subscription?",
    answer:
      "Compatible devices include Amazon Firestick, Samsung Smart TVs, LG Smart TVs, Android TV, Android boxes, iPhones, iPads, Apple TV, Windows computers, Mac devices and supported MAG or Formuler boxes. Check player compatibility before installation.",
  },
  {
    question: "11. Which IPTV player is best for a British IPTV subscription?",
    answer:
      "The right player depends on your device. TiviMate is a popular choice for compatible Android TV devices, while VLC supports M3U playlist playback on computers. Smart IPTV and IBO Player are options for supported Smart TVs.",
  },
  {
    question: "12. Can I use an M3U playlist with my IPTV UK subscription?",
    answer:
      "Yes, if your subscription and selected IPTV player support M3U playlists. Enter the complete playlist URL in the application's playlist settings to load your available content.",
  },
  {
    question: "13. Can I use Xtream Codes login for IPTV subscription UK services?",
    answer:
      "Yes, where supported. Xtream Codes login typically requires a server URL, username and password. Enter these details into the relevant section of your IPTV player to connect your account.",
  },
  {
    question: "14. Does a British IPTV subscription include HD and 4K channels?",
    answer:
      "Brit IPTV packages include HD and 4K content where available. Actual resolution depends on the available stream, your device and your internet connection.",
  },
  {
    question: "15. Can I watch British IPTV on Firestick and Smart TV?",
    answer:
      "Yes. You can use compatible IPTV applications on supported Firestick, Samsung and LG Smart TV models. Install an appropriate player and connect your subscription using the supported login method.",
  },
  {
    question: "16. Is the 12-month IPTV subscription cheaper than monthly payments?",
    answer:
      "Yes. Twelve individual monthly packages would cost £180, whereas the Brit IPTV annual package costs £70. You save £110 by choosing the annual option.",
  },
  {
    question: "17. Can I renew my UK IPTV subscription after it expires?",
    answer:
      "You can contact Brit IPTV to enquire about purchasing another package after your current subscription expires. Check the available renewal instructions and prices before placing a new order.",
  },
  {
    question: "18. How many devices can I use with one IPTV subscription?",
    answer:
      "The number of supported simultaneous connections depends on the subscription conditions. Contact Brit IPTV to confirm the connection limit before purchasing a package.",
  },
  {
    question: "19. What should I do if my IPTV subscription is not working?",
    answer:
      "First, check your internet connection, subscription status and login credentials. Restart your IPTV player and refresh your playlist. If the issue continues, contact customer support with your device and error details.",
  },
  {
    question: "20. Is an IPTV subscription legal in the UK?",
    answer:
      "IPTV technology itself is legal. However, the legality of a particular service depends on whether it has the necessary rights and permissions to distribute the content it provides. Always choose a provider that offers appropriately licensed content.",
  },
];

const ACTIVE_COLOR = "#D72C2C";
const NAVY = "#0B1E5C";

export default function SubscriptionFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-4xl w-full px-6 py-12 sm:px-8 sm:py-16 lg:py-24 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center mb-8 sm:mb-14"
      >
        <span
          className="text-xs font-bold tracking-widest uppercase mb-3 block"
          style={{ color: ACTIVE_COLOR }}
        >
          IPTV Subscription UK — FAQ
        </span>
        <h2
          className="text-[26px] sm:text-4xl lg:text-5xl font-bold tracking-tight"
          style={{ color: NAVY }}
        >
          Frequently Asked Questions About{" "}
          <span style={{ color: ACTIVE_COLOR }}>IPTV Subscription UK</span>
        </h2>
      </motion.div>

      <div className="space-y-2 sm:space-y-3">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.04, ease: "easeOut" }}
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
                style={{ color: openIndex === index ? ACTIVE_COLOR : NAVY }}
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
                  style={{ color: openIndex === index ? ACTIVE_COLOR : "#a1a1aa" }}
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
