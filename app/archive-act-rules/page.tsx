"use client";

import * as React from "react";
import Link from "next/link";
import NextImage from "next/image";
import { Download, FileText, ArrowLeft, ShieldCheck, Landmark } from "lucide-react";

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
   ARCHIVED DOCUMENTATION METADATA DATA STREAMS
   ══════════════════════════════════════════════════════════════════════ */
const ARCHIVED_ACTS = [
  { id: 1, title: "Indian Telegraph Act 1885", url: "https://usof.gov.in/assets/acts_policies_rules/1664092285_dbdcfa651207e33b7b2d.pdf", size: "16.81 MB" },
  { id: 2, title: "Indian Telegraph (Amendment) Act 2003", url: "https://usof.gov.in/assets/acts_policies_rules/1664201482_dbfd7791016f83816ac1.pdf", size: "0.16 MB" },
  { id: 3, title: "Indian Telegraph (Amendment) Act 2006", url: "https://usof.gov.in/assets/acts_policies_rules/1664201538_dc742828a29478d3bb57.pdf", size: "0.08 MB" },
];

const ARCHIVED_RULES = [
  { id: 1, title: "Indian Telegraph (Amendment of 2004) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664277239_81c854d8d63d861d39c1.pdf", size: "1.86 MB" },
  { id: 2, title: "Indian Telegraph (Amendment of 2006) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664277363_2e9f47ddd40162929a1f.pdf", size: "1.04 MB" },
  { id: 3, title: "Indian Telegraph (Amendment of 2008) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664277433_8590fcd2002e1f641b24.pdf", size: "0.32 MB" },
  { id: 4, title: "Indian Telegraph (Amendment of 2012) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664277528_1b1fa1783171d675f927.pdf", size: "3.47 MB" },
  { id: 5, title: "Indian Telegraph (Amendment of 2013) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664277623_0744b0c3e01411bed47c.pdf", size: "0.39 MB" },
  { id: 6, title: "Indian Telegraph (2nd Amendment of 2013) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664278204_5f5c07cb34da68bb9e52.pdf", size: "0.4 MB" },
  { id: 7, title: "Indian Telegraph (2nd Amendment of 2014) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664278454_889feb6131345a9a99b3.pdf", size: "0.18 MB" },
  { id: 8, title: "Indian Telegraph (Amendment of 2015) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664278541_118f0049d40d393a7528.pdf", size: "0.66 MB" },
  { id: 9, title: "Indian Telegraph (2nd Amendment of 2015) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664278640_c708ce68dd01dbcc40d9.pdf", size: "6.53 MB" },
  { id: 10, title: "Indian Telegraph (Amendment of 2017) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664278732_d82bbed89c36c85c1c31.pdf", size: "0.78 MB" },
  { id: 11, title: "Indian Telegraph (Amendment of 2017) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664278848_9582274f03c831276f96.pdf", size: "0.55 MB" },
  { id: 12, title: "Indian Telegraph (3rd Amendment of 2017) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664278949_84309581fb431f2c00e3.pdf", size: "0.46 MB" },
  { id: 13, title: "Indian Telegraph (4th Amendment of 2017) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664279045_9932faf91df0f53f8a8a.pdf", size: "0.56 MB" },
  { id: 14, title: "Indian Telegraph (5th Amendment of 2017) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664279143_29050c0034ed33b1c7f3.pdf", size: "1.22 MB" },
  { id: 15, title: "Indian Telegraph (6th Amendment of 2017) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664279229_2d4cee449d35dee0e9fd.pdf", size: "0.29 MB" },
  { id: 16, title: "Indian Telegraph (7th Amendment of 2017) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664279384_142ff44f969a5f85e1c5.pdf", size: "1.49 MB" },
  { id: 17, title: "Indian Telegraph (Amendment of 2020) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664279728_1ed3505d54c90ad43c7f.pdf", size: "0.88 MB" },
  { id: 18, title: "Indian Telegraph (Amendment of 2021) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664279876_576ed6908eaf3d9355b9.pdf", size: "2.2 MB" },
  { id: 19, title: "Indian Telegraph (Amendment of 2021) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664280151_89c955844fa0f0e79d7c.pdf", size: "1.49 MB" },
  { id: 20, title: "Indian Telegraph (Amendment of 2021) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664280235_9c4ea1a1a69f8660a267.pdf", size: "1.35 MB" },
  { id: 21, title: "Indian Telegraph (Amendment of 2021) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664280489_6c35f74cd5c6ec91c581.pdf", size: "1.47 MB" },
  { id: 22, title: "Indian Telegraph (Amendment of 2021) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1664280575_79dc433d67a393dbfbbb.pdf", size: "1.29 MB" },
  { id: 23, title: "Indian Telegraph (Amendment of 2022) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1668434090_b68d3cd54fc509bc999f.pdf", size: "1.24 MB" },
  { id: 24, title: "Indian Telegraph (2nd Amendment of 2022) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1668434410_4ff9ba99afa1f9c90eda.pdf", size: "0.1 MB" },
  { id: 25, title: "Indian Telegraph (3rd Amendment of 2022) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1668434729_17f6505dbd8ea657d864.pdf", size: "1.14 MB" },
  { id: 26, title: "Indian Telegraph (4th Amendment of 2022) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1670845990_3f40e5a83a92837e35ef.pdf", size: "1.89 MB" },
  { id: 27, title: "Indian Telegraph (5th Amendment of 2022) Rules 1951", url: "https://usof.gov.in/assets/acts_policies_rules/1672668050_83179545bbf1a2efdedd.pdf", size: "1.13 MB" },
];

const ARCHIVED_POLICIES = [
  { id: 1, title: "National Telecom Policy (NTP) 1994", url: "https://usof.gov.in/assets/acts_policies_rules/1664280767_c29a04d08b3703a64475.pdf", size: "0.11 MB" },
  { id: 2, title: "New Telecom Policy 1999", url: "https://usof.gov.in/assets/acts_policies_rules/1664281189_b1ec1b872a1c70ca4735.pdf", size: "0.16 MB" },
  { id: 3, title: "Addendum To NTP 1999", url: "https://usof.gov.in/assets/acts_policies_rules/1664281347_82de1c187ac0e2c4f0e3.pdf", size: "0.01 MB" },
  { id: 4, title: "National Telecom Policy (NTP) 2012", url: "https://usof.gov.in/assets/acts_policies_rules/1664281481_2408ec54af435045d9b6.pdf", size: "0.47 MB" },
  { id: 5, title: "National Digital Communication Policy, 2018", url: "https://usof.gov.in/assets/acts_policies_rules/1664516221_c7c0d960894e348056df.pdf", size: "0.42 MB" },
];

export default function ArchiveActsRulesPage() {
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
              <Link href="/ongoing-schemes" className="text-white/75 hover:text-white transition-colors underline-offset-2 hover:underline">Schemes &amp; Projects</Link>
              <span className="text-white/40 select-none">/</span>
              <span className="text-white font-medium">Archive Act &amp; Rules</span>
            </nav>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-[34px] font-bold text-white tracking-tight leading-[1.15]">Archive Act &amp; Rules</h1>
            <div className="w-16 h-1 my-5" style={{ background: T.saffron, borderRadius: 1 }} />
            <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
              Historical statutory documentation, previous updates of the Indian Telegraph Rules, and superseded National Telecom Framework policies.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: ARCHIVED RECORDS ENGINE ── */}
      <main className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50 flex-1">
        <div className="max-w-4xl mx-auto space-y-10">

          {/* 📜 SECTION A: HISTORICAL ACTS */}
          <section className="bg-white border border-gray-200 shadow-sm overflow-hidden" style={{ borderRadius: T.radiusCard }}>
            <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2.5" style={{ background: T.primaryLt }}>
              <Landmark size={18} style={{ color: T.primary }} />
              <h2 className="text-base font-bold tracking-tight text-gray-900" style={{ color: T.navActive }}>
                Archived Legislative Acts
              </h2>
            </div>
            <div className="divide-y divide-gray-100 max-h-[350px] overflow-y-auto custom-scrollbar">
              {ARCHIVED_ACTS.map((act, index) => (
                <div key={act.id} className="p-4 flex items-center justify-between gap-4 hover:bg-gray-50/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold text-gray-300 w-5">{index + 1}</span>
                    <h3 className="font-semibold text-gray-700 text-sm leading-snug">{act.title}</h3>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-[11px] font-semibold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-sm border border-gray-200/60">{act.size}</span>
                    <a href={act.url} download className="p-2 text-gray-400 hover:text-blue-600 transition-colors hover:bg-gray-50 rounded-md border border-transparent hover:border-gray-200"><Download size={15} /></a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ⚙️ SECTION B: SUPERSEDED TELEGRAPH RULES */}
          <section className="bg-white border border-gray-200 shadow-sm overflow-hidden" style={{ borderRadius: T.radiusCard }}>
            <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2.5" style={{ background: T.primaryLt }}>
              <FileText size={18} style={{ color: T.primary }} />
              <h2 className="text-base font-bold tracking-tight text-gray-900" style={{ color: T.navActive }}>
                Archived Telegraph Rules (1951 Amendments)
              </h2>
            </div>
            <div className="divide-y divide-gray-100 max-h-[450px] overflow-y-auto custom-scrollbar">
              {ARCHIVED_RULES.map((rule, index) => (
                <div key={rule.id} className="p-4 flex items-center justify-between gap-4 hover:bg-gray-50/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold text-gray-300 w-5">{index + 1}</span>
                    <h3 className="font-semibold text-gray-700 text-sm leading-snug">{rule.title}</h3>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-[11px] font-semibold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-sm border border-gray-200/60">{rule.size}</span>
                    <a href={rule.url} download className="p-2 text-gray-400 hover:text-blue-600 transition-colors hover:bg-gray-50 rounded-md border border-transparent hover:border-gray-200"><Download size={15} /></a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 🛡️ SECTION C: PREVIOUS TELECOM POLICIES */}
          <section className="bg-white border border-gray-200 shadow-sm overflow-hidden" style={{ borderRadius: T.radiusCard }}>
            <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2.5" style={{ background: T.primaryLt }}>
              <ShieldCheck size={18} style={{ color: T.primary }} />
              <h2 className="text-base font-bold tracking-tight text-gray-900" style={{ color: T.navActive }}>
                Historical National Telecom Policies
              </h2>
            </div>
            <div className="divide-y divide-gray-100 max-h-[350px] overflow-y-auto custom-scrollbar">
              {ARCHIVED_POLICIES.map((policy, index) => (
                <div key={policy.id} className="p-4 flex items-center justify-between gap-4 hover:bg-gray-50/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold text-gray-300 w-5">{index + 1}</span>
                    <h3 className="font-semibold text-gray-700 text-sm leading-snug">{policy.title}</h3>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-[11px] font-semibold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-sm border border-gray-200/60">{policy.size}</span>
                    <a href={policy.url} download className="p-2 text-gray-400 hover:text-blue-600 transition-colors hover:bg-gray-50 rounded-md border border-transparent hover:border-gray-200"><Download size={15} /></a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ↩️ RETURN TO LATEST DOCUMENTATION CTA */}
          <div className="pt-4 flex justify-center">
            <Link
              href="/about/act-rules"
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
              <ArrowLeft size={15} />
              Return to Current Act &amp; Rules
            </Link>
          </div>

        </div>
      </main>
    </div>
  );
}