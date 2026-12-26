"use client";

import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BookOpen, ArrowRight, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { blogPosts } from "@/components/BlogData";

const NAVY = "#0B1E5C";
const RED = "#D72C2C";

export default function BlogClient() {
  return (
    <div className="min-h-screen bg-white text-zinc-950 font-sans antialiased flex flex-col">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-32 pb-12 sm:pt-44 sm:pb-16 lg:pt-48 lg:pb-20 bg-gradient-to-b from-zinc-50/60 to-white">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 text-center">
            {/* Badge (no sparkle icon) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white px-4 py-1.5 text-xs font-bold shadow-sm mb-6"
              style={{ color: NAVY }}
            >
              <BookOpen className="h-3.5 w-3.5 text-[#D72C2C]" />
              <span>IPTV UK Insights &amp; Guides</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] mb-5"
              style={{ color: NAVY }}
            >
              Our <span style={{ color: RED }}>Blog</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[#343341] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
            >
              Expert tips, streaming tutorials, setup advice, and guides about
              IPTV services across the UK.
            </motion.p>
          </div>
        </section>

        {/* Blog Cards Grid — 3 cards per row on desktop */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-20 sm:pb-28">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white overflow-hidden shadow-[0_4px_24px_rgba(11,30,92,0.05)] hover:shadow-[0_12px_36px_rgba(11,30,92,0.1)] transition-shadow"
              >
                {/* Image container — 16:9 object-contain so images never get cut */}
                <a
                  href={post.href}
                  className="relative w-full aspect-video bg-zinc-50 border-b border-zinc-100 overflow-hidden flex items-center justify-center"
                >
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </a>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3 mb-2.5">
                    <span
                      className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider"
                      style={{ backgroundColor: `${RED}12`, color: RED }}
                    >
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-zinc-500">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2
                    className="text-[17px] sm:text-[18px] font-extrabold leading-snug mb-2.5 group-hover:text-[#D72C2C] transition-colors"
                    style={{ color: NAVY }}
                  >
                    <a href={post.href}>{post.title}</a>
                  </h2>

                  <p className="text-[#343341] text-[13px] leading-relaxed mb-5 flex-1">
                    {post.excerpt}
                  </p>

                  <a
                    href={post.href}
                    className="inline-flex items-center gap-2 text-[13.5px] font-bold transition-colors"
                    style={{ color: RED }}
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
