"use client";

/*
 * IntroductionPage.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * Digital Bharat Nidhi (DBN) — "Introduction" Page
 * DBIM v3 + GIGW 3.0 Compliant, matches DBN design system tokens exactly.
 * All formatting constraints synced perfectly with the KeyOfferings framework.
 * Fixed: Theodore Vail AT&T timeline year corrected from 1990 to 1907.
 * Added: Missing Bottom Call-to-Action (CTA) Section matching JSON block.
 * ─────────────────────────────────────────────────────────────────────────
 */

import * as React from "react";
import NextImage from "next/image";
import Link from "next/link";
import {
  Map,
  Users,
  BookOpen,
  TrendingUp,
  Globe,
  Zap,
  Building,
  Shield,
  Briefcase,
  Scale,
  FileCheck2,
  Gavel,
  ClipboardList,
  Landmark,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/i18n.context";

const Image = NextImage as any;

/* ══════════════════════════════════════════════════════════════════════
   DESIGN TOKENS — Identical to DashboardGridSection.tsx / globals.css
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
  radiusCard: 6, // DBIM Standard — max 6px for cards/containers
  radiusBtn: 4,  // DBIM Standard — exactly 4px for buttons/controls
};

const TINTS = [
  { bg: "#EBF2FF", fg: "#18478F" },
  { bg: "#E2F6E9", fg: "#198754" },
  { bg: "#F3EEFF", fg: "#7C3AED" },
  { bg: "#FFF4E5", fg: "#D97706" },
  { bg: "#FFE5E5", fg: "#DC2626" },
];

/* ══════════════════════════════════════════════════════════════════════
   SMALL SHARED PRIMITIVES & WRAPPERS
   ══════════════════════════════════════════════════════════════════════ */

/** Column wrapper — white bg, 1px border, compliant 6px radius */
function Column({ children, className = "", style = {} }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`flex flex-col ${className}`}
      style={{
        background: T.white,
        border: `1px solid ${T.border}`,
        borderRadius: T.radiusCard,
        overflow: "hidden",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Section Header component matching standard design framework exactly */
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
      {/* Identity Badge Component matches KeyOfferings heading layout */}
      <div className="flex items-center gap-2" aria-hidden="true">
        <span className="w-4 h-1 rounded-sm" style={{ background: "var(--dbim-saffron,#F06200)" }} />
        <span 
          className="font-bold text-xs tracking-wider" 
          style={{ color: "var(--dbim-saffron,#F06200)" }}
        >
          {eyebrow}
        </span>
      </div>

      {/* Main Responsive Header Title */}
      <h2
        id={id}
        className="text-2xl md:text-3xl font-bold tracking-tight leading-tight mt-1.5 scroll-mt-28"
        style={{ color: "var(--dbim-blue-500, #18478F)", fontFamily: "var(--font-heading)" }}
      >
        {title}
      </h2>

      {/* Structural Accent Line */}
      <div className="w-12 h-1 mt-2" style={{ background: "var(--dbim-saffron,#F06200)" }} />
    </div>
  );
}

/** Icon chip — 4px radius box with tinted background */
function IconChip({
  Icon,
  bg,
  fg,
  size = 18,
}: {
  Icon: React.FC<{ size?: number; style?: React.CSSProperties }>;
  bg: string;
  fg: string;
  size?: number;
}) {
  return (
    <div
      className="w-10 h-10 flex items-center justify-center shrink-0"
      style={{ background: bg, borderRadius: T.radiusBtn }}
    >
      <Icon size={size} style={{ color: fg }} />
    </div>
  );
}

/* Anchors configuration */
const PAGE_ANCHORS = [
  { id: "overview", labelEn: "Overview", labelHi: "अवलोकन" },
  { id: "timeline", labelEn: "Evolution Timeline", labelHi: "विकास समयरेखा" },
  { id: "statutory", labelEn: "Legal Framework", labelHi: "कानूनी ढांचा" },
  { id: "administration", labelEn: "Administration", labelHi: "प्रशासन" },
  { id: "takeaways", labelEn: "Key Takeaways", labelHi: "मुख्य बिंदु" },
];

/* ══════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ══════════════════════════════════════════════════════════════════════ */
export default function IntroductionPage() {
  const { t, lang } = useLanguage() as { t: (k: string) => string; lang?: string };
  const isHindi = lang === "hi";

  const timelineIdx = [0, 1, 2, 3, 4, 5, 6, 7];
  const statutoryIdx = [0, 1, 2, 3, 4, 5];
  const adminIdx = [0, 1, 2, 3];
  const takeawayIdx = [0, 1, 2, 3, 4, 5];

  const adminIcons = [Users, Building, Shield, Briefcase];
  const statutoryIcons = [Gavel, ClipboardList, Scale, FileCheck2, Landmark, Gavel];
  const takeawayIcons = [Globe, TrendingUp, Users, Zap, Map, BookOpen];

  return (
    <div className="flex flex-col min-h-screen" style={{ background: T.white }}>
      {/* ── SECTION 1: HERO (GIGW 3.0 Compliant Layout Framework) ── */}
      <section
        className="relative w-full overflow-hidden border-b px-4 sm:px-6 lg:px-8"
        style={{ background: T.key, borderColor: T.border }}
        aria-label="Introduction page hero"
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
                {t("introduction.hero.breadcrumb.home")}
              </Link>
              <span className="text-white/40 text-[13px] select-none" aria-hidden="true">/</span>
              <span className="text-white/75 text-[13px]">
                {t("introduction.hero.breadcrumb.ministry")}
              </span>
              <span className="text-white/40 text-[13px] select-none" aria-hidden="true">/</span>
              <span className="text-white text-[13px] font-medium">
                {t("introduction.hero.breadcrumb.current")}
              </span>
            </nav>
          </div>

          <div className="max-w-3xl">
            <h1
              className="text-[34px] md:text-[34px] font-bold text-white tracking-tight leading-[1.15]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {t("introduction.hero.title")}
            </h1>
            <div className="w-16 h-1 my-5" style={{ background: T.saffron, borderRadius: 1 }} />
            <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
              {t("introduction.hero.subtitle")}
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

      {/* ── SECTION 2: OVERVIEW ── */}
      <section
        id="overview"
        className="w-full py-14 border-b px-4 sm:px-6 lg:px-8 bg-white"
        aria-labelledby="overview-heading"
      >
        <div className="max-w-7xl mx-auto px-0 lg:px-10 relative z-10">
          <SectionHeader
            id="overview-heading"
            eyebrow={t("introduction.introduction.eyebrow")}
            title={t("introduction.introduction.title")}
          />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch mt-6">
            <Column className="lg:col-span-3 p-6 sm:p-8 justify-center">
              <p className="text-[14px] sm:text-[15px] leading-[1.8] text-justify" style={{ color: "var(--dbim-text,#150202)" }}>
                {t("introduction.introduction.description")}
              </p>
            </Column>

            <div
              className="lg:col-span-2 relative min-h-[240px] lg:min-h-full overflow-hidden"
              style={{ borderRadius: T.radiusCard, border: `1px solid ${T.border}` }}
            >
              <Image
                src="/bg-3.png"
                alt=""
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0" style={{ background: "rgba(10,34,64,0.25)" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: EVOLUTION TIMELINE ── */}
      <section
        id="timeline"
        className="w-full py-14 border-b px-4 sm:px-6 lg:px-8 bg-white"
        aria-labelledby="timeline-heading"
      >
        <div className="max-w-7xl mx-auto px-0 lg:px-10 relative z-10">
          <div className="max-w-5xl mx-auto">
            <SectionHeader
              id="timeline-heading"
              eyebrow={t("introduction.evolutionTimeline.eyebrow")}
              title={t("introduction.evolutionTimeline.title")}
            />

            <ol className="relative mt-8 pl-6 md:pl-0">
              <div
                className="absolute left-1.5 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-0.5"
                style={{ backgroundColor: T.grey1 }}
                aria-hidden="true"
              />

              {timelineIdx.map((index) => (
                <li
                  key={index}
                  className={`flex mb-8 last:mb-0 relative flex-col md:flex-row ${
                    index % 2 === 0 ? "" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="flex-1 md:pr-10 md:pl-0 pl-6">
                    <Column className="p-5 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className="inline-block px-2 py-0.5 text-[10px] font-bold rounded-xs uppercase tracking-wider"
                          style={{
                            backgroundColor: "#FFF3CD",
                            color: "#7A4800",
                          }}
                        >
                          {t(`introduction.evolutionTimeline.items.${index}.year`)}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold transition-colors group-hover:text-blue-700" style={{ color: "var(--dbim-text,#150202)" }}>
                        {t(`introduction.evolutionTimeline.items.${index}.title`)}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                        {t(`introduction.evolutionTimeline.items.${index}.description`)}
                      </p>
                    </Column>
                  </div>

                  <div
                    className="absolute -left-1 md:left-1/2 md:-translate-x-1/2 top-4 w-5 h-5 rounded-full border-4 border-white flex items-center justify-center shadow-sm z-10"
                    style={{ backgroundColor: T.primary }}
                    aria-hidden="true"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>
                  <div className="flex-1 hidden md:block" />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: STATUTORY EVOLUTION (Legal Framework) ── */}
      <section
        id="statutory"
        className="w-full py-14 border-b px-4 sm:px-6 lg:px-8 bg-white"
        aria-labelledby="statutory-heading"
      >
        <div className="max-w-7xl mx-auto px-0 lg:px-10 relative z-10">
          <SectionHeader
            id="statutory-heading"
            eyebrow={t("introduction.statutoryEvolution.eyebrow")}
            title={t("introduction.statutoryEvolution.title")}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch mt-6">
            {statutoryIdx.map((index) => {
              const tint = TINTS[index % TINTS.length];
              const Icon = statutoryIcons[index % statutoryIcons.length];
              return (
                <Column key={index} className="p-5 hover:shadow-md transition-shadow justify-between min-h-[170px]">
                  <div>
                    <IconChip Icon={Icon} bg={tint.bg} fg={tint.fg} />
                    <h4 className="text-sm font-bold transition-colors mt-4 mb-1" style={{ color: "var(--dbim-text,#150202)" }}>
                      {t(`introduction.statutoryEvolution.items.${index}.title`)}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed line-clamp-4">
                      {t(`introduction.statutoryEvolution.items.${index}.description`)}
                    </p>
                  </div>
                </Column>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: ADMINISTRATION ── */}
      <section
        id="administration"
        className="w-full py-14 border-b px-4 sm:px-6 lg:px-8 bg-white"
        aria-labelledby="admin-heading"
      >
        <div className="max-w-7xl mx-auto px-0 lg:px-10 relative z-10">
          <SectionHeader
            id="admin-heading"
            eyebrow={t("introduction.administration.eyebrow")}
            title={t("introduction.administration.title")}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch mt-6">
            {adminIdx.map((index) => {
              const tint = TINTS[index % TINTS.length];
              const Icon = adminIcons[index % adminIcons.length];
              return (
                <Column
                  key={index}
                  className="p-5 hover:shadow-md transition-all border-l-4"
                  style={{ borderLeftColor: tint.fg }}
                >
                  <div className="flex items-start gap-4">
                    <IconChip Icon={Icon} bg={tint.bg} fg={tint.fg} />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold transition-colors mb-1" style={{ color: "var(--dbim-text,#150202)" }}>
                        {t(`introduction.administration.items.${index}.title`)}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                        {t(`introduction.administration.items.${index}.description`)}
                      </p>
                    </div>
                  </div>
                </Column>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 6: KEY TAKEAWAYS ── */}
      <section
        id="takeaways"
        className="w-full py-14 border-b px-4 sm:px-6 lg:px-8 bg-white"
        aria-labelledby="takeaways-heading"
      >
        <div className="max-w-7xl mx-auto px-0 lg:px-10 relative z-10">
          <SectionHeader
            id="takeaways-heading"
            eyebrow={t("introduction.keyTakeaways.eyebrow")}
            title={t("introduction.keyTakeaways.title")}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch mt-6">
            {takeawayIdx.map((key, i) => {
              const tint = TINTS[i % TINTS.length];
              const Icon = takeawayIcons[i % takeawayIcons.length];
              return (
                <Column key={key} className="group p-5 border transition-all hover:border-[#18478F] hover:bg-[#EBF2FF]">
                  <div className="flex items-start justify-between gap-3">
                    <IconChip Icon={Icon} bg={tint.bg} fg={tint.fg} />
                    <ChevronRight
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-gray-400 group-hover:text-blue-700 transition-transform transform group-hover:translate-x-0.5 mt-1"
                    />
                  </div>
                  <h4 className="text-sm font-bold transition-colors mt-4 mb-1 group-hover:text-blue-700" style={{ color: "var(--dbim-text,#150202)" }}>
                    {t(`introduction.keyTakeaways.items.${key}.title`)}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    {t(`introduction.keyTakeaways.items.${key}.description`)}
                  </p>
                </Column>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 7: BOTTOM CALL TO ACTION (CTA) ── */}
      <section 
        className="w-full py-16 px-4 sm:px-6 lg:px-8 border-t text-center" 
        style={{ backgroundColor: T.primaryLt, borderColor: T.border }}
        aria-label="Explore and Action Footer"
      >
        <div className="max-w-4xl mx-auto">
          <h3 
            className="text-2xl md:text-3xl font-bold tracking-tight mb-2" 
            style={{ color: T.primaryDk, fontFamily: "var(--font-heading)" }}
          >
            {t("introduction.cta.title")}
          </h3>
          <p className="text-sm md:text-base text-gray-600 mb-8 max-w-xl mx-auto">
            {t("introduction.cta.subtitle")}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/schemes"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 font-semibold text-sm text-white shadow-sm transition-colors hover:opacity-90 focus-visible:outline focus-visible:outline-2"
              style={{ backgroundColor: T.primary, borderRadius: T.radiusBtn, transform: "none", outlineColor: T.focus }}
            >
              {t("introduction.cta.exploreSchemes")}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>

            <Link
              href="/dashboard"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 font-semibold text-sm text-white shadow-sm transition-colors hover:opacity-90 focus-visible:outline focus-visible:outline-2"
              style={{ backgroundColor: T.success, borderRadius: T.radiusBtn, transform: "none", outlineColor: T.focus }}
            >
              {t("introduction.cta.viewDashboard")}
            </Link>

            <Link
              href="/resources"
              className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 font-semibold text-sm bg-white border transition-colors hover:bg-gray-50 focus-visible:outline focus-visible:outline-2"
              style={{ color: T.key, borderColor: T.border, borderRadius: T.radiusBtn, outlineColor: T.focus }}
            >
              {t("introduction.cta.browseResources")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}