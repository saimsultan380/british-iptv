"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const NAVY = "#0B1E5C";
const RED = "#D72C2C";
const HERO_IMG = "/Is-IPTV-Down-Not-Working-UK-Brit-IPTV-Thumbnail.jpg";

const faqs = [
  {
    q: "Is IPTV down right now in the UK?",
    a: "IPTV outages vary between service providers. Check your provider's official support channel, test your internet connection and try another compatible device to identify the issue.",
  },
  {
    q: "Why is IPTV not working today?",
    a: "IPTV may stop working due to server outages, expired subscriptions, broadband interruptions, outdated applications, incorrect credentials or streaming source problems.",
  },
  {
    q: "How do I know if IPTV servers are down?",
    a: "Test your IPTV service on multiple compatible devices and internet connections. If the problem continues while other streaming services work normally, contact your IPTV provider to confirm its server status.",
  },
  {
    q: "Why is UK IPTV down today?",
    a: "UK IPTV services may experience temporary interruptions due to server maintenance, technical faults, broadband outages or high streaming demand. Check your specific provider for confirmed updates.",
  },
  {
    q: "Why is British IPTV down on my Firestick?",
    a: "British IPTV may stop working on Firestick because of outdated applications, corrupted cache files, network connectivity problems or account issues. Restart your device and check your IPTV player settings.",
  },
  {
    q: "Why is IPTV not working in the UK on Wi-Fi?",
    a: "Weak wireless signals, router faults, broadband disruptions and network configuration problems can affect IPTV connectivity. Restart your router and test an Ethernet connection where possible.",
  },
  {
    q: "Why is my IPTV not working, but the internet is fine?",
    a: "Your IPTV provider may have a server problem, or your account, playlist or IPTV player may require attention. Check your subscription and test another compatible device.",
  },
  {
    q: "Why are some IPTV channels not working?",
    a: "Individual IPTV channels may experience source interruptions, technical faults or broadcasting restrictions. If other channels work normally, the entire IPTV service is unlikely to be down.",
  },
  {
    q: "Can an expired IPTV subscription cause streaming problems?",
    a: "Yes. An expired IPTV subscription can prevent account authentication and restrict access to live TV channels and on-demand content.",
  },
  {
    q: "Does clearing the IPTV app cache fix streaming issues?",
    a: "Clearing the cache can resolve certain application loading problems, freezing and software-related errors. However, it cannot repair provider-side server outages.",
  },
  {
    q: "Is IPTV down during live football matches?",
    a: "High streaming demand during major football fixtures can contribute to server congestion and buffering. However, not every IPTV provider experiences downtime during live sporting events.",
  },
  {
    q: "How do I fix IPTV not working on my Smart TV?",
    a: "Restart your Smart TV, check your internet connection, update your IPTV player, verify your account credentials and refresh your playlist.",
  },
];

export default function IptvDownUkClient() {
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
            Is IPTV Down or IPTV Not Working in the UK Today? Causes and
            Solutions
          </h1>

          <div className="space-y-4 text-[#343341] text-[14.5px] sm:text-[15.5px] leading-relaxed mb-8">
            <p>
              IPTV not working suddenly can interrupt your favourite TV
              programmes, live sports, movies and entertainment. Server outages,
              unstable broadband connections, outdated IPTV players and
              subscription issues are common reasons behind streaming
              interruptions in the UK.
            </p>
            <p>
              However, IPTV downtime does not always indicate a server outage.
              Sometimes, simple changes to your device, network or application
              can restore streaming within minutes. This guide explains how to
              check whether IPTV is down, identify the actual problem and
              resolve common IPTV streaming issues across different devices in
              the UK.
            </p>
          </div>

          <div className="relative w-full aspect-video rounded-2xl border border-zinc-200 bg-zinc-50 overflow-hidden mb-10">
            <Image
              src={HERO_IMG}
              alt="IPTV Down or IPTV Not Working in UK"
              fill
              priority
              className="object-contain p-4"
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>

          <div className="space-y-10 text-[#343341] text-[14.5px] sm:text-[15.5px] leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                Is IPTV Down Today in the UK?
              </h2>
              <p>
                IPTV may experience temporary downtime due to server
                maintenance, technical faults, network congestion or service
                disruptions. However, IPTV does not operate through a single
                global server. Each IPTV provider manages its own streaming
                infrastructure.
              </p>
              <p>
                If your IPTV is not working in the UK today, check your
                provider&apos;s service status, internet connection,
                subscription validity and IPTV player before assuming a
                nationwide outage. If multiple channels fail across different
                devices and internet connections, a provider-side issue becomes
                more likely.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                How to Check If IPTV Servers Are Down
              </h2>
              <ol className="list-decimal pl-6 space-y-2">
                <li>
                  <strong>Check Your IPTV Provider&apos;s Server Status:</strong>{" "}
                  Visit your provider&apos;s official website or customer support
                  channel for maintenance announcements and updates.
                </li>
                <li>
                  <strong>Test Other Streaming Applications:</strong> Open
                  YouTube, BBC iPlayer, ITVX or another app to rule out an
                  internet or device issue.
                </li>
                <li>
                  <strong>Try IPTV on Another Device:</strong> Test your account
                  on another compatible device within your connection limits.
                </li>
                <li>
                  <strong>Check Multiple IPTV Channels:</strong> If only
                  selected channels fail, it may be an individual source issue
                  rather than the entire server.
                </li>
                <li>
                  <strong>Contact Your IPTV Provider:</strong> Confirm whether
                  there are technical difficulties, authentication issues or
                  scheduled maintenance.
                </li>
              </ol>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                Why Is IPTV Not Working Today? Common Causes
              </h2>
              <div className="rounded-xl border border-zinc-200 overflow-hidden text-[13.5px]">
                <div
                  className="grid grid-cols-3 bg-zinc-50 px-4 py-3 font-bold border-b border-zinc-200"
                  style={{ color: NAVY }}
                >
                  <span>IPTV problem</span>
                  <span>Possible cause</span>
                  <span>Recommended solution</span>
                </div>
                {[
                  ["All IPTV channels unavailable", "Server outage", "Contact your provider"],
                  ["Continuous buffering", "Unstable internet connection", "Test broadband speed"],
                  ["IPTV login failed", "Incorrect or expired credentials", "Verify account details"],
                  ["Black screen", "Playback or stream error", "Restart the player"],
                  ["IPTV app crashing", "Outdated application", "Update the IPTV app"],
                  ["Channels not loading", "Playlist or source issue", "Refresh the playlist"],
                  ["IPTV not working on Wi-Fi", "Network connectivity issue", "Check router settings"],
                  ["TV guide not loading", "EPG data error", "Refresh the EPG"],
                  ["Maximum connections reached", "Device connection limit", "Disconnect unused devices"],
                ].map(([p, c, s], idx) => (
                  <div
                    key={p}
                    className={`grid grid-cols-3 gap-2 px-4 py-3 ${
                      idx < 8 ? "border-b border-zinc-100" : ""
                    }`}
                  >
                    <span className="font-bold" style={{ color: NAVY }}>
                      {p}
                    </span>
                    <span>{c}</span>
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                How to Fix IPTV Not Working in the UK
              </h2>
              <p>
                Restart your router and streaming device for 60 seconds, check
                your internet speed, clear your IPTV player cache (without
                deleting saved logins), update your IPTV app, verify login
                details, use a wired Ethernet or strong Wi-Fi connection, and
                refresh your playlist.
              </p>
              <div className="rounded-xl border border-zinc-200 overflow-hidden text-[13.5px]">
                <div
                  className="grid grid-cols-2 bg-zinc-50 px-4 py-3 font-bold border-b border-zinc-200"
                  style={{ color: NAVY }}
                >
                  <span>Streaming quality</span>
                  <span>Suggested internet speed</span>
                </div>
                {[
                  ["SD streaming", "3–5 Mbps"],
                  ["HD streaming", "5–10 Mbps"],
                  ["Full HD streaming", "10–15 Mbps"],
                  ["4K UHD streaming", "25 Mbps or higher"],
                ].map(([q, sp], idx) => (
                  <div
                    key={q}
                    className={`grid grid-cols-2 gap-2 px-4 py-3 ${
                      idx < 3 ? "border-b border-zinc-100" : ""
                    }`}
                  >
                    <span className="font-bold" style={{ color: NAVY }}>
                      {q}
                    </span>
                    <span>{sp}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                IPTV Not Working on Firestick, Smart TV or Other Devices
              </h2>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>
                  <strong>Firestick:</strong> Settings → Applications → Manage
                  Installed Applications → Force stop and clear cache, then
                  restart Firestick.
                </li>
                <li>
                  <strong>Android TV:</strong> Check network connection, update
                  your IPTV player, clear cache and restart.
                </li>
                <li>
                  <strong>Samsung or LG Smart TV:</strong> Check internet,
                  update TV firmware, verify app settings, restart TV and
                  refresh playlist.
                </li>
                <li>
                  <strong>iPhone or iPad:</strong> Check Wi-Fi/mobile data,
                  update player via App Store and verify credentials.
                </li>
                <li>
                  <strong>Windows or Mac:</strong> Restart player, check
                  software updates, verify network and streaming format support.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                IPTV Server Errors and Their Solutions
              </h2>
              <div className="rounded-xl border border-zinc-200 overflow-hidden text-[13.5px]">
                {[
                  ["Error 401 – Unauthorized", "Invalid authentication credentials"],
                  ["Error 403 – Forbidden", "Access restrictions or permissions"],
                  ["Error 404 – Not Found", "Unavailable resource or incorrect URL"],
                  ["Error 500 – Internal Server Error", "Provider-side server fault"],
                  ["Error 502 – Bad Gateway", "Upstream server communication issue"],
                  ["Error 503 – Service Unavailable", "Temporary maintenance or overload"],
                  ["Error 504 – Gateway Timeout", "Delayed upstream server response"],
                  ["Playback Error", "Stream, format or connectivity problem"],
                ].map(([err, meaning], idx) => (
                  <div
                    key={err}
                    className={`grid grid-cols-1 sm:grid-cols-2 gap-2 px-4 py-3 ${
                      idx < 7 ? "border-b border-zinc-100" : ""
                    }`}
                  >
                    <span className="font-bold" style={{ color: NAVY }}>
                      {err}
                    </span>
                    <span>{meaning}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQs */}
            <section className="space-y-4">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                Frequently Asked Questions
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
                Restore Your IPTV Streaming and Enjoy Uninterrupted
                Entertainment
              </h2>
              <p className="text-[14px] text-[#343341] max-w-2xl mx-auto mb-6">
                For service information and account-related assistance, visit
                Brit IPTV and get help with your streaming requirements. Never
                share your password, complete playlist URL or payment information
                in public forums.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  href="/subscription-plans/"
                  className="inline-flex h-11 items-center gap-2 rounded-xl px-6 text-sm font-bold text-white"
                  style={{ backgroundColor: RED }}
                >
                  <span>Explore Brit IPTV</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact/"
                  className="inline-flex h-11 items-center rounded-xl border border-zinc-200 bg-white px-6 text-sm font-bold"
                  style={{ color: NAVY }}
                >
                  Get IPTV Support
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
