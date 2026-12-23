"use client";

import Image from "next/image";
import {
  Zap,
  Sparkles,
  LibraryBig,
  MonitorSmartphone,
  Settings2,
  Gift,
  Headphones,
  BadgePoundSterling,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

const NAVY = "#0B1E5C";
const RED = "#D72C2C";

const features = [
  {
    icon: <LibraryBig className="h-5 w-5" />,
    title: "1. Extensive British and International Content",
    desc: "Explore a wide selection of British and international entertainment with an IPTV subscription designed for different viewing preferences.",
  },
  {
    icon: <Sparkles className="h-5 w-5" />,
    title: "2. HD, Full HD and 4K IPTV Streaming",
    desc: "Enjoy clear picture quality with HD, Full HD and 4K IPTV streaming on supported devices and available content.",
  },
  {
    icon: <MonitorSmartphone className="h-5 w-5" />,
    title: "3. Compatible with Popular Streaming Devices",
    desc: "Access your UK IPTV subscription through Firestick, Android TV, Smart TVs, Apple devices, smartphones and compatible tablets.",
  },
  {
    icon: <Zap className="h-5 w-5" />,
    title: "4. Flexible IPTV Subscription Packages",
    desc: "Choose 1, 3, 6 or 12-month British IPTV plans according to your budget and preferred subscription duration.",
  },
  {
    icon: <Gift className="h-5 w-5" />,
    title: "5. 24-Hour IPTV Free Trial",
    desc: "Test our IPTV UK service for 24 hours before purchasing and explore its features on your compatible device.",
  },
  {
    icon: <Settings2 className="h-5 w-5" />,
    title: "6. Simple Setup and Quick Activation",
    desc: "Get started with your IPTV subscription through straightforward setup instructions and account activation assistance.",
  },
  {
    icon: <Headphones className="h-5 w-5" />,
    title: "7. Helpful Customer Support",
    desc: "Get assistance with subscription enquiries, device configuration, account activation, and common IPTV streaming issues.",
  },
  {
    icon: <BadgePoundSterling className="h-5 w-5" />,
    title: "8. Affordable UK IPTV Subscription Prices",
    desc: "Choose budget-friendly packages, with our 12-month IPTV subscription costing just £70, equivalent to £5.83 monthly.",
  },
];

export default function WhyBestSection() {
  const phoneNumber = "447482794475";

  return (
    <section className="mx-auto max-w-7xl w-full px-6 py-12 sm:px-8 sm:py-16 lg:py-24 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">

        {/* Left: Heading + intro + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex flex-col"
        >
          <span
            className="text-[11px] sm:text-xs font-bold tracking-widest uppercase mb-3"
            style={{ color: RED }}
          >
            #1 Trusted IPTV British Provider in the UK at Discounted Rates with Reselling
          </span>
          <h2 className="text-[26px] sm:text-4xl lg:text-[40px] font-extrabold tracking-tight leading-[1.12]">
            <span style={{ color: NAVY }}>Get British IPTV 4K from the </span>
            <span style={{ color: RED }}>Best IPTV Provider in the UK</span>
            <span style={{ color: NAVY }}> to Enjoy UK IPTV Streaming</span>
          </h2>

          <div className="mt-4 sm:mt-6 space-y-3 text-[#343341] text-[13px] sm:text-[15px] leading-relaxed">
            <p>
              Experience high-quality UK IPTV streaming with Brit IPTV. Enjoy a
              broad live IPTV UK channel list, sports, movies and TV series in
              HD, Full HD and 4K quality where available.
            </p>
            <p>
              Watch your favourite entertainment on Amazon Firestick, Android TV,
              Samsung and LG Smart TVs, Apple TV, smartphones and tablets. Our
              IPTV service makes it easy to stream on compatible devices without
              a satellite dish.
            </p>
            <p>
              Brit IPTV offers flexible subscription options, convenient setup,
              and customer support to make your everyday streaming experience
              simple and enjoyable.
            </p>
          </div>

          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent("Hi, I want to know more about Brit IPTV UK")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-fit items-center gap-2 rounded-[6px] px-6 text-[13px] sm:text-sm font-bold text-white shadow-lg shadow-red-500/20 transition-colors"
              style={{ backgroundColor: RED }}
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Us</span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="/subscription-plans/"
              className="inline-flex h-12 w-fit items-center gap-2 rounded-[6px] border border-zinc-200 bg-white px-6 text-[13px] sm:text-sm font-bold transition-colors hover:bg-zinc-50"
              style={{ color: NAVY }}
            >
              <span>Get Instant Access</span>
              <ArrowRight className="h-4 w-4" />
            </motion.a>
          </div>
        </motion.div>

        {/* Right: dashboard image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="lg:col-span-7 relative"
        >
          <div className="relative w-full max-w-[360px] sm:max-w-[560px] lg:max-w-none mx-auto aspect-[1024/819]">
            <Image
              src="/Why We Are Considered One of the Best IPTV UK Services.PNG"
              alt="Get British IPTV 4K from the Best IPTV Provider in the UK"
              fill
              className="object-contain"
              sizes="(max-width: 640px) 360px, (max-width: 1024px) 560px, 720px"
            />
          </div>
        </motion.div>

      </div>

      {/* Why Choose Brit IPTV subheading + 8 feature cards */}
      <div className="mt-12 sm:mt-16">
        <div className="max-w-3xl mb-6 sm:mb-8">
          <h3
            className="text-[22px] sm:text-3xl font-extrabold tracking-tight leading-tight"
            style={{ color: NAVY }}
          >
            Why Choose Brit IPTV for Your{" "}
            <span style={{ color: RED }}>British IPTV Subscription?</span>
          </h3>
          <p className="mt-2.5 text-[#343341] text-[13px] sm:text-[15px] leading-relaxed">
            Choose Brit IPTV for convenient streaming, flexible subscription
            options, and entertainment across compatible devices. Our UK IPTV
            service focuses on picture quality, easy setup, and helpful customer
            support.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
            whileHover={{ y: -4 }}
            className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div
              className="flex h-11 w-11 items-center justify-center rounded-xl mb-3"
              style={{ backgroundColor: "#0B1E5C14", color: NAVY }}
            >
              {feature.icon}
            </div>
            <h3
              className="text-[14px] sm:text-[15px] font-bold mb-1.5"
              style={{ color: NAVY }}
            >
              {feature.title}
            </h3>
            <p className="text-[12px] sm:text-[12.5px] text-[#343341] leading-relaxed">
              {feature.desc}
            </p>
          </motion.div>
        ))}
        </div>
      </div>
    </section>
  );
}
