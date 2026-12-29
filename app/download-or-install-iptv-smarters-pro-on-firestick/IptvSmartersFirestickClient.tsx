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
  "/IPTV Installation Guide – Easy IPTV Setup for All Compatible Devices.PNG";

const faqs = [
  {
    q: "How to download IPTV on Firestick in the UK?",
    a: "Search for a compatible IPTV player in the Amazon Appstore. If unavailable, use Downloader to install the official APK on a compatible Fire OS device.",
  },
  {
    q: "How to download IPTV Smarters on Firestick?",
    a: "Install Downloader, enable its installation permission, download the genuine IPTV Smarters APK, and complete the installation.",
  },
  {
    q: "How to get IPTV Smarters Pro on Firestick?",
    a: "Download IPTV Smarters Pro through the Amazon Appstore where available or install the compatible APK using Downloader on Fire OS.",
  },
  {
    q: "How to install IPTV on Firestick UK devices?",
    a: "Install a compatible IPTV player, enter your authorised IPTV subscription credentials and load the available streaming content.",
  },
  {
    q: "How to download IPTV to Firestick without Downloader?",
    a: "Search for a compatible IPTV application directly through the Amazon Appstore. Availability varies according to your device and region.",
  },
  {
    q: "How to get IPTV on Firestick for the first time?",
    a: "Install an IPTV player, obtain a valid subscription from a licensed provider and configure your account using Xtream Codes or an M3U playlist.",
  },
  {
    q: "How to download IPTV Smarters Pro safely?",
    a: "Download IPTV Smarters Pro from its verified developer or an official application store. Avoid third-party modified APK files and unverified download codes.",
  },
  {
    q: "How to install IPTV Smarters Pro on Fire Stick 4K?",
    a: "On Fire OS models, install Downloader, enable its installation permission and download the compatible IPTV Smarters Pro APK. Vega OS models do not support Android APK installation.",
  },
  {
    q: "Is IPTV Smarters Pro free on Firestick?",
    a: "IPTV Smarters Pro generally offers basic media playback features without a separate subscription fee. Premium features may require payment, depending on the application version.",
  },
  {
    q: "Can I watch IPTV Smarters Pro in 4K on Firestick?",
    a: "Yes, provided your Firestick, television, internet connection, IPTV player and authorised streaming source support 4K playback.",
  },
  {
    q: "Why is IPTV Smarters Pro not installing on Firestick?",
    a: "Insufficient storage, incompatible APK files, disabled installation permissions or an unsupported operating system can prevent installation.",
  },
  {
    q: "Do I need an IPTV subscription for IPTV Smarters Pro?",
    a: "Yes, you need an authorised content source or compatible IPTV subscription because IPTV Smarters Pro does not supply television channels itself.",
  },
];

export default function IptvSmartersFirestickClient() {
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
            How to Download and Install IPTV Smarters Pro on Firestick in the UK
          </h1>

          <div className="space-y-4 text-[#343341] text-[14.5px] sm:text-[15.5px] leading-relaxed mb-8">
            <p>
              IPTV Smarters Pro turns your Amazon Firestick into a convenient
              streaming platform for live TV channels, movies, series and
              on-demand entertainment. Its organised interface, playlist
              management and multiple login options make it a practical IPTV
              player for UK viewers.
            </p>
            <p>
              You can download IPTV Smarters Pro on compatible Firestick devices
              using the Amazon Appstore, where available, or the Downloader
              application. This step-by-step guide explains how to install IPTV
              Smarters Pro on Firestick, configure your IPTV subscription,
              optimise playback settings, and resolve common installation and
              streaming problems.
            </p>
          </div>

          <div className="relative w-full aspect-video rounded-2xl border border-zinc-200 bg-zinc-50 overflow-hidden mb-10">
            <Image
              src={HERO_IMG}
              alt="How to Download & Install IPTV Smarters Pro on Firestick UK"
              fill
              priority
              className="object-contain p-4"
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>

          <div className="space-y-10 text-[#343341] text-[14.5px] sm:text-[15.5px] leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                What Is IPTV Smarters Pro for Firestick?
              </h2>
              <p>
                IPTV Smarters Pro is a media player that allows users to stream
                content from compatible IPTV services over an internet
                connection. It supports Xtream Codes API credentials and M3U
                playlists, allowing users to manage their streaming content
                through a single interface.
              </p>
              <p>
                IPTV Smarters Pro does not provide television channels or
                subscriptions itself. You need a separate subscription from an
                appropriately licensed IPTV provider to access its content.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                Key Features &amp; Requirements
              </h2>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>
                  <strong>Live TV Streaming, VOD &amp; EPG:</strong> Access live
                  channels, movies, series and TV schedules.
                </li>
                <li>
                  <strong>Multiple Playlists, Catch-Up &amp; Favourites:</strong>{" "}
                  Manage subscriptions, catch up on programmes and save
                  favourites.
                </li>
                <li>
                  <strong>Parental Controls &amp; 4K Support:</strong> Restrict
                  selected content and play HD, Full HD and 4K on compatible
                  devices.
                </li>
              </ul>
              <div className="rounded-xl border border-zinc-200 overflow-hidden text-[13.5px]">
                {[
                  ["Streaming device", "Compatible Amazon Fire TV Stick (Fire OS)"],
                  ["Internet connection", "Stable Wi-Fi or Ethernet"],
                  ["IPTV player", "IPTV Smarters Pro"],
                  ["Installation application", "Downloader by AFTVnews, if required"],
                  ["IPTV subscription", "Valid IPTV account"],
                  ["Login credentials", "Xtream Codes API or M3U playlist"],
                  ["Storage space", "Sufficient internal storage"],
                ].map(([req, det], idx) => (
                  <div
                    key={req}
                    className={`grid grid-cols-1 sm:grid-cols-2 gap-2 px-4 py-3 ${
                      idx < 6 ? "border-b border-zinc-100" : ""
                    }`}
                  >
                    <span className="font-bold" style={{ color: NAVY }}>
                      {req}
                    </span>
                    <span>{det}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                Which Amazon Firestick Devices Support IPTV Smarters Pro?
              </h2>
              <div className="rounded-xl border border-zinc-200 overflow-hidden text-[13.5px]">
                {[
                  ["Fire TV Stick Lite", "Supported on Fire OS"],
                  ["Fire TV Stick HD (Fire OS version)", "Supported"],
                  ["Fire TV Stick 3rd Generation", "Supported"],
                  ["Fire TV Stick 4K (Fire OS version)", "Supported"],
                  ["Fire TV Stick 4K Max (Fire OS version)", "Supported"],
                  ["Fire TV Cube (Fire OS version)", "Supported"],
                  ["Fire TV Stick 4K Select (Vega OS)", "Not supported"],
                  ["Fire TV Stick HD (2026 Vega OS version)", "Not supported"],
                ].map(([dev, sup], idx) => (
                  <div
                    key={dev}
                    className={`grid grid-cols-1 sm:grid-cols-2 gap-2 px-4 py-3 ${
                      idx < 7 ? "border-b border-zinc-100" : ""
                    }`}
                  >
                    <span className="font-bold" style={{ color: NAVY }}>
                      {dev}
                    </span>
                    <span>{sup}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                How to Download &amp; Install IPTV Smarters Pro on Firestick
              </h2>
              <div className="space-y-2">
                <h3 className="text-lg font-bold" style={{ color: NAVY }}>
                  Method 1: Amazon Appstore
                </h3>
                <p>
                  Turn on your Firestick, go to Find → Search, enter IPTV
                  Smarters Pro, select the genuine app, and click Get or
                  Download.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold" style={{ color: NAVY }}>
                  Method 2: Using Downloader (Fire OS)
                </h3>
                <ol className="list-decimal pl-6 space-y-2">
                  <li>
                    <strong>Download Downloader:</strong> Search for Downloader
                    by AFTVnews in Find → Search and install it.
                  </li>
                  <li>
                    <strong>Enable Developer Options:</strong> Go to Settings →
                    My Fire TV → About, highlight your Fire TV Stick name, and
                    press the centre button seven times.
                  </li>
                  <li>
                    <strong>Allow Install Unknown Apps:</strong> Open Settings →
                    My Fire TV → Developer Options → Install Unknown Apps and
                    turn ON Downloader.
                  </li>
                  <li>
                    <strong>Download Official APK:</strong> Open Downloader,
                    enter the official developer website address, and download
                    the compatible Fire TV APK.
                  </li>
                  <li>
                    <strong>Install &amp; Clean Up:</strong> Select Install,
                    open the app, delete the APK file to free space, and turn
                    off unknown app permissions.
                  </li>
                </ol>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                Set Up IPTV Smarters Pro (Xtream Codes or M3U Playlist)
              </h2>
              <p>
                <strong>Xtream Codes API:</strong> Launch IPTV Smarters Pro →
                Accept terms → Select Login with Xtream Codes API → Enter your
                profile name, IPTV username, password and provider server URL →
                Select Add User.
              </p>
              <p>
                <strong>M3U Playlist URL:</strong> Select Load Your Playlist or
                File/URL → Enter a playlist name → Choose M3U URL → Paste your
                authorised playlist URL → Select Add User.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                Best Settings, Internet Speeds &amp; Common Fixes
              </h2>
              <div className="rounded-xl border border-zinc-200 overflow-hidden text-[13.5px]">
                {[
                  ["SD", "3–5 Mbps"],
                  ["HD (720p)", "5–10 Mbps"],
                  ["Full HD (1080p)", "10–20 Mbps"],
                  ["4K Ultra HD", "25–35 Mbps"],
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
              <p>
                If you encounter issues, verify your credentials, clear the app
                cache, refresh the playlist and EPG, check available Firestick
                storage, and use Ethernet or stable 5 GHz Wi-Fi.
              </p>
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
                Start Streaming IPTV on Your Firestick
              </h2>
              <p className="text-[14px] text-[#343341] max-w-2xl mx-auto mb-6">
                Installing IPTV Smarters Pro on Firestick is straightforward
                when you follow the correct installation method. Visit Brit IPTV
                for IPTV service information and Firestick setup assistance.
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
                  Get Started Today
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
