"use client";

import * as React from "react";
import Link from "next/link";
import NextImage from "next/image";
import { Download, FileText, Archive, ExternalLink } from "lucide-react";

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
  radiusCard: 8,
};

/* ══════════════════════════════════════════════════════════════════════
   REPOSITORIES DATA STREAM
   ══════════════════════════════════════════════════════════════════════ */
const ACTS_DATA = [
  {
    id: 1,
    title: "Telecommunications Act 2023",
    url: "https://usof.gov.in/assets/acts_policies_rules/1722234198_e31b8c3da5ff25f6340b.pdf",
    size: "0.2 MB",
  },
];

const RULES_DATA = [
  {
    id: 1,
    title: "Administration of DBN Rules 2024",
    url: "https://usof.gov.in/assets/acts_policies_rules/1725114164_f960febb0292e9c0618a.pdf",
    size: "1.75 MB",
  },
];

export default function ActsRulesPage() {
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
              <span className="text-white/75 hover:text-white transition-colors">About DBN</span>
              <span className="text-white/40 select-none">/</span>
              <span className="text-white font-medium">Act &amp; Rules</span>
            </nav>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-[34px] font-bold text-white tracking-tight leading-[1.15]">Act &amp; Rules</h1>
            <div className="w-16 h-1 my-5" style={{ background: T.saffron, borderRadius: 1 }} />
            <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
              Official legislative statutes, constitutional framework boundaries, and structural rules drafting the deployment of Digital Bharat Nidhi (DBN).
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: CENTRAL LEGAL REPOSITORY ── */}
      <main className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50 flex-1">
        <div className="max-w-4xl mx-auto space-y-10">

          {/* 📜 LEGISLATIVE ACTS SECTION */}
          <section className="bg-white border border-gray-200 shadow-sm overflow-hidden" style={{ borderRadius: T.radiusCard }}>
            <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2.5" style={{ background: T.primaryLt }}>
              <FileText size={18} style={{ color: T.primary }} />
              <h2 className="text-base font-bold tracking-tight text-gray-900" style={{ color: T.navActive }}>
                Acts &amp; Legal Statutes
              </h2>
            </div>
            
            <div className="divide-y divide-gray-100">
              {ACTS_DATA.map((act) => (
                <div key={act.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50/50 transition-colors">
                  <div className="space-y-0.5 max-w-xl">
                    <h3 className="font-bold text-gray-800 text-[15px] leading-snug">{act.title}</h3>
                    <p className="text-xs text-gray-400 font-medium">Official Ministry Gazette Publication</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-semibold text-gray-400 bg-gray-100 px-2 py-1 rounded-sm border border-gray-200/60">
                      {act.size}
                    </span>
                    <a
                      href={act.url}
                      download
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-white px-3.5 py-2 transition-colors shadow-sm"
                      style={{ backgroundColor: T.primary, borderRadius: 4 }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = T.navActive)}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = T.primary)}
                    >
                      <Download size={13} />
                      Download PDF
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ⚙️ CONSTITUTIONAL RULES SECTION */}
          <section className="bg-white border border-gray-200 shadow-sm overflow-hidden" style={{ borderRadius: T.radiusCard }}>
            <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2.5" style={{ background: T.primaryLt }}>
              <FileText size={18} style={{ color: T.primary }} />
              <h2 className="text-base font-bold tracking-tight text-gray-900" style={{ color: T.navActive }}>
                DBN Administrative Rules
              </h2>
            </div>
            
            <div className="divide-y divide-gray-100">
              {RULES_DATA.map((rule) => (
                <div key={rule.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50/50 transition-colors">
                  <div className="space-y-0.5 max-w-xl">
                    <h3 className="font-bold text-gray-800 text-[15px] leading-snug">{rule.title}</h3>
                    <p className="text-xs text-gray-400 font-medium">GSR Administrative Implementing Framework</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-semibold text-gray-400 bg-gray-100 px-2 py-1 rounded-sm border border-gray-200/60">
                      {rule.size}
                    </span>
                    <a
                      href={rule.url}
                      download
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-white px-3.5 py-2 transition-colors shadow-sm"
                      style={{ backgroundColor: T.primary, borderRadius: 4 }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = T.navActive)}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = T.primary)}
                    >
                      <Download size={13} />
                      Download PDF
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 🗄️ ARCHIVE REDIRECTION CTA */}
          <div className="pt-4 flex justify-center">
            <a
              href="/archive-act-rules"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold border-2 transition-all shadow-sm px-6 py-3"
              style={{ 
                borderColor: T.navActive, 
                color: T.navActive, 
                backgroundColor: "transparent",
                borderRadius: 4
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = T.navActive;
                e.currentTarget.style.color = "#FFFFFF";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = T.navActive;
              }}
            >
              <Archive size={15} />
              View Historical Archives
              <ExternalLink size={13} className="opacity-70" />
            </a>
          </div>

        </div>
      </main>
    </div>
  );
}