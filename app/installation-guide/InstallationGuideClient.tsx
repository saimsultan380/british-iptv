"use client";

import Image from "next/image";
import {
  ArrowRight,
  Settings,
  Headphones,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";
import SkewedTextReveal from "@/components/SkewedTextReveal";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import BeforeYouStartSection from "@/components/BeforeYouStartSection";
import TroubleshootingSection from "@/components/TroubleshootingSection";
import InstallationTipsSection from "@/components/InstallationTipsSection";
import InstallationCTASection from "@/components/InstallationCTASection";
import InstallationFAQ from "@/components/InstallationFAQ";

const NAVY = "#0B1E5C";
const RED = "#D72C2C";

const stats = [
  { icon: Settings,   label: "Easy device configuration" },
  { icon: Headphones, label: "Dedicated technical support when required" },
  { icon: Zap,        label: "Quick IPTV activation" },
];

export default function InstallationGuideClient() {
  return (
    <div className="min-h-screen bg-white text-zinc-950 font-sans antialiased flex flex-col">
      <Header />

      {/* ── Hero Section ── */}
      <main className="pt-24 pb-0 sm:pt-36 lg:pt-44">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center">

            {/* LEFT: Heading + body + CTA */}
            <div className="flex flex-col order-1">
              <SkewedTextReveal
                className="text-[28px] sm:text-[36px] lg:text-[38px] font-extrabold tracking-tight leading-[1.1] mb-5"
                style={{ color: NAVY }}
              >
                <span style={{ color: RED }}>British IPTV</span> Installation:
                How to Set Up IPTV UK on All Compatible Devices in Minutes
              </SkewedTextReveal>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                className="space-y-3 text-[#343341] text-[12.5px] sm:text-[13px] leading-relaxed mb-7"
              >
                <p>
                  Install Brit IPTV on your favourite devices with our simple,
                  step-by-step UK IPTV setup guide. Whether you watch TV on an
                  Amazon Firestick, Samsung Smart TV, Android TV, iPhone or
                  another compatible device, follow the instructions below to
                  set up your IPTV subscription.
                </p>
                <p>
                  Our British IPTV installation guide explains how to download
                  IPTV apps, enter your Xtream Codes login details, add an M3U
                  playlist and start watching live TV, movies and series.
                </p>
                <p>
                  New to IPTV UK? You do not need advanced technical knowledge
                  to install an IPTV player. Simply choose your device, install
                  a compatible app, and connect your subscription using the
                  login details provided by Brit IPTV.
                </p>
              </motion.div>

              {/* CTA row */}
              <div className="flex flex-wrap items-center gap-3">
                <motion.a
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.22 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="#installation-tabs"
                  className="inline-flex items-center gap-3 w-full sm:w-fit rounded-xl border border-zinc-200 bg-white px-5 py-3.5 text-[12.5px] sm:text-[13.5px] font-bold text-zinc-800 hover:bg-zinc-50 transition-all shadow-sm"
                >
                  <Settings className="h-5 w-5 flex-shrink-0" style={{ color: NAVY }} />
                  <span>Get British IPTV Setup Help</span>
                  <ArrowRight className="h-4 w-4 flex-shrink-0" style={{ color: RED }} />
                </motion.a>
                <motion.a
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.26 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="/subscription-plans/"
                  className="inline-flex items-center gap-2 w-full sm:w-fit rounded-xl px-5 py-3.5 text-[12.5px] sm:text-[13.5px] font-bold text-white transition-all shadow-sm"
                  style={{ backgroundColor: RED }}
                >
                  <span>Explore IPTV Plans</span>
                  <ArrowRight className="h-4 w-4 flex-shrink-0" />
                </motion.a>
              </div>
            </div>

            {/* RIGHT: UK map image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: "easeOut", delay: 0.1 }}
              className="flex justify-center items-center order-2"
            >
              <div className="relative w-full max-w-[420px] lg:max-w-[520px] xl:max-w-[560px] aspect-square">
                <Image
                  src="/IPTV Installation Guide – Easy IPTV Setup for All Compatible Devices.PNG"
                  alt="IPTV Installation Guide – Easy IPTV Setup for All Compatible Devices"
                  fill
                  priority
                  className="object-contain"
                  sizes="(max-width: 1024px) 90vw, 50vw"
                />
              </div>
            </motion.div>

          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.38 }}
            className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 pb-10"
          >
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={i}
                  className="flex items-center gap-3 sm:gap-4 rounded-xl border border-zinc-200 bg-white px-4 py-4 sm:px-5 sm:py-5 shadow-[0_2px_12px_rgba(11,30,92,0.04)]"
                >
                  <div
                    className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-zinc-100"
                    style={{ backgroundColor: `${NAVY}08` }}
                  >
                    <Icon className="h-5 w-5" style={{ color: NAVY }} />
                  </div>
                  <span
                    className="text-[13px] sm:text-[14px] font-semibold leading-snug"
                    style={{ color: NAVY }}
                  >
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </motion.div>

        </div>
      </main>

      <ScrollReveal>
        <BeforeYouStartSection />
      </ScrollReveal>
      <ScrollReveal>
        <TroubleshootingSection />
      </ScrollReveal>
      <ScrollReveal>
        <InstallationTipsSection />
      </ScrollReveal>
      <ScrollReveal>
        <InstallationFAQ />
      </ScrollReveal>
      <ScrollReveal>
        <InstallationCTASection />
      </ScrollReveal>
      <Footer />
    </div>
  );
}
