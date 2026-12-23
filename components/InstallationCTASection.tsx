"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Headphones } from "lucide-react";

const NAVY = "#0B1E5C";
const RED = "#D72C2C";
const PHONE_NUMBER = "447482794475";

const supportAreas = [
  "IPTV activation",
  "Device setup",
  "Login assistance",
  "Application recommendations",
  "Device configuration",
  "General troubleshooting",
];

export default function InstallationCTASection() {
  const supportHref = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(
    "Hi, I need help completing my IPTV installation",
  )}`;

  return (
    <section className="mx-auto max-w-7xl w-full px-5 sm:px-8 py-12 sm:py-16 lg:py-20 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white px-6 py-10 sm:px-12 sm:py-16 lg:px-16 lg:py-20 text-center shadow-[0_8px_40px_rgba(11,30,92,0.06)]"
      >
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full blur-[100px]"
          style={{ backgroundColor: `${RED}14` }}
        />

        <div className="relative z-10 flex flex-col items-center max-w-3xl mx-auto">
          <h2
            className="text-[24px] sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.15] mb-4 sm:mb-5"
            style={{ color: NAVY }}
          >
            Ready to Stream{" "}
            <span style={{ color: RED }}>British IPTV</span>? Get Your Device
            Set Up with Brit IPTV
          </h2>

          <p className="text-[#343341] text-[13px] sm:text-[15px] leading-relaxed mb-5 sm:mb-6">
            Ready to watch British IPTV on your favourite screen? Set up your
            IPTV UK subscription on Firestick, Smart TV, Android or iOS with our
            easy-to-follow installation guides. If you need help with player
            activation, Xtream Codes login or M3U playlist configuration, our
            Brit IPTV support team is here to assist you.
          </p>

          <p className="text-[#343341] text-[13px] sm:text-[14px] leading-relaxed mb-8 sm:mb-10">
            Get your device set up and start streaming your favourite live TV
            channels, movies and series.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="/subscription-plans/"
              className="inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-lg px-6 sm:px-8 text-[12.5px] sm:text-sm font-bold text-white shadow-md shadow-red-500/20 transition-colors whitespace-nowrap"
              style={{ backgroundColor: RED }}
            >
              Get IPTV UK Subscription
              <ArrowRight className="h-4 w-4" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={supportHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 sm:h-12 items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white px-6 sm:px-8 text-[12.5px] sm:text-sm font-bold transition-colors hover:bg-zinc-50 whitespace-nowrap"
              style={{ color: NAVY }}
            >
              <Headphones className="h-4 w-4" />
              Contact Us for Setup Help
            </motion.a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
