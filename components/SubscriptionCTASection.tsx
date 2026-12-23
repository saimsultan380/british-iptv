"use client";

import { motion } from "framer-motion";
import { ChevronRight, MessageCircle } from "lucide-react";

const NAVY = "#0B1E5C";
const RED = "#D72C2C";

export default function SubscriptionCTASection() {
  const phoneNumber = "447482794475";

  return (
    <section className="mx-auto max-w-7xl w-full px-6 py-12 sm:px-8 sm:py-20 lg:py-28 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white px-6 py-10 sm:px-14 sm:py-20 text-center shadow-[0_8px_40px_rgba(0,0,0,0.04)]"
      >
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-[#D72C2C]/8 blur-[100px]" />

        <div className="relative z-10 flex flex-col items-center">
          <span
            className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-4 sm:mb-5 px-3 py-1.5 rounded-full border"
            style={{
              color: RED,
              borderColor: `${RED}40`,
              backgroundColor: `${RED}10`,
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full inline-block animate-pulse" style={{ backgroundColor: RED }} />
            Start Today
          </span>

          <h2
            className="text-[24px] sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-5 sm:mb-6 max-w-3xl"
            style={{ color: NAVY }}
          >
            Ready to Choose Your{" "}
            <span style={{ color: RED }}>British IPTV</span> Subscription?
          </h2>

          <div className="space-y-3 sm:space-y-4 text-[#343341] text-[13px] sm:text-[16px] leading-relaxed max-w-2xl mb-7 sm:mb-9">
            <p>
              Get started with a Brit IPTV subscription that suits your budget
              and viewing needs. Choose from flexible 1, 3, 6 and 12-month IPTV
              UK plans, with access to available live TV, sports, movies and
              series on compatible devices.
            </p>
            <p>
              Choose the 12-month plan for just £70 and save £110 compared with
              twelve separate monthly subscriptions. Get your British IPTV
              subscription today and follow our simple installation guide to
              get started.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#comparison"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl px-7 sm:px-9 text-[13px] sm:text-sm font-bold text-white shadow-[0_10px_28px_rgba(215,44,44,0.28)] transition-shadow hover:shadow-[0_14px_36px_rgba(215,44,44,0.38)] whitespace-nowrap"
              style={{ backgroundColor: RED }}
            >
              Choose Your IPTV Subscription
              <ChevronRight className="h-4 w-4 text-white" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="/installation-guide/"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-7 sm:px-9 text-[13px] sm:text-sm font-bold transition-colors hover:bg-zinc-50 whitespace-nowrap"
              style={{ color: NAVY }}
            >
              View IPTV Installation Guide
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent("Hi, I need support with my Brit IPTV subscription")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-7 sm:px-9 text-[13px] sm:text-sm font-bold transition-colors hover:bg-zinc-50 whitespace-nowrap"
              style={{ color: NAVY }}
            >
              <MessageCircle className="h-4 w-4 text-green-500" />
              Contact Our Support Team
            </motion.a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
