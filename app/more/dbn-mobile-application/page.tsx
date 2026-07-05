"use client";

import * as React from "react";
import Link from "next/link";
import NextImage from "next/image";
import { Download, Calendar, ArrowUpRight } from "lucide-react";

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

/* ══════════════════════════════════════════════════════════════════════
   MOBILE APPLICATIONS METADATA DATA STREAM
   ══════════════════════════════════════════════════════════════════════ */
const APPLICATIONS_DATA = [
  {
    id: 1,
    title: "DBN PMIS App",
    desc: "Project Management Information System for structured field monitoring and data ingestion lines.",
    src: "https://usof.gov.in/web_assets/img/dbn_mobile_applcation/DBN_TPA.png",
    url: "https://play.google.com/store/apps/details?id=com.nbmdot2.Digital_Bharat_Nidhi_PMIS&pcampaignid=web_share"
  },
  {
    id: 2,
    title: "DBN TPA App",
    desc: "Third-Party Auditor dedicated framework application for rigorous node verification parameters.",
    src: "https://usof.gov.in/web_assets/img/dbn_mobile_applcation/DBN_TPA.png",
    url: "https://play.google.com/store/apps/details?id=in.gov.usof.dbntpa&pcampaignid=web_share"
  },
  {
    id: 3,
    title: "Survey Saathi App",
    desc: "Comprehensive route mapping, topological mapping, and asset optimization survey client.",
    src: "https://usof.gov.in/web_assets/img/dbn_mobile_applcation/Survey_Saathi.png",
    url: "https://play.google.com/store/apps/details?id=com.bharatnet.bharatnetApp&pcampaignid=web_share"
  },
  {
    id: 4,
    title: "Samriddh Gram App",
    desc: "Last-mile monitoring and rural link utilization verification metrics mapping portal.",
    src: "https://usof.gov.in/web_assets/img/dbn_mobile_applcation/Samriddh_Gram.png",
    url: "https://play.google.com/store/apps/details?id=com.nbmdot2.surveysaathi20&pcampaignid=web_share"
  },
  {
    id: 5,
    title: "Ek Ped Maa Ke Naam App",
    desc: "Official green integration campaign tracking, location mapping, and field photography framework.",
    src: "https://usof.gov.in/web_assets/img/dbn_mobile_applcation/Ek_Ped_Maa_Ke_Naam_App.png",
    url: "https://play.google.com/store/apps/details?id=in.gov.usof.ekpedmaakenaam&pcampaignid=web_share"
  }
];

export default function DBNAppsPage() {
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
              <span className="text-white font-medium">DBN Mobile Application</span>
            </nav>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-[34px] font-bold text-white tracking-tight leading-[1.15]">DBN Mobile Applications</h1>
            <div className="w-16 h-1 my-5" style={{ background: T.saffron, borderRadius: 1 }} />
            <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
              Official Google Play utilities enabling field monitoring, project oversight, auditing pipelines, and last-mile connectivity metrics.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: APPLICATION GRID HUB ── */}
      <main className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50 flex-1">
        <div className="max-w-7xl mx-auto lg:px-10 space-y-6">
          
          {/* Subheader Tracker Label */}
          <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-2">
            <h2 className="text-xs font-black text-gray-400 tracking-widest uppercase">
              Available Android Utilities ({APPLICATIONS_DATA.length})
            </h2>
            <span className="text-[11px] text-gray-400 font-bold flex items-center gap-1.5 bg-white border px-3 py-1 rounded-sm shadow-3xs">
              <Calendar size={12} /> Updated: June 2026
            </span>
          </div>

          {/* Cards Flex Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {APPLICATIONS_DATA.map((app) => (
              <div 
                key={app.id}
                className="bg-white border border-gray-200 p-6 flex flex-col justify-between shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md group"
                style={{ borderRadius: T.radiusCard }}
              >
                {/* Branding Core Shell */}
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-50 p-2 border border-gray-100 shrink-0 shadow-3xs group-hover:scale-105 transition-transform duration-200">
                      <img src={app.src} alt={app.title} className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-[16px] tracking-tight group-hover:text-blue-700 transition-colors">
                        {app.title}
                      </h3>
                      <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">Official Release</p>
                    </div>
                  </div>
                  
                  <p className="text-xs text-gray-500 font-normal leading-relaxed antialiased">
                    {app.desc}
                  </p>
                </div>

                {/* Download Actions Coupler */}
                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Platform: Android</span>
                  <a
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-white px-4 py-2 transition-all shadow-sm"
                    style={{ backgroundColor: T.primary, borderRadius: 6 }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = T.navActive)}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = T.primary)}
                  >
                    Get on Play Store
                    <ArrowUpRight size={13} />
                  </a>
                </div>

              </div>
            ))}
          </div>

        </div>
      </main>
    </div>
  );
}