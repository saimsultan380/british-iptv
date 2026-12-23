"use client";

import React from "react";
import {
  Tv,
  Trophy,
  Film,
  LayoutList,
  MonitorSmartphone,
  Settings2,
  Headphones,
  Zap,
  Check,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";

const NAVY = "#0B1E5C";
const RED = "#D72C2C";

const planFeatures = [
  { icon: Tv,               label: "Pay £70 for 12 Months" },
  { icon: Trophy,           label: "Only £5.83 / Month" },
  { icon: Film,             label: "Save £110 vs Monthly" },
  { icon: LayoutList,       label: "No Monthly Renewals" },
  { icon: MonitorSmartphone,label: "Live British TV & Sports" },
  { icon: Settings2,        label: "Movies & TV Series" },
  { icon: Headphones,       label: "Customer Support Included" },
  { icon: Zap,              label: "HD & 4K Where Available" },
];

export default function ChooseRightPlanSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl w-full px-5 sm:px-8 py-12 sm:py-16 lg:py-24">

        {/* ── Section heading (centered) ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="text-center mb-10 sm:mb-14"
        >
          <h2
            className="text-[26px] sm:text-[32px] lg:text-[40px] font-extrabold tracking-tight leading-[1.15] mb-3"
            style={{ color: NAVY }}
          >
            Why Choose the Annual Package or{" "}
            <span style={{ color: RED }}>12-Month British IPTV</span> Subscription?
          </h2>
          {/* Red accent line */}
          <div
            className="mx-auto mt-3 mb-5 h-[3px] w-10 rounded-full"
            style={{ backgroundColor: RED }}
          />
          <p className="text-[#343341] text-[13.5px] sm:text-[15px] leading-relaxed max-w-2xl mx-auto">
            The 12-month package is the strongest option for customers who plan
            to use their IPTV subscription regularly. At £70 for the year, it
            reduces the monthly equivalent to approximately £5.83 and saves £110
            compared with purchasing twelve separate monthly packages.
          </p>
        </motion.div>

        {/* ── Plan card ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="mx-auto max-w-5xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-zinc-200 shadow-[0_8px_40px_rgba(11,30,92,0.09)]">

            {/* ── LEFT: plan identity panel ── */}
            <div
              className="lg:col-span-5 relative flex flex-col justify-between p-7 sm:p-9 overflow-hidden"
              style={{ backgroundColor: NAVY }}
            >
              {/* Decorative circles */}
              <div
                className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full opacity-10"
                style={{ backgroundColor: RED }}
              />
              <div
                className="pointer-events-none absolute -bottom-20 -left-12 h-64 w-64 rounded-full opacity-[0.07]"
                style={{ backgroundColor: "#fff" }}
              />

              <div className="relative z-10">
                {/* Badge */}
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold tracking-widest uppercase mb-5"
                  style={{ backgroundColor: `${RED}`, color: "#fff" }}
                >
                  <ShieldCheck className="h-3 w-3" />
                  Best Value — Save £110
                </span>

                <h3 className="text-[22px] sm:text-[26px] font-extrabold leading-tight text-white mb-3">
                  12-Month British<br />IPTV Subscription (£70)
                </h3>

                <div
                  className="mb-5 h-[3px] w-8 rounded-full"
                  style={{ backgroundColor: RED }}
                />

                <p className="text-white/70 text-[13px] sm:text-[14px] leading-relaxed">
                  For customers planning to use IPTV regularly, the annual
                  subscription offers considerably better value than repeatedly
                  purchasing the monthly option.
                </p>
              </div>

              {/* CTA button */}
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="/contact/"
                className="relative z-10 mt-8 inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-[13px] sm:text-[14px] font-bold text-white shadow-lg transition-opacity hover:opacity-90"
                style={{ backgroundColor: RED }}
              >
                Buy 12-month IPTV UK Subscription
                <ArrowRight className="h-4 w-4" />
              </motion.a>
            </div>

            {/* ── RIGHT: features grid ── */}
            <div className="lg:col-span-7 bg-white p-7 sm:p-9 flex flex-col justify-center">
              <p
                className="text-[11px] font-bold tracking-widest uppercase mb-5"
                style={{ color: RED }}
              >
                ✦ What&apos;s Included
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {planFeatures.map((feat, index) => {
                  const Icon = feat.icon;
                  return (
                    <motion.div
                      key={feat.label}
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: 0.15 + index * 0.06,
                        ease: "easeOut",
                      }}
                      className="flex items-center gap-3 rounded-xl border border-zinc-100 bg-zinc-50/60 px-4 py-3 hover:border-zinc-200 hover:bg-white hover:shadow-[0_2px_12px_rgba(11,30,92,0.07)] transition-all duration-200"
                    >
                      {/* Check circle */}
                      <span
                        className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full"
                        style={{ backgroundColor: `${RED}12` }}
                      >
                        <Check
                          className="h-3.5 w-3.5"
                          style={{ color: RED }}
                          strokeWidth={2.5}
                        />
                      </span>

                      {/* Icon + label */}
                      <div className="flex items-center gap-2 min-w-0">
                        <Icon
                          className="h-4 w-4 flex-shrink-0"
                          style={{ color: NAVY }}
                          strokeWidth={1.7}
                        />
                        <span
                          className="text-[13px] font-semibold leading-tight truncate"
                          style={{ color: NAVY }}
                        >
                          {feat.label}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
