"use client";

import React from "react";
import {
  Tv,
  Trophy,
  Film,
  LayoutList,
  RotateCcw,
  MonitorSmartphone,
  Monitor,
  Heart,
} from "lucide-react";
import { motion } from "framer-motion";

const NAVY = "#0B1E5C";
const RED = "#D72C2C";

const features = [
  {
    icon: Tv,
    title: "Flexible IPTV Subscription Plans",
    description:
      "Choose from 1, 3, 6 and 12-month packages starting at £15. Select a subscription duration that suits your budget and viewing requirements.",
  },
  {
    icon: Trophy,
    title: "Better Value with the 12-Month Package",
    description:
      "Get a full year of IPTV access for £70. The annual package offers the lowest monthly equivalent at approximately £5.83, saving you £110 compared with twelve individual monthly purchases.",
  },
  {
    icon: Film,
    title: "Live TV, Sports and On-Demand Entertainment",
    description:
      "Access available British TV channels, sports, movies and TV series through your active subscription and compatible IPTV player.",
  },
  {
    icon: Monitor,
    title: "HD and 4K Content Where Available",
    description:
      "Enjoy available content in HD and 4K, depending on the channel, streaming device and internet connection.",
    badge: "4K",
  },
  {
    icon: MonitorSmartphone,
    title: "Compatibility with Popular Streaming Devices",
    description:
      "Set up your subscription on compatible Amazon Firestick, Samsung and LG Smart TVs, Android TV boxes, smartphones, tablets and computers.",
  },
  {
    icon: LayoutList,
    title: "Simple IPTV Setup and Activation",
    description:
      "Connect your subscription using a supported M3U playlist or Xtream Codes login. Follow our installation instructions to configure your preferred IPTV player.",
  },
  {
    icon: RotateCcw,
    title: "Customer Support When You Need Assistance",
    description:
      "Get help with subscription enquiries, account setup, IPTV player compatibility and common installation issues.",
  },
  {
    icon: Heart,
    title: "Choose Your Brit IPTV Subscription",
    description:
      "Flexible subscription options with straightforward setup and customer assistance.",
    isCta: true,
  },
];

const bulletItems = [
  "Flexible IPTV Subscription Plans",
  "Better Value with the 12-Month Package",
  "Live TV, Sports and On-Demand Entertainment",
  "HD and 4K Content Where Available",
  "Compatibility with Popular Streaming Devices",
  "Simple IPTV Setup and Activation",
  "Customer Support When You Need Assistance",
];

export default function BestIPTVFeaturesSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl w-full px-5 sm:px-8 py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

          {/* ── LEFT COLUMN ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-4 flex flex-col lg:self-start"
          >
            {/* Heading */}
            <h2
              className="text-[28px] sm:text-[32px] lg:text-[38px] font-extrabold tracking-tight leading-[1.15]"
              style={{ color: NAVY }}
            >
              Why Choose{" "}
              <span style={{ color: RED }}>Brit IPTV</span>{" "}
              for Your UK IPTV Subscription?
            </h2>

            {/* Red underline accent */}
            <div
              className="mt-3 mb-5 h-[3px] w-10 rounded-full"
              style={{ backgroundColor: RED }}
            />

            {/* Body paragraphs */}
            <p className="text-[#343341] text-[13px] sm:text-[14px] leading-relaxed mb-4">
              Choosing the right British IPTV subscription means finding a
              package that fits your budget, supports your devices and provides
              access to the content you enjoy. Brit IPTV offers flexible
              subscription options with straightforward setup and customer
              assistance.
            </p>

            {/* Bullet list */}
            <p
              className="text-[13px] font-semibold mb-3"
              style={{ color: NAVY }}
            >
              Why viewers choose Brit IPTV:
            </p>
            <ul className="space-y-1.5 mb-8">
              {bulletItems.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span
                    className="h-2 w-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: RED }}
                  />
                  <span className="text-[#343341] text-[13px] sm:text-[13.5px]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA text block */}
            <div className="border-t border-zinc-100 pt-5">
              <p
                className="text-[13.5px] font-bold mb-1"
                style={{ color: NAVY }}
              >
                Discover a Better IPTV Experience
              </p>
              <p className="text-[#343341] text-[12.5px] sm:text-[13px] leading-relaxed">
                Enjoy live television, sports, movies, and entertainment from
                one convenient platform.
              </p>
            </div>
          </motion.div>

          {/* ── RIGHT COLUMN — 2×4 card grid with connector dots ── */}
          <div className="lg:col-span-8 relative">

            {/* Decorative vertical connector dots — left edge */}
            <div className="hidden lg:flex absolute -left-5 top-0 bottom-0 flex-col items-center justify-between py-8 pointer-events-none">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: RED }} />
                  <span className="h-1.5 w-1.5 rounded-full opacity-40" style={{ backgroundColor: RED }} />
                </div>
              ))}
            </div>

            {/* Decorative vertical connector dots — right edge */}
            <div className="hidden lg:flex absolute -right-5 top-0 bottom-0 flex-col items-center justify-between py-8 pointer-events-none">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: RED }} />
                  <span className="h-1.5 w-1.5 rounded-full opacity-40" style={{ backgroundColor: RED }} />
                </div>
              ))}
            </div>

            {/* Card Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border border-zinc-200 rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(11,30,92,0.07)]">
              {features.map((feat, index) => {
                const Icon = feat.icon;
                const isLastRow = index >= features.length - 2;
                const isRightCol = index % 2 === 1;

                return (
                  <motion.div
                    key={feat.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.06,
                      ease: "easeOut",
                    }}
                    className={[
                      "relative flex flex-col gap-2.5 p-5 sm:p-6 bg-white",
                      // right border between two columns
                      !isRightCol ? "sm:border-r border-zinc-200" : "",
                      // bottom border between rows (not last row)
                      !isLastRow ? "border-b border-zinc-200" : "",
                      // hover
                      "hover:bg-zinc-50/60 transition-colors duration-200",
                      // CTA card subtle tint
                      feat.isCta ? "bg-[#0B1E5C]/[0.02]" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {/* Icon area */}
                    <div className="relative self-start">
                      {/* Badge (4K) */}
                      {feat.badge && (
                        <span
                          className="absolute -top-1 -right-4 text-[9px] font-black tracking-wide px-1 rounded"
                          style={{ color: NAVY, backgroundColor: `${NAVY}14` }}
                        >
                          {feat.badge}
                        </span>
                      )}
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-xl border"
                        style={{
                          borderColor: feat.isCta ? `${RED}40` : `${NAVY}20`,
                          backgroundColor: feat.isCta
                            ? `${RED}0D`
                            : `${NAVY}08`,
                        }}
                      >
                        <Icon
                          className="h-5 w-5"
                          style={{
                            color: feat.isCta ? RED : NAVY,
                          }}
                          strokeWidth={1.6}
                        />
                      </div>
                    </div>

                    {/* Text */}
                    <div>
                      <h3
                        className="text-[13.5px] sm:text-[14px] font-bold leading-snug mb-1"
                        style={{ color: NAVY }}
                      >
                        {feat.title}
                      </h3>
                      <p className="text-[#343341] text-[12px] sm:text-[12.5px] leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
