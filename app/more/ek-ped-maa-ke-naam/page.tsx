"use client";

import * as React from "react";
import Link from "next/link";
import NextImage from "next/image";
import { Trees, Calendar, ArrowUpRight } from "lucide-react";

const Image = NextImage as any;

/* ══════════════════════════════════════════════════════════════════════
   DESIGN TOKENS — Synchronized with Core Schemes Framework Style
   ══════════════════════════════════════════════════════════════════════ */
const T = {
  primary: "#18478F",       // Brand Primary Blue
  navActive: "#0B3A82",     // Deep Active Accent Blue
  primaryLt: "#EBF2FF",     // Subtle Cool Blue Background Tint
  key: "#0A2240",           // Premium Dark Key background for Top Hero
  saffron: "#F06200",       // Vibrant Accent Saffron
  white: "#FFFFFF",
  border: "#E4E7EC",
  radiusCard: 16,
};

export default function EkPedMaaKeNaamPage() {
  return (
    <div className="flex flex-col min-h-screen" style={{ background: T.white }}>
      
      {/* ── SECTION 1: PREMIUM DARK HERO BANNER ── */}
      <section className="relative w-full overflow-hidden border-b px-4 sm:px-6 lg:px-8" style={{ background: T.key, borderColor: T.border }}>
        <div className="absolute inset-0 z-0">
          <Image src="/bg-1.png" alt="" fill priority className="object-cover opacity-40" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(10,34,64,0.97) 0%, rgba(10,34,64,0.90) 45%, rgba(10,34,64,0.75) 100%)" }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto lg:px-10 pt-8 pb-14 md:pt-10 md:pb-16">
          <div className="mb-8">
            <nav aria-label="breadcrumb" className="flex items-center gap-2 text-[13px]">
              <Link href="/" className="text-white/75 hover:text-white transition-colors underline-offset-2 hover:underline">Home</Link>
              <span className="text-white/40 select-none">/</span>
              <span className="text-white/75">More</span>
              <span className="text-white/40 select-none">/</span>
              <span className="text-white font-medium">Ek Ped Maa Ke Naam</span>
            </nav>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-[34px] font-bold text-white tracking-tight leading-[1.15]">Ek Ped Maa Ke Naam</h1>
            <div className="w-16 h-1 my-5" style={{ background: T.saffron, borderRadius: 1 }} />
            <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
              A sustainable environment initiative honoring maternal lineage by promoting green cover augmentation across rural ecosystems.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: CAMPAIGN MAIN INTERFACE ── */}
      <main className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50 flex-1">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* CAMPAIGN OVERVIEW CARD */}
          <div className="bg-white border border-gray-200 p-6 md:p-8 shadow-sm relative overflow-hidden" style={{ borderRadius: T.radiusCard }}>
            <div className="absolute top-0 left-0 right-0 h-[4px]" style={{ background: `linear-gradient(90deg, ${T.primary}, ${T.saffron})` }} />
            
            <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
              {/* Campaign Logo / Emblem Slot */}
              <div className="w-28 h-24 sm:w-32 sm:h-28 bg-emerald-50 rounded-xl border border-emerald-100 p-3 shrink-0 flex items-center justify-center shadow-3xs">
                <img 
                  src="https://usof.gov.in/img/Ek-Ped-Maa-k-naam-4.png" 
                  alt="Ek Ped Maa Ke Naam Emblem" 
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Core Context Content */}
              <div className="space-y-4 text-center md:text-left">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-2">
                  <h2 className="text-lg font-bold text-gray-900 tracking-tight" style={{ color: T.navActive }}>
                    Campaign Overview &amp; Vision
                  </h2>
                  <span className="text-[11px] text-gray-400 font-bold flex items-center gap-1.5 self-center bg-gray-50 px-2.5 py-1 rounded border border-gray-200/60">
                    <Calendar size={12} /> Live Tracking: 2026
                  </span>
                </div>
                
                <p className="text-[14px] sm:text-[15px] text-gray-600 leading-relaxed font-normal antialiased">
                  &ldquo;Ek Ped Maa Ke Naam&rdquo; is a collaborative effort reflecting deep reverence towards both our motherland and nature. The core mandate of this campaign is to plant a living tree in honor of motherhood, creating a timeless milestone that preserves local biodiversity while structuring a sustainable ecosystem for generations ahead. Both mother and nature form the absolute foundation of life, and through this digital tracking framework, citizens can logging entries, preserve memories, and adopt green mandates proactively.
                </p>
              </div>
            </div>
          </div>

          {/* UTILITY UTILITIES MOBILE APPS STORES PLUG */}
          <section className="bg-white border border-gray-200 p-6 shadow-xs" style={{ borderRadius: T.radiusCard }}>
            <div className="flex items-center gap-2.5 border-b border-gray-100 pb-3 mb-5">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: T.primaryLt, color: T.primary }}>
                <Trees size={16} />
              </div>
              <h3 className="text-sm font-black text-gray-800 tracking-wide uppercase">
                Digital Tracking Applications
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Google Play Card */}
              <div className="p-4 border border-gray-100 bg-gray-50/50 rounded-lg flex flex-col justify-between items-start gap-4">
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Android Framework Client</h4>
                  <p className="text-xs text-gray-400 font-medium mt-0.5">Log sapling updates, upload field photography, and embed GPS coordinates via Android nodes.</p>
                </div>
                <a
                  href="https://play.google.com/store/apps/details?id=in.gov.usof.ekpedmaakenaam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-white px-4 py-2 transition-all shadow-3xs"
                  style={{ backgroundColor: T.primary, borderRadius: 6 }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = T.navActive)}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = T.primary)}
                >
                  Get on Google Play
                  <ArrowUpRight size={13} />
                </a>
              </div>

              {/* Apple App Store Card */}
              <div className="p-4 border border-gray-100 bg-gray-50/50 rounded-lg flex flex-col justify-between items-start gap-4">
                <div>
                  <h4 className="text-sm font-bold text-gray-900">iOS Framework Client</h4>
                  <p className="text-xs text-gray-400 font-medium mt-0.5">Meticulously optimized for iOS ecosystems, providing high-fidelity cloud mapping and campaign log entries.</p>
                </div>
                <a
                  href="https://apps.apple.com/in/app/ek-ped-maa-ke-naam/id6736529005"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-white px-4 py-2 transition-all shadow-3xs"
                  style={{ backgroundColor: T.primary, borderRadius: 6 }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = T.navActive)}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = T.primary)}
                >
                  Download on App Store
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}