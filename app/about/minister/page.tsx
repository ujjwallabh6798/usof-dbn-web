"use client";

/*
 * KnowYourMinisterPage.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * Digital Bharat Nidhi (DBN) — "Know Your Minister" Profile Page
 * DBIM v3 + GIGW 3.0 Compliant, matches DBN design system tokens exactly.
 * All formatting constraints synced perfectly with the Premium Intro framework.
 * ─────────────────────────────────────────────────────────────────────────
 */

import * as React from "react";
import NextImage from "next/image";
import Link from "next/link";
import {
  Mail,
  MapPin,
  Building2,
  ShieldCheck,
  User,
  ArrowRight,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/i18n.context";

const Image = NextImage as any;

/* ══════════════════════════════════════════════════════════════════════
   DESIGN TOKENS — Identical to DBN Core Tokens Framework
   ══════════════════════════════════════════════════════════════════════ */
const T = {
  primary: "#18478F",
  primaryDk: "#103060",
  primaryLt: "#EBF2FF",
  key: "#0A2240",
  saffron: "#F06200",
  focus: "#FFC107",
  text: "#150202",
  grey3: "#606060",
  grey2: "#8E8E8E",
  grey1: "#C6C6C6",
  linen: "#EBEAEA",
  white: "#FFFFFF",
  border: "#E4E7EC",
  success: "#198754",
  radiusCard: 6, // DBIM Standard — max 6px for containers
  radiusBtn: 4,  // DBIM Standard — exactly 4px for buttons/controls
};

const TINTS = [
  { bg: "#EBF2FF", fg: "#18478F" },
  { bg: "#E2F6E9", fg: "#198754" },
];

/* ══════════════════════════════════════════════════════════════════════
   SMALL SHARED PRIMITIVES & WRAPPERS
   ══════════════════════════════════════════════════════════════════════ */

/** Card box wrapper — white bg, 1px border, compliant 6px radius */
function ProfileCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`flex flex-col md:flex-row gap-8 items-start p-6 md:p-8 transition-all hover:shadow-md ${className}`}
      style={{
        background: T.white,
        border: `1px solid ${T.border}`,
        borderRadius: T.radiusCard,
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
}

/** Section Header matching Introduction Page typography specs */
function SectionHeader({
  eyebrow,
  title,
  id,
}: {
  eyebrow: string;
  title: string;
  id?: string;
}) {
  return (
    <div className="relative z-10 select-none mb-6">
      <div className="flex items-center gap-2" aria-hidden="true">
        <span className="w-4 h-1 rounded-sm" style={{ background: T.saffron }} />
        <span className="font-bold text-xs tracking-wider uppercase" style={{ color: T.saffron }}>
          {eyebrow}
        </span>
      </div>

      <h2
        id={id}
        className="text-2xl md:text-3xl font-bold tracking-tight leading-tight mt-1.5 scroll-mt-28 uppercase"
        style={{ color: T.primary, fontFamily: "var(--font-heading)" }}
      >
        {title}
      </h2>
      <div className="w-12 h-1 mt-2" style={{ background: T.saffron }} />
    </div>
  );
}

/** Anchor interface mapping */
const PAGE_ANCHORS = [
  { id: "cabinet", labelEn: "Cabinet Minister", labelHi: "कैबिनेट मंत्री" },
  { id: "state", labelEn: "Minister of State", labelHi: "राज्य मंत्री" },
];

/* ══════════════════════════════════════════════════════════════════════
   MAIN PAGE COMPONENT
   ══════════════════════════════════════════════════════════════════════ */
export default function KnowYourMinisterPage() {
  const { t, lang } = useLanguage() as { t: (k: string) => string; lang?: string };
  const isHindi = lang === "hi";

  return (
    <div className="flex flex-col min-h-screen" style={{ background: T.white }}>
      
      {/* ── SECTION 1: HERO CONTAINER (Premium Introduction Layout) ── */}
      <section
        className="relative w-full overflow-hidden border-b px-4 sm:px-6 lg:px-8"
        style={{ background: T.key, borderColor: T.border }}
        aria-label="Minister Information Hero"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src="/bg-1.png"
            alt=""
            fill
            priority
            className="object-cover object-center opacity-40"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(10,34,64,0.97) 0%, rgba(10,34,64,0.90) 45%, rgba(10,34,64,0.75) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-0 lg:px-10 pt-8 pb-14 md:pt-10 md:pb-16">
          <div className="mb-8">
            <nav aria-label="breadcrumb" className="flex items-center gap-2">
              <Link
                href="/"
                className="text-white/75 hover:text-white transition-colors text-[13px] underline-offset-2 hover:underline"
              >
                {t("header.nav.home")}
              </Link>
              <span className="text-white/40 text-[13px] select-none" aria-hidden="true">/</span>
              <span className="text-white/75 text-[13px]">
                {t("header.nav.ministry")}
              </span>
              <span className="text-white/40 text-[13px] select-none" aria-hidden="true">/</span>
              <span className="text-white text-[13px] font-medium">
                {t("header.ministryDropdown.knowYourMinister")}
              </span>
            </nav>
          </div>

          <div className="max-w-3xl">
            <h1
              className="text-[34px] md:text-[34px] font-bold text-white tracking-tight leading-[1.15]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {t("header.ministryDropdown.knowYourMinister")}
            </h1>
            <div className="w-16 h-1 my-5" style={{ background: T.saffron, borderRadius: 1 }} />
             <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
    {t("ministers.hero.subtitle")}
  </p>
          </div>
        </div>
      </section>

      {/* ── STICKY QUICK ANCHORS NAV ── */}
      <nav
        aria-label="On this page"
        className="w-full border-b sticky top-0 z-30 backdrop-blur-sm shadow-sm px-4 sm:px-6 lg:px-8"
        style={{ background: "rgba(255,255,255,0.96)", borderColor: T.border }}
      >
        <div className="max-w-7xl mx-auto px-0 lg:px-10">
          <ul className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-none" role="list">
            {PAGE_ANCHORS.map((a) => (
              <li key={a.id} className="shrink-0">
                <a
                  href={`#${a.id}`}
                  className="inline-flex items-center px-3 py-1.5 text-[12.5px] font-semibold whitespace-nowrap
                             transition-all hover:bg-[#EBF2FF] focus-visible:outline-none focus-visible:ring-2"
                  style={{ color: T.primary, borderRadius: T.radiusBtn, outlineColor: T.focus }}
                >
                  {isHindi ? a.labelHi : a.labelEn}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* ── MAIN CONTENT SPACE ── */}
      <div className="w-full py-14 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto px-0 lg:px-10">
          
        

          <div className="flex flex-col gap-10 ">
            
            {/* ── PROFILE 1: UNION CABINET MINISTER ── */}
            <div id="cabinet" className="scroll-mt-24">
              <div 
                className="px-4 py-2 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 mb-4"
                style={{ backgroundColor: TINTS[0].bg, color: TINTS[0].fg, borderRadius: T.radiusBtn }}
              >
                <ShieldCheck size={14} aria-hidden="true" />
                {t("ministers.cabinet.tag")}
              </div>

              <ProfileCard>
                {/* Image Container Block */}
                <div className="flex flex-col items-center md:items-start shrink-0 w-full md:w-auto">
                  <div 
                    className="relative w-48 h-56 overflow-hidden bg-gray-50 border shadow-sm group"
                    style={{ borderRadius: T.radiusCard, borderColor: T.border }}
                  >
                    <Image
                      src="/minister_one.jpg"
                      alt={t("ministers.cabinet.name")}
                      fill
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      sizes="192px"
                    />
                  </div>
                  <h3 
                    className="text-lg font-bold mt-4 text-center md:text-left tracking-tight" 
                    style={{ color: T.text, fontFamily: "var(--font-heading)" }}
                  >
                    {t("ministers.cabinet.name")}
                  </h3>
                </div>

                {/* Details Content Layout */}
                <div className="flex-1 space-y-5 pt-1 w-full">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded bg-[#EBF2FF] flex items-center justify-center shrink-0 mt-0.5">
                      <Building2 size={16} style={{ color: T.primary }} />
                    </div>
                    <div>
                      <p className="text-sm font-bold leading-snug" style={{ color: T.key }}>
                        {t("ministers.cabinet.role")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-gray-600">
                    <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin size={16} style={{ color: T.grey3 }} />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wide leading-none mb-1">
                        {isHindi ? "कार्यालय का पता" : "Office Address"}
                      </h4>
                      <p className="text-xs leading-relaxed">
                        {t("ministers.cabinet.address")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-gray-600">
                    <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center shrink-0 mt-0.5">
                      <Mail size={16} style={{ color: T.grey3 }} />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wide leading-none mb-1">
                        {isHindi ? "ईमेल संपर्क" : "Email Contact"}
                      </h4>
                      <p className="text-xs font-medium">
                        {t("ministers.cabinet.email")}
                      </p>
                    </div>
                  </div>
                </div>
              </ProfileCard>
            </div>

            {/* ── PROFILE 2: UNION MINISTER OF STATE ── */}
            <div id="state" className="scroll-mt-24">
              <div 
                className="px-4 py-2 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 mb-4"
                style={{ backgroundColor: TINTS[1].bg, color: TINTS[1].fg, borderRadius: T.radiusBtn }}
              >
                <User size={14} aria-hidden="true" />
                {t("ministers.state.tag")}
              </div>

              <ProfileCard>
                {/* Image Container Block */}
                <div className="flex flex-col items-center md:items-start shrink-0 w-full md:w-auto">
                  <div 
                    className="relative w-48 h-56 overflow-hidden bg-gray-50 border shadow-sm group"
                    style={{ borderRadius: T.radiusCard, borderColor: T.border }}
                  >
                    <Image
                      src="/minister_two.jpg"
                      alt={t("ministers.state.name")}
                      fill
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      sizes="192px"
                    />
                  </div>
                  <h3 
                    className="text-lg font-bold mt-4 text-center md:text-left tracking-tight" 
                    style={{ color: T.text, fontFamily: "var(--font-heading)" }}
                  >
                    {t("ministers.state.name")}
                  </h3>
                </div>

                {/* Details Content Layout */}
                <div className="flex-1 space-y-5 pt-1 w-full">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded bg-[#E2F6E9] flex items-center justify-center shrink-0 mt-0.5">
                      <Building2 size={16} style={{ color: T.success }} />
                    </div>
                    <div>
                      <p className="text-sm font-bold leading-snug" style={{ color: T.key }}>
                        {t("ministers.state.role")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-gray-600">
                    <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin size={16} style={{ color: T.grey3 }} />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wide leading-none mb-1">
                        {isHindi ? "कार्यालय का पता" : "Office Address"}
                      </h4>
                      <p className="text-xs leading-relaxed">
                        {t("ministers.state.address")}
                      </p>
                    </div>
                  </div>
                </div>
              </ProfileCard>
            </div>

          </div>
        </div>
      </div>

    
    </div>
  );
}