"use client";

import { Check, CalendarDays, ArrowUpRight, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const NAVY = "#0B1E5C";
const RED = "#D72C2C";

type Plan = {
  name: string;
  price: number;
  monthlyEquivalent: string;
  ctaLabel: string;
  features: string[];
  recommended?: boolean;
};

const plans: Plan[] = [
  {
    name: "1 Month",
    price: 15,
    monthlyEquivalent: "£15.00 / mo",
    ctaLabel: "Get 1 Month Plan",
    features: [
      "Monthly IPTV subscription",
      "Live British TV channels",
      "Sports and entertainment",
      "Movies and TV series",
      "HD and 4K content where available",
      "Compatible with popular streaming devices",
      "Customer support",
    ],
  },
  {
    name: "3 Months",
    price: 25,
    monthlyEquivalent: "£8.33 / mo",
    ctaLabel: "Get 3 Month Plan",
    features: [
      "Save £20 compared with monthly plans",
      "Live British TV channels",
      "Sports and entertainment",
      "Movies and TV series",
      "HD and 4K content where available",
      "Compatible with popular streaming devices",
      "Customer support",
    ],
  },
  {
    name: "6 Months",
    price: 40,
    monthlyEquivalent: "£6.67 / mo",
    ctaLabel: "Get 6 Month Plan",
    features: [
      "Save £50 compared with monthly plans",
      "Live British TV channels",
      "Sports and entertainment",
      "Movies and TV series",
      "HD and 4K content where available",
      "Compatible with popular streaming devices",
      "Customer support",
    ],
  },
  {
    name: "12 Months",
    price: 70,
    monthlyEquivalent: "£5.83 / mo",
    ctaLabel: "Get 12 Month Plan",
    recommended: true,
    features: [
      "Save £110 compared with monthly plans",
      "Live British TV channels",
      "Sports and entertainment",
      "Movies and TV series",
      "HD and 4K content where available",
      "Compatible with popular streaming devices",
      "Customer support",
    ],
  },
];

export default function PricingSection() {
  const phoneNumber = "447482794475";

  return (
    <section
      id="comparison"
      className="mx-auto max-w-7xl w-full px-5 sm:px-8 py-12 sm:py-16 lg:py-24 bg-white overflow-hidden scroll-mt-28"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center mb-8 sm:mb-12"
      >
        <span
          className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-3"
          style={{ color: RED }}
        >
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: RED }} />
          Compare Our IPTV UK Subscription Prices
        </span>
        <h2
          className="text-[26px] sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-[1.12] mb-3 sm:mb-4"
          style={{ color: NAVY }}
        >
          Choose Your Brit IPTV Subscription UK Plan and Enjoy Premium UK Streaming
        </h2>
        <p className="text-[#343341] text-[12.5px] sm:text-[15px] font-medium max-w-2xl mx-auto leading-relaxed">
          Find the right British IPTV Subscription package for your viewing
          needs with Brit IPTV. Choose a monthly, quarterly, six-month, or
          annual IPTV subscription and enjoy live TV, sports, movies, and
          series. Save more with our longer-term IPTV UK plans.
        </p>
      </motion.div>

      {/* Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch"
      >
        {plans.map((plan, index) => {
          const message = `I want to subscribe to the ${plan.name} British IPTV plan (£${plan.price}).`;
          return (
            <div
              key={index}
              className={`relative flex flex-col w-full p-5 sm:p-6 rounded-2xl border transition-all duration-300 ${
                plan.recommended
                  ? "bg-white border-2 shadow-[0_20px_50px_rgba(215,44,44,0.12)]"
                  : "bg-white border-zinc-200 shadow-sm hover:shadow-md"
              }`}
              style={plan.recommended ? { borderColor: RED } : undefined}
            >
              {plan.recommended && (
                <div
                  className="absolute top-4 right-4 text-[10px] sm:text-[11px] font-bold"
                  style={{ color: RED }}
                >
                  Best Value
                </div>
              )}

              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl mb-5"
                style={{ backgroundColor: "#D72C2C14", color: RED }}
              >
                <CalendarDays className="h-5 w-5" />
              </div>

              <h3
                className="text-[16px] sm:text-[18px] font-bold mb-2"
                style={{ color: NAVY }}
              >
                {plan.name}
              </h3>

              <div className="mb-5 flex items-baseline gap-1.5">
                <span
                  className="text-[34px] sm:text-[38px] font-extrabold leading-none"
                  style={{ color: RED }}
                >
                  £{plan.price}
                </span>
                <span className="text-[12px] sm:text-[13px] text-zinc-400 font-medium">
                  ({plan.monthlyEquivalent})
                </span>
              </div>

              <div className="space-y-3 mb-6 flex-grow">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2.5">
                    <div
                      className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full mt-0.5"
                      style={{ backgroundColor: RED, color: "#fff" }}
                    >
                      <Check className="h-2.5 w-2.5 stroke-[3]" />
                    </div>
                    <span className="text-[12px] sm:text-[13px] text-zinc-600 font-medium leading-snug">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <motion.a
                whileTap={{ scale: 0.98 }}
                href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between h-11 w-full rounded-xl px-4 text-[12.5px] sm:text-[13px] font-bold transition-all"
                style={
                  plan.recommended
                    ? {
                        backgroundColor: RED,
                        color: "#fff",
                        boxShadow: "0 10px 25px rgba(215,44,44,0.25)",
                      }
                    : {
                        backgroundColor: "#fff",
                        color: NAVY,
                        border: "1px solid #e4e4e7",
                      }
                }
              >
                <span>{plan.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>
            </div>
          );
        })}
      </motion.div>

      {/* Annual Value Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
        className="mt-8 sm:mt-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between rounded-2xl border border-zinc-200 bg-zinc-50/70 px-5 py-5 sm:px-8 sm:py-6"
      >
        <div className="max-w-2xl">
          <h3
            className="text-base sm:text-lg font-extrabold leading-tight"
            style={{ color: NAVY }}
          >
            Get 12 Months of British IPTV for Just{" "}
            <span style={{ color: RED }}>£70</span> or{" "}
            <span style={{ color: RED }}>£5.83/Month</span>
          </h3>
          <p className="mt-1.5 text-[12.5px] sm:text-[13.5px] text-[#343341] leading-relaxed">
            Enjoy a full year of entertainment with our annual UK IPTV
            subscription for just £70, working out at only £5.83 per month. Get
            better value with a longer subscription and enjoy your favourite
            live TV, sports, movies and series.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href="/contact/"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-zinc-200 bg-white px-5 text-[12.5px] sm:text-[13px] font-bold transition-colors hover:bg-zinc-50"
            style={{ color: NAVY }}
          >
            Request IPTV UK Free Trial
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent("I want to subscribe to the 12 Months British IPTV plan (£70).")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-[12.5px] sm:text-[13px] font-bold text-white shadow-[0_8px_24px_rgba(215,44,44,0.25)]"
            style={{ backgroundColor: RED }}
          >
            <span>Buy 12-Month British IPTV Subscription</span>
            <ArrowRight className="h-4 w-4" />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
