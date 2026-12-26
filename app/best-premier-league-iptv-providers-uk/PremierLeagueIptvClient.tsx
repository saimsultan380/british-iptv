"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const NAVY = "#0B1E5C";
const RED = "#D72C2C";
const HERO_IMG =
  "/IPTV Subscription UK – Premium Streaming for Live TV, Sports, Movies & Series.PNG";

const faqs = [
  {
    q: "1. What are the best Premier League IPTV providers in the UK?",
    a: "For authorised live Premier League coverage, Sky Sports and TNT Sports are the two main UK broadcasters. Sky Sports offers the largest share of live fixtures, while TNT Sports provides additional exclusive matches. NOW and HBO Max provide online streaming options for their respective sports coverage.",
  },
  {
    q: "2. What is the best IPTV for Premier League football?",
    a: "The best option depends on how many live matches you want to watch. Sky Sports is the strongest single option for Premier League coverage, with NOW offering flexible access to Sky Sports. TNT Sports is another important choice for additional fixtures.",
  },
  {
    q: "3. Can I watch EPL football through an IPTV subscription?",
    a: "Yes. You can watch EPL football through authorised internet-based television services. In the UK, Sky Sports and TNT Sports hold the live broadcasting rights for the 2026/27 season.",
  },
  {
    q: "4. Which IPTV Premier League channels should I look for?",
    a: "Sky Sports Premier League, Sky Sports Main Event, Sky Sports Football and TNT Sports are important channels for UK football fans. Check the subscription details to confirm which channels are included and whether the provider has distribution permission.",
  },
  {
    q: "5. Can I watch EPL IPTV subscription content on Firestick?",
    a: "Yes. You can watch authorised Premier League streams on compatible Fire TV devices using the official applications supported by your broadcaster. Check the device requirements before subscribing.",
  },
  {
    q: "6. Is a 12-month IPTV subscription better for Premier League football?",
    a: "A 12-month subscription may offer a lower monthly cost, but it is important to check the provider's reliability, broadcasting permissions and renewal conditions. A longer plan is not automatically better if it does not include the sports coverage you need.",
  },
  {
    q: "7. Does IPTV show Premier League matches live?",
    a: "IPTV services can deliver live Premier League coverage when they have the appropriate broadcasting rights. In the UK, Sky Sports and TNT Sports provide the authorised live coverage for the 2026/27 season.",
  },
  {
    q: "8. Can I watch every Premier League fixture live in the UK?",
    a: "No. The UK broadcasting arrangements cover at least 267 of the 380 fixtures live through Sky Sports and TNT Sports. The Saturday 3pm blackout also restricts live broadcasts of matches during that period.",
  },
  {
    q: "9. What is the difference between Sky Sports and TNT Sports for EPL coverage?",
    a: "Sky Sports broadcasts at least 215 Premier League matches per season, while TNT Sports broadcasts 52. Their fixture selections differ, so fans who want the widest available live coverage may need access to both services.",
  },
  {
    q: "10. Which is the best streaming service in the UK for Premier League football?",
    a: "Sky Sports is the strongest single option for live Premier League coverage because it broadcasts the largest number of matches. NOW provides flexible access to Sky Sports, while HBO Max is the streaming home of TNT Sports in the UK.",
  },
];

export default function PremierLeagueIptvClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white text-zinc-950 font-sans antialiased flex flex-col">
      <Header />

      <main className="flex-grow pt-28 pb-16 sm:pt-36 sm:pb-24">
        <article className="mx-auto max-w-4xl px-5 sm:px-8">
          <Link
            href="/blog/"
            className="inline-flex items-center gap-2 text-[13px] font-bold mb-6 hover:opacity-80"
            style={{ color: RED }}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>

          <h1
            className="text-[28px] sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.15] mb-5"
            style={{ color: NAVY }}
          >
            Best Premier League IPTV Providers in the UK for Live EPL Football
          </h1>

          <div className="space-y-4 text-[#343341] text-[14.5px] sm:text-[15.5px] leading-relaxed mb-8">
            <p>
              The English Premier League brings some of the biggest football
              matches to British screens every week. Whether you support
              Manchester United, Liverpool, Arsenal, Chelsea or Manchester City,
              having access to the right sports channels makes it easier to
              follow your team throughout the season.
            </p>
            <p>
              However, choosing between different streaming services and IPTV
              subscriptions can be confusing. If you are comparing the best
              Premier League IPTV providers in the UK, this guide explains what
              to look for, which services currently hold official broadcasting
              rights, and how to choose a suitable subscription for watching EPL
              football online.
            </p>
          </div>

          {/* Featured Image — fits completely without cropping */}
          <div className="relative w-full aspect-[16/9] rounded-2xl border border-zinc-200 bg-zinc-50 overflow-hidden mb-10 p-4">
            <Image
              src={HERO_IMG}
              alt="Best Premier League IPTV Providers in the UK for Live EPL Football"
              fill
              priority
              className="object-contain p-3"
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>

          <div className="space-y-10 text-[#343341] text-[14.5px] sm:text-[15.5px] leading-relaxed">
            <section className="space-y-5">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                What Are the Best Premier League IPTV Providers in the UK?
              </h2>
              <p>
                For UK viewers, it is important to distinguish between licensed
                streaming services and independent IPTV providers. The Premier
                League&apos;s official UK broadcasting rights belong to Sky
                Sports and TNT Sports for the 2026/27 season. BBC Sport holds
                the free-to-air highlights rights.
              </p>

              <div className="space-y-2">
                <h3 className="text-lg font-bold" style={{ color: NAVY }}>
                  1. Sky Sports and NOW
                </h3>
                <p>
                  Sky Sports broadcasts at least 215 live Premier League matches
                  during the 2026/27 season, including Saturday evening and
                  Sunday fixtures, Monday Night Football, selected midweek
                  games, EFL and Scottish Premiership football. NOW provides
                  flexible, contract-free sports passes.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold" style={{ color: NAVY }}>
                  2. TNT Sports Through HBO Max
                </h3>
                <p>
                  TNT Sports holds the rights to 52 live Premier League matches
                  per season (including Saturday lunchtime fixtures and selected
                  midweek matches), plus UEFA Champions League, Europa League,
                  Conference League, Emirates FA Cup, UFC, MotoGP, rugby and
                  tennis. In the UK, HBO Max became the streaming home of TNT
                  Sports in March 2026.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold" style={{ color: NAVY }}>
                  3. BBC Sport and BBC iPlayer
                </h3>
                <p>
                  BBC Sport provides free Premier League highlights (Match of
                  the Day), football news, match reports and analysis, and
                  selected live sporting events.
                </p>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                Quick Comparison of UK Premier League Streaming Providers
              </h2>
              <div className="rounded-xl border border-zinc-200 overflow-hidden text-[13.5px]">
                <div
                  className="grid grid-cols-3 bg-zinc-50 px-4 py-3 font-bold border-b border-zinc-200"
                  style={{ color: NAVY }}
                >
                  <span>Provider</span>
                  <span>Premier League coverage</span>
                  <span>Best for</span>
                </div>
                {[
                  ["Sky Sports", "At least 215 live matches", "Extensive EPL coverage"],
                  ["NOW", "Sky Sports live coverage through flexible passes", "Contract-free streaming"],
                  ["TNT Sports", "52 live matches", "Saturday lunchtime and selected midweek fixtures"],
                  ["HBO Max", "TNT Sports streaming", "Online football and other live sports"],
                  ["BBC Sport", "Free highlights and analysis", "Catching up on matches"],
                ].map(([p, c, b], idx) => (
                  <div
                    key={p}
                    className={`grid grid-cols-3 gap-2 px-4 py-3 ${
                      idx < 4 ? "border-b border-zinc-100" : ""
                    }`}
                  >
                    <span className="font-bold" style={{ color: NAVY }}>
                      {p}
                    </span>
                    <span>{c}</span>
                    <span>{b}</span>
                  </div>
                ))}
              </div>
              <p>
                <strong>Important:</strong> No single UK streaming service
                provides every Premier League fixture live. Live coverage is
                divided between Sky Sports and TNT Sports, and the Saturday 3pm
                blackout restricts certain broadcasts in the UK.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                What Should the Best IPTV for Premier League Football Include?
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>1. Dedicated Premier League Sports Channels:</strong>{" "}
                  Confirm Sky Sports and TNT Sports availability and
                  distribution rights.
                </li>
                <li>
                  <strong>2. Stable Streaming Quality:</strong> Consistent video
                  playback, supported HD/Full HD streams, reliable server
                  availability and compatible IPTV apps.
                </li>
                <li>
                  <strong>3. Electronic Programme Guide (EPG):</strong> Clear
                  programme names, match schedules, start/finish times and
                  sports categories.
                </li>
                <li>
                  <strong>4. Device Compatibility:</strong> Support for Amazon
                  Fire TV Stick, Android TV, Samsung &amp; LG Smart TVs,
                  smartphones, tablets and Windows computers.
                </li>
                <li>
                  <strong>5. Customer Support and Transparent Plans:</strong>{" "}
                  Clear contact details, installation guides, renewal conditions
                  and cancellation policies.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                Which IPTV Premier League Channels Do UK Football Fans Need?
              </h2>
              <div className="rounded-xl border border-zinc-200 overflow-hidden text-[13.5px]">
                {[
                  ["Sky Sports Main Event", "Selected major live sporting events"],
                  ["Sky Sports Premier League", "Dedicated Premier League coverage"],
                  ["Sky Sports Football", "Domestic and international football"],
                  ["Sky Sports News", "Football news and updates"],
                  ["TNT Sports 1–4", "Selected live football, European competitions and other sports"],
                ].map(([ch, desc], idx) => (
                  <div
                    key={ch}
                    className={`grid grid-cols-1 sm:grid-cols-3 gap-2 px-4 py-3 ${
                      idx < 4 ? "border-b border-zinc-100" : ""
                    }`}
                  >
                    <span className="font-bold" style={{ color: NAVY }}>
                      {ch}
                    </span>
                    <span className="sm:col-span-2">{desc}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                How to Watch EPL Football Through an IPTV Subscription
              </h2>
              <ol className="list-decimal pl-6 space-y-2">
                <li>
                  <strong>Choose Your Preferred Provider:</strong> Decide
                  between Sky Sports, TNT Sports or both.
                </li>
                <li>
                  <strong>Check the Subscription Package:</strong> Review plans,
                  supported devices and streaming options.
                </li>
                <li>
                  <strong>Select a Compatible Device:</strong> Smart TVs, Fire
                  TV devices, smartphones, tablets and computers.
                </li>
                <li>
                  <strong>Install the Official Application:</strong> Download
                  from your device&apos;s official app store.
                </li>
                <li>
                  <strong>Sign In and Find Your Match:</strong> Check the live
                  sports schedule for your EPL fixture.
                </li>
                <li>
                  <strong>Enjoy Live Football:</strong> Select the match stream
                  on your preferred screen.
                </li>
              </ol>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                Monthly vs Yearly Plans &amp; UK 2026/27 Fixture Coverage
              </h2>
              <p>
                Monthly, three-month, six-month and 12-month plans suit
                different viewing habits. Together, Sky Sports (at least 215
                matches) and TNT Sports (52 matches) broadcast at least 267 of
                the 380 Premier League fixtures live in the 2026/27 season, with
                BBC Sport providing free-to-air highlights. Always verify
                whether a provider has broadcasting permission before
                subscribing.
              </p>
            </section>

            {/* FAQs */}
            <section className="space-y-4">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                Frequently Asked Questions About the Best Premier League IPTV
                Providers
              </h2>
              <div className="space-y-2.5">
                {faqs.map((item, idx) => (
                  <div
                    key={item.q}
                    className="rounded-xl border border-zinc-200 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full flex items-center justify-between px-5 py-4 text-left font-bold text-[14px]"
                      style={{ color: openFaq === idx ? RED : NAVY }}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          openFaq === idx ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openFaq === idx && (
                      <div className="px-5 pb-4 text-[13.5px] text-[#343341] border-t border-zinc-100 pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Closing CTA */}
            <section className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-8 text-center">
              <h2 className="text-2xl font-extrabold mb-3" style={{ color: NAVY }}>
                Choose the Right IPTV Subscription for Premier League Football
              </h2>
              <p className="text-[14px] text-[#343341] max-w-2xl mx-auto mb-6">
                Explore our IPTV subscription options, check the available
                sports channels and review device compatibility before making
                your decision.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  href="/subscription-plans/"
                  className="inline-flex h-11 items-center gap-2 rounded-xl px-6 text-sm font-bold text-white"
                  style={{ backgroundColor: RED }}
                >
                  <span>Explore IPTV Plans</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact/"
                  className="inline-flex h-11 items-center rounded-xl border border-zinc-200 bg-white px-6 text-sm font-bold"
                  style={{ color: NAVY }}
                >
                  Contact Support
                </Link>
              </div>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
