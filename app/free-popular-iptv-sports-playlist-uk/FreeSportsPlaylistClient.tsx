"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const NAVY = "#0B1E5C";
const RED = "#D72C2C";
const HERO_IMG = "/Free-Popular-IPTV-Playlist-Sports-Brit-IPTV-Thumbnail-1200x675.jpg";

const faqs = [
  {
    q: "1. What is the best free popular IPTV playlist for sports?",
    a: "The best option depends on the sports and channels you want to watch. For UK viewers, BBC Sport, BBC iPlayer, ITVX and Channel 4 provide selected free sports coverage through their official platforms. Check their current schedules for available events.",
  },
  {
    q: "2. Can I watch Premier League matches using free IPTV sports?",
    a: "You can watch Premier League highlights through BBC Sport, including Match of the Day. However, live Premier League matches in the UK are broadcast by Sky Sports and TNT Sports for the 2026/27 season. An ordinary free playlist does not provide authorised access to these premium broadcasts.",
  },
  {
    q: "3. What is an IPTV sports M3U link?",
    a: "An IPTV sports M3U link is an address pointing to a playlist containing channel or media sources. A compatible IPTV player can read the playlist and organise its available streams. The sources must be authorised for distribution.",
  },
  {
    q: "4. Can I use a free IPTV sports playlist on Firestick?",
    a: "Yes, compatible IPTV applications on Fire TV devices can support M3U playlists. You need a suitable player and an authorised playlist. Check the application's supported formats and installation instructions.",
  },
  {
    q: "5. Which sports can I watch through free IPTV?",
    a: "Depending on broadcasting rights and available free-to-air coverage, viewers may find football, cricket, rugby, tennis, motorsport, boxing and other sports. However, not every competition or live event is available without payment.",
  },
  {
    q: "6. What is the difference between M3U and M3U8?",
    a: "M3U and M3U8 are playlist formats used to organise media sources. M3U8 uses UTF-8 text encoding and is commonly associated with HTTP Live Streaming (HLS). Both formats can be supported by compatible IPTV applications.",
  },
  {
    q: "7. Why does my free IPTV sports playlist keep buffering?",
    a: "Buffering can result from a slow internet connection, overloaded streaming servers, unstable sources or device limitations. Check your connection, restart the player and verify that the original authorised source is still available.",
  },
  {
    q: "8. Can I watch Sky Sports for free through an IPTV playlist?",
    a: "Sky Sports is a subscription-based broadcaster in the UK. A playlist does not make its premium channels free or provide permission to redistribute them. Use Sky's authorised services or other legitimate viewing options.",
  },
  {
    q: "9. Do I need a TV Licence to watch IPTV sports in the UK?",
    a: "You need a valid TV Licence to watch live television on any channel or service in the UK, including live sports streams. You also need one to watch BBC iPlayer, even for on-demand programmes.",
  },
  {
    q: "10. Can I watch free sports IPTV on a Smart TV?",
    a: "Yes, you can use compatible Smart TV applications to access authorised IPTV playlists. Check whether your television supports the required application and M3U format before setting it up.",
  },
];

export default function FreeSportsPlaylistClient() {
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
            Free Popular IPTV Playlist Sports: Watch IPTV UK Sports Online
          </h1>

          <div className="space-y-4 text-[#343341] text-[14.5px] sm:text-[15.5px] leading-relaxed mb-8">
            <p>
              Sports fans across the UK often look for a free popular IPTV
              playlist to access their favourite sports channels, live events
              and match highlights. From the English Premier League (EPL) and
              UEFA Champions League to cricket, Formula 1 and rugby, a free
              popular IPTV playlist sports option can bring different types of
              sports content together in one place. In this guide, we explain how
              IPTV sports playlists work, what to know about M3U links and how
              to explore reliable sports streaming options in the UK.
            </p>
            <p>
              This guide explains how free popular IPTV sports playlists work,
              what to look for in an IPTV sports M3U playlist, and how to find
              legitimate sports streaming options in the UK.
            </p>
          </div>

          {/* Featured Image — fits completely without cropping */}
          <div className="relative w-full aspect-[16/9] rounded-2xl border border-zinc-200 bg-zinc-50 overflow-hidden mb-10 p-4">
            <Image
              src={HERO_IMG}
              alt="Free Popular IPTV Playlist Sports: Watch IPTV UK Sports Online"
              fill
              priority
              className="object-contain p-3"
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>

          <div className="space-y-10 text-[#343341] text-[14.5px] sm:text-[15.5px] leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                What Is a Free Popular IPTV Playlist for Sports?
              </h2>
              <p>
                A free popular IPTV playlist is a collection of television
                channel links that users can access through an IPTV-compatible
                application. These playlists commonly use the M3U or M3U8 format
                to organise available channels and streaming sources.
              </p>
              <p>
                A free IPTV sports playlist focuses on sports-related content
                rather than general entertainment. Depending on the provider and
                broadcasting permissions, it may include:
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Live sports channels and selected sporting events.</li>
                <li>Football coverage, match highlights and analysis.</li>
                <li>Cricket tournaments and international matches.</li>
                <li>Rugby competitions and live coverage.</li>
                <li>Tennis tournaments and championship highlights.</li>
                <li>Motorsport, Formula 1 and racing programmes.</li>
                <li>Boxing, UFC-related programming and combat sports.</li>
                <li>Sports news, interviews and expert discussions.</li>
              </ul>
              <p>
                Some playlists offer a broad selection of channels, while others
                focus on particular sports or regions. UK viewers should check
                the channel availability and broadcasting rights before using any
                IPTV playlist.
              </p>
            </section>

            <section className="space-y-5">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                Which Sports Should a UK IPTV Sports Playlist Include?
              </h2>
              <p>
                British sports fans follow several competitions throughout the
                year. A useful IPTV sports selection should make it easier to
                find coverage of their favourite teams, tournaments and sporting
                events.
              </p>

              <div className="space-y-2">
                <h3 className="text-lg font-bold" style={{ color: NAVY }}>
                  1. English Premier League (EPL)
                </h3>
                <p>
                  The English Premier League (EPL) is one of the most popular
                  football competitions among UK viewers. Fans follow clubs such
                  as Manchester United, Manchester City, Liverpool, Arsenal,
                  Chelsea and Tottenham Hotspur. Football fans commonly look for
                  Premier League match coverage, pre-match discussions,
                  post-match analysis, highlights, league tables and sports news.
                </p>
                <p>
                  It is important to understand that free access to Premier
                  League highlights does not mean free access to every live
                  match. In the UK, Sky Sports and TNT Sports hold the live
                  broadcasting rights for the 2026/27 season, while BBC Sport
                  provides free-to-air highlights.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold" style={{ color: NAVY }}>
                  2. UEFA Champions League and European Football
                </h3>
                <p>
                  European football attracts millions of viewers across Britain.
                  The UEFA Champions League, Europa League and Conference League
                  provide regular matches featuring leading European clubs,
                  alongside European domestic football, international tournaments,
                  analysis and highlights. Always check the official UK
                  broadcaster for each competition because broadcasting rights
                  differ between tournaments.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold" style={{ color: NAVY }}>
                  3. Formula 1 and Motorsport
                </h3>
                <p>
                  Formula 1 has a strong following in the United Kingdom,
                  particularly among fans of British drivers and the Silverstone
                  Grand Prix. Sports viewers often look for Grand Prix coverage,
                  qualifying sessions, practice, race highlights, driver
                  interviews, MotoGP and other motorsport competitions. A free
                  sports playlist may not provide authorised live access to every
                  race.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold" style={{ color: NAVY }}>
                  4. Cricket
                </h3>
                <p>
                  Cricket remains an important sport for British audiences,
                  including The Ashes, England Test matches, ODIs, T20
                  Internationals, the ICC Cricket World Cup, ICC T20 World Cup,
                  The Hundred and County Championship. A free IPTV sports playlist
                  may include cricket highlights, analysis and selected
                  free-to-air coverage, depending on available rights.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold" style={{ color: NAVY }}>
                  5. Rugby Union and Rugby League
                </h3>
                <p>
                  Look for coverage and programmes related to the Six Nations
                  Championship, Rugby World Cup, Premiership Rugby, United Rugby
                  Championship, Rugby League Super League and international
                  fixtures. BBC and ITV also provide selected free-to-air rugby
                  coverage depending on the competition.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold" style={{ color: NAVY }}>
                  6. Tennis
                </h3>
                <p>
                  Popular tennis events include the Wimbledon Championships,
                  Australian Open, French Open, US Open, ATP Tour, WTA Tour,
                  Davis Cup and Billie Jean King Cup. BBC provides coverage of
                  Wimbledon for UK tennis fans.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold" style={{ color: NAVY }}>
                  7. Boxing, UFC and Other Combat Sports
                </h3>
                <p>
                  Combat sports fans search for professional boxing, British
                  boxing events, world championship fights, UFC events, MMA and
                  fight analysis. Major live events may require a separate paid
                  subscription or pay-per-view purchase.
                </p>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                Best Legal Free Sports Streaming Options in the UK
              </h2>
              <p>
                Several official UK broadcasters offer free coverage, selected
                live events, highlights and sports programmes:
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>
                  <strong>1. BBC Sport:</strong> Premier League highlights
                  (Match of the Day), sports news, analysis and selected live
                  events.
                </li>
                <li>
                  <strong>2. ITVX:</strong> Selected live sports coverage,
                  including certain football tournaments and international
                  fixtures.
                </li>
                <li>
                  <strong>3. Channel 4:</strong> Selected sporting events and
                  sports-related programming.
                </li>
                <li>
                  <strong>4. BBC iPlayer:</strong> Watch eligible BBC sports
                  broadcasts live and on catch-up.
                </li>
                <li>
                  <strong>5. Official Sports YouTube Channels:</strong>{" "}
                  Highlights, interviews, match analysis and selected free live
                  content.
                </li>
              </ul>
              <p>
                A UK TV Licence is required for watching live TV online and for
                using BBC iPlayer.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                What Is an IPTV Sports M3U Playlist?
              </h2>
              <p>
                An IPTV sports M3U playlist is a text-based playlist file that
                organises streaming channel addresses so compatible IPTV players
                can read and display them.
              </p>
              <div className="rounded-xl border border-zinc-200 overflow-hidden text-[13.5px]">
                {[
                  ["M3U", "A playlist format containing media or channel links"],
                  ["M3U8", "An extended playlist format commonly used with HLS streaming"],
                  ["IPTV player", "An application that reads compatible playlists"],
                  ["Channel list", "An organised collection of available channels"],
                  ["EPG", "Electronic Programme Guide showing schedules and programme information"],
                  ["HLS", "HTTP Live Streaming technology used for delivering video"],
                ].map(([f, d], idx) => (
                  <div
                    key={f}
                    className={`grid grid-cols-1 sm:grid-cols-3 gap-2 px-4 py-3 ${
                      idx < 5 ? "border-b border-zinc-100" : ""
                    }`}
                  >
                    <span className="font-bold" style={{ color: NAVY }}>
                      {f}
                    </span>
                    <span className="sm:col-span-2">{d}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                How to Use an IPTV Sports Playlist on Your Device
              </h2>
              <ol className="list-decimal pl-6 space-y-2">
                <li>
                  <strong>Choose a Compatible IPTV Player:</strong> Select an
                  IPTV application that supports M3U or M3U8 playlists.
                </li>
                <li>
                  <strong>Obtain an Authorised Playlist:</strong> Get the
                  playlist URL or file directly from a legitimate content
                  provider.
                </li>
                <li>
                  <strong>Add the Playlist:</strong> Open your IPTV player and
                  add your authorised M3U file or URL in playlist settings.
                </li>
                <li>
                  <strong>Organise Your Sports Channels:</strong> Separate
                  football, cricket, rugby, tennis and other sports into
                  categories.
                </li>
                <li>
                  <strong>Check Playback Quality:</strong> Test streams and
                  ensure a stable internet connection to reduce buffering.
                </li>
              </ol>
              <p>
                <strong>Important:</strong> An IPTV player is only a playback
                application. It does not grant broadcasting rights or make
                unauthorised channels legal.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                Free Popular IPTV Playlist Sports vs Paid Sports IPTV
              </h2>
              <div className="rounded-xl border border-zinc-200 overflow-hidden text-[13.5px]">
                <div className="grid grid-cols-3 bg-zinc-50 px-4 py-3 font-bold border-b border-zinc-200" style={{ color: NAVY }}>
                  <span>Comparison</span>
                  <span>Free sports IPTV</span>
                  <span>Paid sports IPTV</span>
                </div>
                {[
                  ["Subscription cost", "May be free", "Requires payment"],
                  ["Channel selection", "Often limited", "Depends on the package"],
                  ["Live sports", "Selected authorised events", "Depends on licensed coverage"],
                  ["EPL coverage", "Free highlights and selected coverage", "Requires the relevant live rights"],
                  ["Streaming reliability", "Varies by source", "Depends on provider quality"],
                  ["Customer support", "May be limited", "Depends on provider"],
                  ["Channel availability", "Can change", "Depends on subscription terms"],
                ].map(([c, f, p], idx) => (
                  <div
                    key={c}
                    className={`grid grid-cols-3 gap-2 px-4 py-3 ${
                      idx < 6 ? "border-b border-zinc-100" : ""
                    }`}
                  >
                    <span className="font-semibold" style={{ color: NAVY }}>
                      {c}
                    </span>
                    <span>{f}</span>
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                How to Choose a Reliable UK Sports IPTV Service &amp; Why Free
                Playlists Stop Working
              </h2>
              <p>
                Before choosing an IPTV service, verify broadcasting permission,
                channel availability, streaming stability, device compatibility,
                customer support, transparent pricing and privacy/security. Free
                playlists often stop working due to expired links, removed
                channels, server problems, broadcasting restrictions, incorrect
                playlist format or slow internet connections.
              </p>
              <p>
                Using IPTV technology is legal in the UK, provided the provider
                has permission to distribute the channels and programmes it
                contains. Always check the source and use official broadcasters
                for protected sporting events.
              </p>
            </section>

            {/* FAQs */}
            <section className="space-y-4">
              <h2 className="text-2xl font-extrabold" style={{ color: NAVY }}>
                Frequently Asked Questions About Free Popular IPTV Playlist Sports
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
                Enjoy Sports Streaming with the Right IPTV Choice
              </h2>
              <p className="text-[14px] text-[#343341] max-w-2xl mx-auto mb-6">
                Explore our IPTV information and subscription options to learn
                more about available channels, supported devices and viewing
                features. Always check the package details and applicable
                broadcasting permissions before subscribing.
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
