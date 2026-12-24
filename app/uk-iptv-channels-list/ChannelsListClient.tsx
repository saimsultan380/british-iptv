"use client";

import Image from "next/image";
import {
  Tv,
  Trophy,
  Film,
  Globe,
  MonitorSmartphone,
  CalendarClock,
  RefreshCw,
  Wrench,
  Search,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import SkewedTextReveal from "@/components/SkewedTextReveal";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

const NAVY = "#0B1E5C";
const RED = "#D72C2C";
const PHONE_NUMBER = "447482794475";

const HERO_IMG =
  "/IPTV UK - Premium IPTV Subscription UK for Live TV, Sports, Movies & Series.PNG";
const FEATURES_IMG = "/Best IPTV UK Features for Modern Viewers.PNG";
const EPG_IMG = "/Understanding IPTV Features & Benefits.PNG";

const heroHighlights = [
  "Explore British and international TV categories.",
  "Browse available sports, movies and entertainment.",
  "Find channels through organised playlists.",
  "Check EPG information where supported.",
  "Contact our team to confirm specific channel availability.",
];

const findSteps = [
  {
    num: "01",
    title: "Open Your IPTV Application",
    desc: "Launch the IPTV player installed on your Firestick, Smart TV, Android device or other compatible platform.",
  },
  {
    num: "02",
    title: "Access Live TV",
    desc: "Select the Live TV section to open your available television channels.",
  },
  {
    num: "03",
    title: "Browse Channel Categories",
    desc: "Explore British TV, sports, movies, news, entertainment and international programming.",
  },
  {
    num: "04",
    title: "Search for a Channel",
    desc: "Enter the channel name in the search bar, if your IPTV player supports this feature.",
  },
  {
    num: "05",
    title: "Save Your Favourite Channels",
    desc: "Add frequently watched channels to your favourites for quicker access next time.",
  },
];

const channelCategories = [
  { category: "UK Live TV", content: "British entertainment, drama and general television" },
  { category: "Sports", content: "Football, cricket, rugby, F1, boxing and more" },
  { category: "Movies", content: "Action, comedy, drama, horror and classic films" },
  { category: "News", content: "British and international news coverage" },
  { category: "Entertainment", content: "Reality shows, lifestyle and popular programmes" },
  { category: "Kids & Family", content: "Children's entertainment and educational content" },
  { category: "Documentaries", content: "Nature, history, science and factual programmes" },
  { category: "Music", content: "Pop, rock, classical and international music" },
  { category: "International", content: "Arabic, Asian, European and African programming" },
  { category: "Regional TV", content: "Selected regional and local programming" },
  { category: "Radio", content: "Available radio and audio channels" },
  { category: "VOD", content: "Films and television series available on demand" },
];

const ukBroadcasters = [
  {
    title: "BBC Channels",
    desc: "Explore available BBC programming, including news, documentaries, drama, comedy and family entertainment. Popular BBC television services include BBC One, BBC Two, BBC Three, BBC Four, BBC News, CBBC and CBeebies.",
  },
  {
    title: "ITV Channels",
    desc: "Discover available ITV programming, from British dramas and reality television to entertainment, news and selected sports coverage.",
  },
  {
    title: "Channel 4",
    desc: "Browse Channel 4 programming across comedy, documentaries, lifestyle, drama and entertainment. Related services include E4, More4 and Film4.",
  },
  {
    title: "Channel 5",
    desc: "Explore available Channel 5 programming, including documentaries, factual entertainment, drama and general television.",
  },
  {
    title: "Regional British Television",
    desc: "Some viewers prefer programming from their own region or nation. Depending on the available lineup, you may find selected Scottish, Welsh, Northern Irish and regional English television services.",
  },
];

const sportsChannels = [
  {
    title: "Football",
    desc: "Explore available football programming covering domestic leagues, international competitions, match analysis, highlights and football-related shows.",
  },
  {
    title: "Premier League",
    desc: "Follow English Premier League-related programming through available sports channels. UK television coverage includes broadcasters such as Sky Sports and TNT Sports, subject to their current broadcasting rights.",
  },
  {
    title: "Sky Sports",
    desc: "Explore available Sky Sports programming covering football, cricket, Formula 1, golf, rugby and other sporting events.",
  },
  {
    title: "TNT Sports",
    desc: "Browse available TNT Sports programming, including football and other major sporting competitions where included in the current lineup.",
  },
  {
    title: "Formula 1",
    desc: "Keep up with motorsport programming, including race coverage, qualifying sessions, practice and related analysis where available.",
  },
  {
    title: "Cricket and Rugby",
    desc: "Find cricket and rugby-related channels featuring available matches, tournaments, highlights and sports analysis.",
  },
  {
    title: "Boxing, MMA, Golf and Tennis",
    desc: "Explore additional sports categories covering combat sports, major golf tournaments, tennis competitions and other popular events.",
  },
];

const internationalCategories = [
  { category: "English", programming: "Entertainment, news, lifestyle and general television" },
  { category: "Arabic", programming: "Arabic news, films, drama and entertainment" },
  { category: "South Asian", programming: "Indian, Pakistani and Bangladeshi programming" },
  { category: "European", programming: "Selected European television and language groups" },
  { category: "African", programming: "African news, entertainment and cultural programmes" },
  { category: "Latin American", programming: "Spanish-language and Latin American entertainment" },
];

const deviceList = [
  { device: "Amazon Firestick", examples: "Fire TV Stick, Fire TV Stick 4K, Fire TV Cube" },
  { device: "Android Devices", examples: "Samsung Galaxy, Xiaomi, OnePlus and Oppo" },
  { device: "Android TV Boxes", examples: "NVIDIA Shield, Xiaomi Mi Box and compatible Android boxes" },
  { device: "Smart TVs", examples: "Samsung, LG, Sony, Hisense and TCL" },
  { device: "Apple Devices", examples: "iPhone, iPad and Apple TV through compatible apps" },
  { device: "Windows", examples: "Windows 10 and Windows 11 computers" },
  { device: "macOS", examples: "MacBook and iMac" },
  { device: "MAG / STB", examples: "Supported MAG and compatible set-top boxes" },
  { device: "Formuler", examples: "Compatible Formuler devices" },
];

const missingChannelFixes = [
  { problem: "Channel is missing", action: "Refresh your playlist and check the category." },
  { problem: "Channel is not playing", action: "Restart the IPTV player and try again." },
  { problem: "EPG is unavailable", action: "Refresh the programme guide." },
  { problem: "Channel keeps buffering", action: "Check your internet connection." },
  { problem: "Playlist is empty", action: "Verify your login details and playlist settings." },
  { problem: "Wrong channel information", action: "Refresh the EPG data." },
  { problem: "Several channels are unavailable", action: "Restart your device and reload the playlist." },
];

const whyChooseItems = [
  {
    icon: Tv,
    title: "Organised Channel Categories",
    desc: "Browse available UK television, sports, movies, news and international programming without navigating an unstructured playlist.",
  },
  {
    icon: MonitorSmartphone,
    title: "Multiple Device Compatibility",
    desc: "Access your subscription through compatible IPTV players on supported streaming devices, Smart TVs, computers and mobile devices.",
  },
  {
    icon: Trophy,
    title: "Sports and Entertainment Options",
    desc: "Explore different content categories, from football and motorsport to movies, documentaries and general entertainment.",
  },
  {
    icon: CalendarClock,
    title: "EPG Support",
    desc: "Use available electronic programme information to check schedules and navigate supported channels.",
  },
  {
    icon: MessageCircle,
    title: "Customer Assistance",
    desc: "Need help finding a channel or setting up your IPTV player? Contact our support team for assistance with your subscription and compatible applications.",
  },
  {
    icon: Sparkles,
    title: "Flexible Subscription Options",
    desc: "Explore the available Brit IPTV plans and choose an option that matches your viewing requirements.",
  },
];

export default function ChannelsListClient() {
  const whatsappHref = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(
    "Hi, I want to check channel availability on Brit IPTV",
  )}`;

  return (
    <div className="min-h-screen bg-white text-zinc-950 font-sans antialiased flex flex-col">
      <Header />

      {/* Hero Section */}
      <main className="pt-28 pb-10 sm:pt-36 sm:pb-14 lg:pt-44 lg:pb-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col">
              <span
                className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 mb-5 text-[11px] font-bold tracking-wider uppercase shadow-sm"
                style={{ color: RED }}
              >
                Explore UK IPTV Channels
              </span>

              <SkewedTextReveal
                className="text-[28px] sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] mb-5"
                style={{ color: NAVY }}
              >
                UK IPTV Channels List: Explore{" "}
                <span style={{ color: RED }}>British TV, Sports</span>, Movies
                &amp; Entertainment
              </SkewedTextReveal>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="space-y-3 text-[#343341] text-[13px] sm:text-[14.5px] leading-relaxed mb-5"
              >
                <p>
                  Find the entertainment you enjoy with the Brit IPTV channels
                  lineup. Explore British television, live sports, movies, news,
                  documentaries, children&apos;s programming and international
                  entertainment through organised channel categories.
                </p>
                <p>
                  Whether you want to follow your favourite football
                  competitions, watch popular UK television programmes or
                  discover entertainment from other countries, our IPTV UK
                  channel list helps you explore the available content before
                  choosing a subscription.
                </p>
                <p>
                  Browse the channel categories, check the available programming
                  and find out how to access your preferred content through a
                  compatible IPTV player.
                </p>
              </motion.div>

              <ul className="space-y-2 mb-7">
                {heroHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-[12.5px] sm:text-[13.5px] font-medium text-zinc-700"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0"
                      style={{ color: RED }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3">
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="/subscription-plans/"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-[13px] sm:text-sm font-bold text-white shadow-lg shadow-red-500/20"
                  style={{ backgroundColor: RED }}
                >
                  <span>Explore IPTV Plans</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="/contact/"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-6 text-[13px] sm:text-sm font-bold hover:bg-zinc-50"
                  style={{ color: NAVY }}
                >
                  <span>Contact Our Team</span>
                </motion.a>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="lg:col-span-6 flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[360px] sm:max-w-[500px] lg:max-w-[560px] aspect-square">
                <Image
                  src={HERO_IMG}
                  alt="UK IPTV Channels List: British TV, Sports, Series & Movies"
                  fill
                  priority
                  className="object-contain"
                  sizes="(max-width: 1024px) 90vw, 560px"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* How to Find Your Favourite Channels */}
      <ScrollReveal>
        <section className="mx-auto max-w-7xl w-full px-5 sm:px-8 py-12 sm:py-16">
          <div className="max-w-3xl mb-8">
            <h2
              className="text-[26px] sm:text-[34px] font-extrabold tracking-tight leading-tight mb-3"
              style={{ color: NAVY }}
            >
              How to Find Your{" "}
              <span style={{ color: RED }}>Favourite Channels</span> on IPTV
            </h2>
            <p className="text-[#343341] text-[13px] sm:text-[14.5px] leading-relaxed">
              Finding a particular programme or channel does not need to be
              complicated. With a compatible IPTV player, you can browse
              categories or use the search function to locate available content.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {findSteps.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
              >
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-extrabold text-white mb-3"
                  style={{ backgroundColor: RED }}
                >
                  {step.num}
                </span>
                <h3
                  className="text-[14px] font-bold mb-1.5"
                  style={{ color: NAVY }}
                >
                  {step.title}
                </h3>
                <p className="text-[12.5px] text-[#343341] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-[12.5px] sm:text-[13.5px] text-[#343341] font-medium">
            A well-organised playlist makes it easier to navigate your IPTV UK
            channels without scrolling through the entire lineup.
          </p>
        </section>
      </ScrollReveal>

      {/* Channel Categories Table */}
      <ScrollReveal>
        <section className="mx-auto max-w-7xl w-full px-5 sm:px-8 py-12 sm:py-16">
          <div className="max-w-3xl mb-8">
            <h2
              className="text-[26px] sm:text-[34px] font-extrabold tracking-tight leading-tight mb-3"
              style={{ color: NAVY }}
            >
              Explore British IPTV Channels{" "}
              <span style={{ color: RED }}>by Category</span>
            </h2>
            <p className="text-[#343341] text-[13px] sm:text-[14.5px] leading-relaxed">
              Brit IPTV organises available programming into categories to make
              browsing easier across live TV, sports, films, news, and VOD.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {channelCategories.map((item) => (
              <div
                key={item.category}
                className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
              >
                <h3
                  className="text-[15px] font-extrabold mb-1"
                  style={{ color: NAVY }}
                >
                  {item.category}
                </h3>
                <p className="text-[13px] text-[#343341] leading-relaxed">
                  {item.content}
                </p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Popular UK TV Channels */}
      <ScrollReveal>
        <section className="mx-auto max-w-7xl w-full px-5 sm:px-8 py-12 sm:py-16">
          <div className="rounded-[28px] bg-zinc-50/80 px-5 py-10 sm:px-10 sm:py-14">
            <div className="max-w-3xl mb-8">
              <h2
                className="text-[26px] sm:text-[34px] font-extrabold tracking-tight leading-tight mb-3"
                style={{ color: NAVY }}
              >
                Popular UK TV Channels{" "}
                <span style={{ color: RED }}>Available Through IPTV</span>
              </h2>
              <p className="text-[#343341] text-[13px] sm:text-[14.5px] leading-relaxed">
                Explore the following broadcaster categories to understand what
                you may find in a British TV lineup.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ukBroadcasters.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 shadow-sm"
                >
                  <h3
                    className="text-[16px] font-bold mb-2"
                    style={{ color: NAVY }}
                  >
                    {item.title}
                  </h3>
                  <div
                    className="h-0.5 w-8 rounded-full mb-3"
                    style={{ backgroundColor: RED }}
                  />
                  <p className="text-[12.5px] sm:text-[13px] text-[#343341] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Sports Channels */}
      <ScrollReveal>
        <section className="mx-auto max-w-7xl w-full px-5 sm:px-8 py-12 sm:py-16">
          <div className="max-w-3xl mb-8">
            <h2
              className="text-[26px] sm:text-[34px] font-extrabold tracking-tight leading-tight mb-3"
              style={{ color: NAVY }}
            >
              UK IPTV Sports Channels:{" "}
              <span style={{ color: RED }}>Football, Cricket, F1 &amp; More</span>
            </h2>
            <p className="text-[#343341] text-[13px] sm:text-[14.5px] leading-relaxed">
              With premium channels IPTV, viewers can look for different sports
              categories from one organised lineup.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {sportsChannels.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
              >
                <h3
                  className="text-[15px] font-bold mb-2"
                  style={{ color: NAVY }}
                >
                  {item.title}
                </h3>
                <div
                  className="h-0.5 w-8 rounded-full mb-3"
                  style={{ backgroundColor: RED }}
                />
                <p className="text-[12.5px] text-[#343341] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Movies, Entertainment & VOD */}
      <ScrollReveal>
        <section className="mx-auto max-w-7xl w-full px-5 sm:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[440px] aspect-[1024/819]">
                <Image
                  src={FEATURES_IMG}
                  alt="Movies, Entertainment & On-Demand IPTV Channels"
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 90vw, 440px"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <h2
                className="text-[26px] sm:text-[34px] font-extrabold tracking-tight leading-tight"
                style={{ color: NAVY }}
              >
                Movies, Entertainment &amp;{" "}
                <span style={{ color: RED }}>On-Demand IPTV Channels</span>
              </h2>
              <p className="text-[#343341] text-[13px] sm:text-[14.5px] leading-relaxed">
                Not every viewer wants to watch live television. Brit
                IPTV&apos;s available entertainment categories let you browse
                films, British entertainment, documentaries, and Video on Demand
                whenever you have time.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-zinc-200 bg-white p-5">
                  <h3 className="text-[15px] font-bold mb-2" style={{ color: NAVY }}>
                    Movies and Films
                  </h3>
                  <ul className="space-y-1 text-[12.5px] text-[#343341]">
                    <li>• Action and adventure</li>
                    <li>• Comedy and romance</li>
                    <li>• Drama and thriller</li>
                    <li>• Horror and suspense</li>
                    <li>• Science fiction and fantasy</li>
                    <li>• Classic and family movies</li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl border border-zinc-200 bg-white p-5">
                    <h3 className="text-[15px] font-bold mb-1.5" style={{ color: NAVY }}>
                      British Entertainment &amp; Documentaries
                    </h3>
                    <p className="text-[12.5px] text-[#343341] leading-relaxed">
                      Reality shows, lifestyle programmes, comedy, TV series,
                      history, wildlife, nature, science, travel and culture.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-zinc-200 bg-white p-5">
                    <h3 className="text-[15px] font-bold mb-1.5" style={{ color: NAVY }}>
                      Video on Demand (VOD)
                    </h3>
                    <p className="text-[12.5px] text-[#343341] leading-relaxed">
                      Browse organised films and series without following a live
                      schedule. VOD availability, titles and categories may
                      change over time.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* International & Devices */}
      <ScrollReveal>
        <section className="mx-auto max-w-7xl w-full px-5 sm:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <h2
                className="text-[24px] sm:text-[30px] font-extrabold tracking-tight leading-tight mb-3"
                style={{ color: NAVY }}
              >
                International IPTV English Channels &amp;{" "}
                <span style={{ color: RED }}>Global Programming</span>
              </h2>
              <p className="text-[#343341] text-[13px] sm:text-[14px] leading-relaxed mb-5">
                Alongside UK television, international categories make it easier
                to discover programming from other countries.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {internationalCategories.map((item) => (
                  <div
                    key={item.category}
                    className="rounded-xl border border-zinc-200 bg-white p-4"
                  >
                    <h3 className="text-[14px] font-bold mb-1" style={{ color: NAVY }}>
                      {item.category}
                    </h3>
                    <p className="text-[12px] text-[#343341]">{item.programming}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2
                className="text-[24px] sm:text-[30px] font-extrabold tracking-tight leading-tight mb-3"
                style={{ color: NAVY }}
              >
                Watch UK Channels on Your{" "}
                <span style={{ color: RED }}>Preferred Device</span>
              </h2>
              <p className="text-[#343341] text-[13px] sm:text-[14px] leading-relaxed mb-5">
                Compatible IPTV applications allow you to access your playlist
                on different supported devices.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {deviceList.map((item) => (
                  <div
                    key={item.device}
                    className="rounded-xl border border-zinc-200 bg-white p-4"
                  >
                    <h3 className="text-[14px] font-bold mb-1" style={{ color: NAVY }}>
                      {item.device}
                    </h3>
                    <p className="text-[12px] text-[#343341]">{item.examples}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* EPG & Updates */}
      <ScrollReveal>
        <section className="mx-auto max-w-7xl w-full px-5 sm:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2
                  className="text-[24px] sm:text-[32px] font-extrabold tracking-tight leading-tight mb-3"
                  style={{ color: NAVY }}
                >
                  IPTV Channel List and{" "}
                  <span style={{ color: RED }}>Electronic Programme Guide (EPG)</span>
                </h2>
                <p className="text-[#343341] text-[13px] sm:text-[14px] leading-relaxed mb-3">
                  With a compatible player and supported EPG data, you can check
                  currently playing programmes, view upcoming schedules, browse
                  by channel, find programme timings, and navigate more easily.
                  EPG availability depends on the supplied guide data and player
                  compatibility.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-5 sm:p-6">
                <h3
                  className="text-[18px] font-extrabold mb-2"
                  style={{ color: NAVY }}
                >
                  How Often Is the UK IPTV Channel List Updated?
                </h3>
                <p className="text-[13px] text-[#343341] leading-relaxed mb-3">
                  Broadcasters can change channel names, schedules, regional
                  feeds and distribution arrangements. Check the current lineup
                  when looking for regional British TV, dedicated sports
                  channels, international broadcasters, newly launched channels,
                  or specific HD/4K feeds.
                </p>
                <p className="text-[12.5px] font-semibold" style={{ color: NAVY }}>
                  If you cannot find something in the playlist, contact support
                  with its exact name to check current availability.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[420px] aspect-[1024/819]">
                <Image
                  src={EPG_IMG}
                  alt="IPTV Channel List and Electronic Programme Guide"
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 90vw, 420px"
                />
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Missing Channel Troubleshooting & Availability Check */}
      <ScrollReveal>
        <section className="mx-auto max-w-7xl w-full px-5 sm:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <h2
                className="text-[24px] sm:text-[32px] font-extrabold tracking-tight leading-tight mb-3"
                style={{ color: NAVY }}
              >
                What to Do If a Channel Is Missing{" "}
                <span style={{ color: RED }}>From Your IPTV Playlist</span>
              </h2>
              <p className="text-[#343341] text-[13px] sm:text-[14px] leading-relaxed mb-5">
                Quick troubleshooting order: Refresh Playlist → Refresh EPG →
                Restart App → Check Internet → Test Another Channel → Contact
                Support.
              </p>

              <div className="rounded-2xl border border-zinc-200 overflow-hidden">
                {missingChannelFixes.map((row, idx) => (
                  <div
                    key={row.problem}
                    className={`grid grid-cols-1 sm:grid-cols-2 gap-2 px-5 py-3.5 text-[13px] ${
                      idx < missingChannelFixes.length - 1
                        ? "border-b border-zinc-100"
                        : ""
                    }`}
                  >
                    <span className="font-bold" style={{ color: NAVY }}>
                      {row.problem}
                    </span>
                    <span className="text-[#343341]">{row.action}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-8">
              <Search className="h-8 w-8 mb-3" style={{ color: RED }} />
              <h3
                className="text-[20px] font-extrabold mb-3"
                style={{ color: NAVY }}
              >
                Can&apos;t Find Your Favourite UK IPTV Channel?
              </h3>
              <p className="text-[13px] sm:text-[14px] text-[#343341] leading-relaxed mb-4">
                Send Brit IPTV the channel name and, where relevant, its country
                or regional version. Our team can help you check the current
                availability before you choose a plan.
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl px-6 text-[13px] font-bold text-white shadow-md"
                style={{ backgroundColor: RED }}
              >
                <span>Check Channel Availability</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Why Choose Brit IPTV for UK IPTV Channels */}
      <ScrollReveal>
        <section className="mx-auto max-w-7xl w-full px-5 sm:px-8 py-12 sm:py-16">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2
              className="text-[26px] sm:text-[34px] font-extrabold tracking-tight leading-tight mb-3"
              style={{ color: NAVY }}
            >
              Why Choose Brit IPTV for{" "}
              <span style={{ color: RED }}>UK IPTV Channels?</span>
            </h2>
            <p className="text-[#343341] text-[13px] sm:text-[14.5px] leading-relaxed">
              Explore organised categories, broad device compatibility, EPG
              support, and responsive customer assistance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyChooseItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
                >
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl mb-3"
                    style={{ backgroundColor: `${RED}12`, color: RED }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3
                    className="text-[15px] font-bold mb-1.5"
                    style={{ color: NAVY }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[12.5px] sm:text-[13px] text-[#343341] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </ScrollReveal>

      {/* Final CTA */}
      <ScrollReveal>
        <section className="mx-auto max-w-7xl w-full px-6 py-12 sm:px-8 sm:py-20 bg-white">
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white px-6 py-10 sm:px-14 sm:py-16 text-center shadow-[0_8px_40px_rgba(0,0,0,0.04)]">
            <h2
              className="text-[24px] sm:text-4xl font-extrabold tracking-tight leading-tight mb-4 max-w-3xl mx-auto"
              style={{ color: NAVY }}
            >
              Explore the{" "}
              <span style={{ color: RED }}>UK IPTV Channels</span> Lineup with
              Brit IPTV
            </h2>
            <p className="text-[#343341] text-[13px] sm:text-[15px] leading-relaxed max-w-2xl mx-auto mb-7">
              Find the television and entertainment categories you enjoy through
              the Brit IPTV channel lineup. Have a particular channel in mind?
              Contact our team to confirm its availability and explore the
              available IPTV plans.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="/subscription-plans/"
                className="inline-flex h-12 items-center justify-center rounded-xl px-7 text-[13px] sm:text-sm font-bold text-white shadow-lg shadow-red-500/20"
                style={{ backgroundColor: RED }}
              >
                Explore IPTV Plans
              </a>
              <a
                href="/contact/"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-zinc-200 bg-white px-7 text-[13px] sm:text-sm font-bold hover:bg-zinc-50"
                style={{ color: NAVY }}
              >
                Contact Brit IPTV
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-7 text-[13px] sm:text-sm font-bold hover:bg-zinc-50"
                style={{ color: NAVY }}
              >
                <MessageCircle className="h-4 w-4 text-green-500" />
                Request a Free Trial
              </a>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <Footer />
    </div>
  );
}
