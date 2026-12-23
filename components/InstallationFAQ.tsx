"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAVY = "#0B1E5C";
const RED = "#D72C2C";

const faqs = [
  {
    question: "How do I install British IPTV?",
    answer:
      "Download a compatible IPTV player, open the playlist setup section, and enter your Xtream Codes credentials or M3U playlist URL. Save your account and wait for the channels to load.",
  },
  {
    question: "How do I install IPTV UK on Firestick?",
    answer:
      "Open the Amazon Appstore, install a compatible IPTV player, and enter your subscription details. If the app is unavailable, check the developer's official installation instructions.",
  },
  {
    question: "Can I install IPTV directly on my Smart TV?",
    answer:
      "Yes. Compatible Samsung and LG Smart TVs can run IPTV players available through their respective app stores.",
  },
  {
    question: "Do I need an M3U URL to install IPTV?",
    answer:
      "Not always. You can use an Xtream Codes login instead if your IPTV player and subscription support it.",
  },
  {
    question: "What is an Xtream Codes login?",
    answer:
      "Xtream Codes login connects your IPTV player to your subscription using a server URL, username, and password.",
  },
  {
    question: "Which IPTV player should I use in the UK?",
    answer:
      "TiviMate and IPTV Smarters are popular options for compatible Android TV devices. Samsung, LG, iOS and other devices may require different players.",
  },
  {
    question: "Can I install IPTV without a Downloader code?",
    answer:
      "Yes. You can install compatible IPTV players directly from your device's official app store when available. A Downloader code is not required for every installation.",
  },
  {
    question: "Why is my IPTV M3U playlist not working?",
    answer:
      "Check the playlist URL, subscription status, and internet connection. Make sure your IPTV player supports M3U playlists.",
  },
  {
    question: "Can I watch British IPTV on my mobile phone?",
    answer:
      "Yes. You can install a compatible IPTV player on Android phones, iPhones and tablets.",
  },
  {
    question: "Can I use the same IPTV subscription on multiple devices?",
    answer:
      "You can install a player on multiple compatible devices, but simultaneous streaming depends on the number of connections included in your subscription.",
  },
  {
    question: "Do IPTV players include channels?",
    answer:
      "Most IPTV players do not include channels. They require a compatible playlist or subscription from a provider.",
  },
  {
    question: "How long does IPTV installation take?",
    answer:
      "Installing a player and entering your login details usually takes a few minutes. Larger playlists may take longer to load.",
  },
  {
    question: "How do I update my IPTV UK subscription playlist?",
    answer:
      "Open your IPTV player, go to playlist settings, and select the refresh or update option.",
  },
  {
    question: "Do I need to pay for an IPTV player?",
    answer:
      "Some IPTV players are free, while others charge an activation fee or offer optional premium features. Check the app's pricing before installation.",
  },
  {
    question: "Why are my IPTV channels not showing after installation?",
    answer:
      "Check your login credentials, refresh your playlist, and confirm that your subscription remains active. Contact support if the issue continues.",
  },
];

export default function InstallationFAQ() {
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
          <span style={{ color: RED }}>IPTV UK Installation</span>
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
                style={{
                  color: openIndex === index ? RED : NAVY,
                }}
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
                  style={{
                    color: openIndex === index ? RED : "#a1a1aa",
                  }}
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
