"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const NAVY = "#0B1E5C";
const RED = "#D72C2C";

export default function FinalCTASection() {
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
          <span className="inline-flex items-center gap-1.5 text-[#D72C2C] text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-4 sm:mb-5 px-3 py-1.5 rounded-full border border-[#D72C2C]/30 bg-[#D72C2C]/10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D72C2C] inline-block animate-pulse" />
            FREE 24-HOUR TRIAL AVAILABLE NOW
          </span>

          <h2
            className="text-[24px] sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-5 sm:mb-6 max-w-3xl"
            style={{ color: NAVY }}
          >
            Make the Switch to <span style={{ color: RED }}>British IPTV</span> and Choose Your IPTV Subscription Today
          </h2>

          <div className="space-y-3 sm:space-y-4 text-[#343341] text-[13px] sm:text-[16px] leading-relaxed max-w-2xl mb-7 sm:mb-9">
            <p>
              Enjoy convenient UK IPTV streaming with flexible subscription
              packages, compatible devices and a 24-hour free trial. Choose your
              preferred plan, explore the service and get started with your
              British IPTV subscription today.
            </p>
            <ul className="inline-grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-left text-[13px] sm:text-[14px] font-medium pt-2">
              {[
                "Explore affordable subscription plans.",
                "Enjoy HD and 4K content where available.",
                "Stream on compatible devices.",
                "Get help with setup and activation.",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 flex-shrink-0 rounded-full"
                    style={{ backgroundColor: RED }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-row flex-wrap items-center justify-center gap-3">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="/subscription-plans/"
              className="inline-flex h-12 items-center justify-center rounded-xl px-7 sm:px-9 text-[13px] sm:text-sm font-bold text-white shadow-[0_10px_28px_rgba(215,44,44,0.28)] transition-shadow hover:shadow-[0_14px_36px_rgba(215,44,44,0.38)] whitespace-nowrap"
              style={{ backgroundColor: RED }}
            >
              View British IPTV Subscription Plans →
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="/contact/"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-7 sm:px-9 text-[13px] sm:text-sm font-bold transition-colors hover:bg-zinc-50 whitespace-nowrap"
              style={{ color: NAVY }}
            >
              <MessageCircle className="h-4 w-4 text-green-500" />
              Get IPTV UK Free Trial
            </motion.a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
