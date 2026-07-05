// @ts-nocheck
"use client"

/*
 * ResourcesQuickAccess.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * DBIM v3 + GIGW 3.0 compliant "Resources & Quick Access" section.
 *
 * Layout (exact match to reference image):
 *   Section header: eyebrow + H2 + subtitle + decorative illustration (top-right)
 *   Three equal columns:
 *     Col 1 — Recent Documents   (horizontal card carousel + dots)
 *     Col 2 — Explore by User Persona (3×2 persona grid)
 *     Col 3 — Important Links    (plain list rows with icons + chevrons)
 *
 * Tokens from globals.css:
 *   Primary:   #18478F  (var(--dbim-blue-500))
 *   Key:       #0A2240  (var(--dbim-blue-900))
 *   Saffron:   #F06200  (var(--dbim-saffron))
 *   Focus:     #FFC107  (var(--dbim-warning))
 *   Text:      #150202  (var(--dbim-text))
 *   Grey-1:    #C6C6C6  (var(--dbim-grey-1))
 *   Grey-3:    #606060  (var(--dbim-grey-3))
 *   Linen:     #EBEAEA  (var(--dbim-linen))
 *   Blue-50:   #EBF2FF  (var(--dbim-blue-50))
 * ─────────────────────────────────────────────────────────────────────────
 */

import * as React from "react"
import Link from "next/link"
import {
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  Download,
  FileText,
  BookOpen,
  Scale,
  Newspaper,
  Users,
  Radio,
  Building2,
  Truck,
  GraduationCap,
  Tv2,
  LayoutDashboard,
  FilePlus2,
  MessageSquareWarning,
  ShieldAlert,
  Sparkles,
  FileSearch,
  Map,
  Wifi,
} from "lucide-react"

/* ══════════════════════════════════════════════════════════════════════
   DESIGN TOKENS — fully compliant with DBIM v3.0 & GIGW 3.0
   ══════════════════════════════════════════════════════════════════════ */
const T = {
  primary:    "#18478F",
  primaryDk:  "#103060",
  primaryLt:  "#EBF2FF",
  key:        "#0A2240",
  saffron:    "#F06200",
  focus:      "#FFC107",
  text:       "#150202",
  grey3:      "#606060",
  grey2:      "#8E8E8E",
  grey1:      "#C6C6C6",
  linen:      "#EBEAEA",
  white:      "#FFFFFF",
  border:     "#E4E7EC",
  success:    "#198754",
  successLt:  "#D4EDD9",
  radiusCard:  6, // DBIM Standard max 6px for cards/containers
  radiusBtn:   4, // DBIM Standard exactly 4px for buttons/controls
}

/* ══════════════════════════════════════════════════════════════════════
   DATA — RECENT DOCUMENTS
   ══════════════════════════════════════════════════════════════════════ */
type DocCard = {
  id:       string
  Icon:     React.FC<{ size?: number; style?: React.CSSProperties }>
  iconBg:   string
  iconColor: string
  category: string
  title:    string
  excerpt:  string
  fileMeta: string
  href:     string
}

const DOCS: DocCard[] = [
  {
    id:       "orders",
    Icon:     FileText,
    iconBg:   "#EBF2FF",
    iconColor: "#18478F",
    category: "Orders & Notices",
    title:    "Revised work distribution amongst Group / HAG level officers in MeitY & Link…",
    excerpt:  "Revised work distribution amongst Group / HAG level officers in MeitY & Link…",
    fileMeta: "PDF · 245 KB",
    href:     "https://usof.gov.in/en/orders-notices",
  },
  {
    id:       "guidelines",
    Icon:     BookOpen,
    iconBg:   "#E2F6E9",
    iconColor: "#198754",
    category: "Guidelines",
    title:    "Annexure DPR Template World Bank Assisted projects",
    excerpt:  "Annexure DPR Template World Bank Assisted projects",
    fileMeta: "PDF · 1.2 MB",
    href:     "https://usof.gov.in/en/guidelines",
  },
  {
    id:       "acts",
    Icon:     Scale,
    iconBg:   "#F3EEFF",
    iconColor: "#7C3AED",
    category: "Acts & Policies",
    title:    "Draft Digital Personal Data Protection Rules, 2025",
    excerpt:  "Draft Digital Personal Data Protection Rules, 2025",
    fileMeta: "PDF · 568 KB",
    href:     "https://usof.gov.in/en/act-rules",
  },
  {
    id:       "press",
    Icon:     Newspaper,
    iconBg:   "#FFF4E5",
    iconColor: "#D97706",
    category: "Press Release",
    title:    "Department of Telecommunications (DoT) Opens Online…",
    excerpt:  "Department of Telecommunications (DoT) Opens Online…",
    fileMeta: "PDF · 312 KB",
    href:     "https://usof.gov.in/en/press-releases",
  },
  {
    id:       "annual",
    Icon:     FileSearch,
    iconBg:   "#EBF2FF",
    iconColor: "#18478F",
    category: "Annual Report",
    title:    "Annual Report 2025–26 — Digital Bharat Nidhi",
    excerpt:  "Annual Report 2025–26 — Digital Bharat Nidhi",
    fileMeta: "PDF · 2.4 MB",
    href:     "https://usof.gov.in/en/annual-reports",
  },
]

/* ══════════════════════════════════════════════════════════════════════
   DATA — EXPLORE BY USER PERSONA (3 × 2 grid)
   ══════════════════════════════════════════════════════════════════════ */
type Persona = {
  Icon:     React.FC<{ size?: number; style?: React.CSSProperties }>
  iconBg:   string
  iconColor: string
  label:    string
  sub:      string
  href:     string
}

const PERSONAS: Persona[] = [
  {
    Icon:      Users,
    iconBg:    "#EBF2FF",
    iconColor: "#18478F",
    label:     "Citizens",
    sub:       "Schemes, Coverage, FAQs, Grievances",
    href:      "https://usof.gov.in/en/home",
  },
  {
    Icon:      Wifi,
    iconBg:    "#E2F6E9",
    iconColor: "#198754",
    label:     "Telecom Service Providers",
    sub:       "Projects, Tenders, Guidelines",
    href:      "https://usof.gov.in/en/tenders",
  },
  {
    Icon:      Building2,
    iconBg:    "#EBF2FF",
    iconColor: "#18478F",
    label:     "Government Officials",
    sub:       "Dashboards, Reports, Monitoring",
    href:      "https://usof.gov.in/en/usof-dashboard",
  },
  {
    Icon:      Truck,
    iconBg:    "#FFF4E5",
    iconColor: "#D97706",
    label:     "Vendors / Contractors",
    sub:       "Procurement, RFQs, Downloads",
    href:      "https://usof.gov.in/en/tenders",
  },
  {
    Icon:      GraduationCap,
    iconBg:    "#F3EEFF",
    iconColor: "#7C3AED",
    label:     "Researchers / Academia",
    sub:       "Publications, Data, TTDF",
    href:      "https://ttdf.usof.gov.in/",
  },
  {
    Icon:      Tv2,
    iconBg:    "#FFE5E5",
    iconColor: "#DC2626",
    label:     "Media",
    sub:       "Press Releases, News, Events",
    href:      "https://usof.gov.in/en/press-releases",
  },
]

/* ══════════════════════════════════════════════════════════════════════
   DATA — IMPORTANT LINKS
   ══════════════════════════════════════════════════════════════════════ */
type ImportantLink = {
  Icon:     React.FC<{ size?: number; style?: React.CSSProperties }>
  iconBg:   string
  iconColor: string
  label:    string
  href:     string
}

const LINKS: ImportantLink[] = [
  {
    Icon:      LayoutDashboard,
    iconBg:    "#EBF2FF",
    iconColor: "#18478F",
    label:     "MeitY Dashboard",
    href:      "https://dashboard.meity.gov.in/",
  },
  {
    Icon:      FilePlus2,
    iconBg:    "#E2F6E9",
    iconColor: "#198754",
    label:     "Interested in Applying for Tender?",
    href:      "https://usof.gov.in/en/tenders",
  },
  {
    Icon:      MessageSquareWarning,
    iconBg:    "#FFF4E5",
    iconColor: "#D97706",
    label:     "Public Grievances",
    href:      "https://pgportal.gov.in/",
  },
  {
    Icon:      ShieldAlert,
    iconBg:    "#FFE5E5",
    iconColor: "#DC2626",
    label:     "Section 69A of IT Act",
    href:      "https://usof.gov.in/en/act-rules",
  },
  {
    Icon:      Sparkles,
    iconBg:    "#F3EEFF",
    iconColor: "#7C3AED",
    label:     "Explore What's New",
    href:      "https://usof.gov.in/en/home",
  },
  {
    Icon:      FileSearch,
    iconBg:    "#EBF2FF",
    iconColor: "#18478F",
    label:     "RTI Online",
    href:      "https://rtionline.gov.in/",
  },
  {
    Icon:      Map,
    iconBg:    "#E2F6E9",
    iconColor: "#198754",
    label:     "Sitemap",
    href:      "https://usof.gov.in/en/sitemap",
  },
]

/* ══════════════════════════════════════════════════════════════════════
   SUB-COMPONENTS
   ══════════════════════════════════════════════════════════════════════ */

/** Column wrapper — white bg, 1px border, compliant 6px radius, matching padding */
function Column({
  children,
  className = "",
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={`flex flex-col ${className}`}
      style={{
        background:   T.white,
        border:       `1px solid ${T.border}`,
        borderRadius: T.radiusCard,
        overflow:     "hidden",
      }}
    >
      {children}
    </div>
  )
}

/** Column header: icon + title + "View All →" on same row */
function ColHeader({
  Icon,
  iconBg,
  iconColor,
  title,
  subtitle,
  viewAllHref,
  viewAllLabel = "View All",
}: {
  Icon:         React.FC<{ size?: number; style?: React.CSSProperties }>
  iconBg:       string
  iconColor:    string
  title:        string
  subtitle:     string
  viewAllHref:  string
  viewAllLabel?: string
}) {
  return (
    <div
      className="px-5 pt-5 pb-4 border-b"
      style={{ borderColor: T.border }}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Icon + Title stacked */}
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 flex items-center justify-center shrink-0"
            style={{ background: iconBg, borderRadius: T.radiusBtn }}
          >
            <Icon size={20} style={{ color: iconColor }} />
          </div>
          <h3
            className="text-[15px] font-bold leading-tight"
            style={{ color: T.key, fontFamily: "var(--font-heading)" }}
          >
            {title}
          </h3>
        </div>

        {/* View All link — right-aligned with compliant focus styles */}
        <Link
          href={viewAllHref}
          aria-label={`${viewAllLabel} for ${title}`}
          className="shrink-0 inline-flex items-center gap-1 text-[12px] font-semibold
                     underline underline-offset-2 transition-opacity hover:opacity-75
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 rounded-sm"
          style={{ color: T.primary, outlineColor: T.focus }}
        >
          {viewAllLabel} <ArrowRight size={13} aria-hidden />
        </Link>
      </div>

      {/* Subtitle */}
      <p
        className="mt-2 text-[12px] leading-relaxed"
        style={{ color: T.grey3 }}
      >
        {subtitle}
      </p>
    </div>
  )
}

/* ── Column 1: Recent Documents carousel ──────────────────────────── */
function RecentDocuments() {
  const [current, setCurrent] = React.useState(0)
  /* Dynamic responsive slice mapping */
  const VISIBLE = 2
  const total   = DOCS.length
  const maxIdx  = total - VISIBLE

  const prev = () => setCurrent((c) => Math.max(0, c - 1))
  const next = () => setCurrent((c) => Math.min(maxIdx, c + 1))

  const visibleDocs = DOCS.slice(current, current + VISIBLE)

  return (
    <Column className="flex-1">
      <ColHeader
        Icon={FileText}
        iconBg="#EBF2FF"
        iconColor={T.primary}
        title="Recent Documents"
        subtitle="Stay updated with the latest orders, guidelines, policies and more."
        viewAllHref="https://usof.gov.in/en/project-documents"
      />

      <div className="flex-1 p-4 flex flex-col gap-4">
        {/* Card row — Optimized grid spacing */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
          {visibleDocs.map((doc) => {
            const DocIcon = doc.Icon
            return (
              <Link
                key={doc.id}
                href={doc.href}
                aria-label={`${doc.category}: ${doc.title}`}
                className="group flex flex-col gap-2 p-3 transition-all min-h-[160px]
                           hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                style={{
                  border:        `1px solid ${T.border}`,
                  borderRadius:  T.radiusCard,
                  background:    T.white,
                  outlineColor:  T.focus,
                }}
              >
                {/* File type icon */}
                <div
                  className="w-10 h-10 flex items-center justify-center"
                  style={{ background: doc.iconBg, borderRadius: T.radiusBtn }}
                >
                  <DocIcon size={18} style={{ color: doc.iconColor }} />
                </div>

                {/* Category label */}
                <p
                  className="text-[11px] font-bold leading-tight group-hover:underline
                             group-hover:underline-offset-1"
                  style={{ color: T.primary }}
                >
                  {doc.category}
                </p>

                {/* Excerpt */}
                <p
                  className="text-[11px] leading-relaxed line-clamp-3 flex-1"
                  style={{ color: T.grey3 }}
                >
                  {doc.excerpt}
                </p>

                {/* File meta + download icon */}
                <div className="flex items-center justify-between pt-1 border-t mt-auto"
                  style={{ borderColor: T.linen }}
                >
                  <span
                    className="text-[10px] font-medium"
                    style={{ color: T.grey2 }}
                  >
                    {doc.fileMeta}
                  </span>
                  <Download
                    size={13}
                    aria-hidden
                    style={{ color: T.primary }}
                    className="opacity-60 group-hover:opacity-100 transition-opacity"
                  />
                </div>
              </Link>
            )
          })}
        </div>

        {/* Carousel controls with compliant exactly 4px/circular border-radius */}
        <div className="flex items-center justify-between mt-auto pt-2">
          {/* Prev / Next arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              disabled={current === 0}
              aria-label="Previous documents"
              className="w-7 h-7 rounded-full border flex items-center justify-center
                         transition-all focus-visible:outline-none focus-visible:ring-2 disabled:opacity-30"
              style={{
                borderColor:  T.grey1,
                color:        T.primary,
                outlineColor: T.focus,
              }}
            >
              <ChevronLeft size={14} aria-hidden />
            </button>
            <button
              onClick={next}
              disabled={current >= maxIdx}
              aria-label="Next documents"
              className="w-7 h-7 rounded-full border flex items-center justify-center
                         transition-all focus-visible:outline-none focus-visible:ring-2 disabled:opacity-30"
              style={{
                borderColor:  T.grey1,
                color:        T.primary,
                outlineColor: T.focus,
              }}
            >
              <ChevronRight size={14} aria-hidden />
            </button>
          </div>

          {/* Dot indicators */}
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Document carousel pages">
            {Array.from({ length: maxIdx + 1 }).map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={current === i}
                aria-label={`Go to page ${i + 1}`}
                onClick={() => setCurrent(i)}
                className="transition-all focus-visible:outline-none focus-visible:ring-2 rounded-full"
                style={{
                  width:       current === i ? 20 : 8,
                  height:      8,
                  borderRadius: 4,
                  background:  current === i ? T.primary : T.grey1,
                  outlineColor: T.focus,
                  border:      "none",
                  padding:     0,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </Column>
  )
}

/* ── Column 2: Explore by User Persona ────────────────────────────── */
function UserPersona() {
  return (
    <Column className="flex-1">
      <ColHeader
        Icon={Users}
        iconBg="#EBF2FF"
        iconColor={T.primary}
        title="Explore by User Persona"
        subtitle="Find information tailored for your role."
        viewAllHref="https://usof.gov.in/en/home"
      />

      {/* 3×2 grid with corrected 6px radius standard */}
      <div className="flex-1 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {PERSONAS.map((p) => {
          const PIcon = p.Icon
          return (
            <Link
              key={p.label}
              href={p.href}
              aria-label={`${p.label} — ${p.sub}`}
              className="group flex items-start gap-3 p-3 border transition-all
                         hover:border-[#18478F] hover:bg-[#EBF2FF]
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
              style={{
                border:       `1px solid ${T.border}`,
                borderRadius: T.radiusCard,
                outlineColor: T.focus,
              }}
            >
              {/* Icon */}
              <div
                className="w-9 h-9 flex items-center justify-center shrink-0"
                style={{ background: p.iconBg, borderRadius: T.radiusBtn }}
              >
                <PIcon size={17} style={{ color: p.iconColor }} />
              </div>

              {/* Text + chevron */}
              <div className="flex-1 min-w-0">
                <p
                  className="text-[12px] font-bold leading-tight group-hover:text-[#18478F]"
                  style={{ color: T.key }}
                >
                  {p.label}
                </p>
                <p
                  className="text-[10.5px] mt-0.5 leading-relaxed line-clamp-2"
                  style={{ color: T.grey3 }}
                >
                  {p.sub}
                </p>
              </div>

              <ChevronRight
                size={13}
                aria-hidden
                className="shrink-0 mt-0.5 opacity-30 group-hover:opacity-80 transition-opacity"
                style={{ color: T.primary }}
              />
            </Link>
          )
        })}
      </div>
    </Column>
  )
}

/* ── Column 3: Important Links ────────────────────────────────────── */
function ImportantLinks() {
  return (
    <Column className="flex-1">
      <ColHeader
        Icon={Radio}
        iconBg="#EBF2FF"
        iconColor={T.primary}
        title="Important Links"
        subtitle="Quick access to important portals and services."
        viewAllHref="https://usof.gov.in/en/home"
      />

      {/* Plain list — rows with left icon + label + chevron */}
      <ul
        role="list"
        aria-label="Important government links"
        className="flex-1 divide-y"
        style={{ borderColor: T.border }}
      >
        {LINKS.map((lnk, idx) => {
          const LIcon = lnk.Icon
          return (
            <li key={idx} style={{ borderColor: T.border }}>
              <Link
                href={lnk.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${lnk.label} (opens in new tab)`}
                className="group flex items-center gap-3 px-5 py-3.5 transition-all
                           hover:bg-[#EBF2FF] border-l-4 border-l-transparent
                           hover:border-l-[#18478F]
                           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset"
                style={{ outlineColor: T.focus }}
              >
                {/* Rounded icon box */}
                <div
                  className="w-8 h-8 flex items-center justify-center shrink-0"
                  style={{ background: lnk.iconBg, borderRadius: T.radiusBtn }}
                >
                  <LIcon size={15} style={{ color: lnk.iconColor }} />
                </div>

                {/* Label */}
                <span
                  className="flex-1 text-[13px] font-medium leading-tight
                             group-hover:text-[#18478F] group-hover:underline
                             group-hover:underline-offset-2"
                  style={{ color: T.key }}
                >
                  {lnk.label}
                </span>

                {/* Chevron */}
                <ChevronRight
                  size={15}
                  aria-hidden
                  className="shrink-0 opacity-30 group-hover:opacity-80 transition-opacity"
                  style={{ color: T.primary }}
                />
              </Link>
            </li>
          )
        })}
      </ul>
    </Column>
  )
}

/* ══════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ══════════════════════════════════════════════════════════════════════ */
export default function ResourcesQuickAccess() {
  return (
    <section
      id="resources-quick-access"
      aria-labelledby="rqa-heading"
      className="w-full py-14 px-4 md:px-8"
      style={{ backgroundColor: T.white }}
    >
      <div className="max-w-7xl mx-auto">

        {/* ── Section Header ─────────────────────────────────────────── */}
        <div className="flex items-start justify-between mb-10 relative">
          {/* Left: heading group */}
          <div className="max-w-xl">
            {/* Eyebrow — Corrected to proper Title Case per Audit standard */}
            <div className="flex items-center gap-2 mb-2">
              <span
                aria-hidden="true"
                className="block w-[3px] h-4 rounded-sm"
                style={{ background: T.saffron }}
              />
              <span
                className="text-[11px] font-bold tracking-widest"
                style={{ color: T.saffron }}
              >
                Services &amp; Information
              </span>
            </div>

            {/* H2 */}
            <h2
              id="rqa-heading"
              className="text-[28px] md:text-[34px] font-bold leading-tight tracking-tight"
              style={{ color: T.key, fontFamily: "var(--font-heading)" }}
            >
              Resources &amp; Quick Access
            </h2>

            {/* Saffron underline — DBIM H2 accent */}
            <div
              aria-hidden="true"
              className="mt-2 mb-3"
              style={{ width: 40, height: 3, background: T.saffron, borderRadius: 1 }}
            />
          </div>

          {/* Right: decorative telecom illustration (inline SVG) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute right-0 top-0 select-none pointer-events-none"
            style={{ width: 220, height: 130, opacity: 0.92 }}
          >
            <svg
              viewBox="0 0 220 130"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              width="220"
              height="130"
            >
              {/* Ground line */}
              <line x1="0" y1="125" x2="220" y2="125" stroke={T.border} strokeWidth="1" />

              {/* Telecom Tower */}
              <line x1="55" y1="20" x2="55" y2="115" stroke="#C7DCFF" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="40" y1="50" x2="70" y2="50" stroke="#C7DCFF" strokeWidth="1.5" />
              <line x1="44" y1="70" x2="66" y2="70" stroke="#C7DCFF" strokeWidth="1.5" />
              <line x1="48" y1="90" x2="62" y2="90" stroke="#C7DCFF" strokeWidth="1.5" />
              <line x1="40" y1="50" x2="48" y2="70" stroke="#C7DCFF" strokeWidth="1" />
              <line x1="70" y1="50" x2="62" y2="70" stroke="#C7DCFF" strokeWidth="1" />
              <line x1="44" y1="70" x2="48" y2="90" stroke="#C7DCFF" strokeWidth="1" />
              <line x1="66" y1="70" x2="62" y2="90" stroke="#C7DCFF" strokeWidth="1" />
              <line x1="48" y1="90" x2="38" y2="115" stroke="#C7DCFF" strokeWidth="1.5" />
              <line x1="62" y1="90" x2="72" y2="115" stroke="#C7DCFF" strokeWidth="1.5" />
              <path d="M 44 28 Q 55 18 66 28" stroke={T.primary} strokeWidth="1.2" fill="none" opacity="0.5" />
              <path d="M 38 22 Q 55 9 72 22" stroke={T.primary} strokeWidth="1" fill="none" opacity="0.3" />
              <circle cx="55" cy="20" r="3" fill={T.primary} opacity="0.7" />

              {/* Satellite Dish */}
              <line x1="148" y1="75" x2="148" y2="118" stroke="#C7DCFF" strokeWidth="2" strokeLinecap="round" />
              <line x1="148" y1="80" x2="135" y2="68" stroke="#C7DCFF" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 122 58 Q 132 48 145 55 Q 148 64 140 72 Z" fill="#C7DCFF" stroke="#94BBFF" strokeWidth="1" opacity="0.8" />
              <path d="M 126 62 Q 133 55 142 59" stroke={T.white} strokeWidth="0.8" fill="none" opacity="0.6" />
              <circle cx="118" cy="54" r="2.5" fill={T.primary} opacity="0.5" />

              {/* Globe with WiFi */}
              <circle cx="190" cy="35" r="22" fill="#EBF2FF" stroke="#C7DCFF" strokeWidth="1.5" />
              <path d="M 190 13 Q 202 35 190 57" stroke="#94BBFF" strokeWidth="0.8" fill="none" />
              <path d="M 190 13 Q 178 35 190 57" stroke="#94BBFF" strokeWidth="0.8" fill="none" />
              <line x1="168.5" y1="29" x2="211.5" y2="29" stroke="#94BBFF" strokeWidth="0.7" />
              <line x1="168.5" y1="41" x2="211.5" y2="41" stroke="#94BBFF" strokeWidth="0.7" />
              <path d="M 179 33 Q 190 23 201 33" stroke={T.primary} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7" />
              <path d="M 183 37 Q 190 30 197 37" stroke={T.primary} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.85" />
              <circle cx="190" cy="41" r="2.2" fill={T.primary} />

              {/* Dash connections */}
              <line x1="72" y1="60" x2="120" y2="60" stroke="#C7DCFF" strokeWidth="1" strokeDasharray="4 3" />
              <line x1="148" y1="58" x2="168" y2="40" stroke="#C7DCFF" strokeWidth="1" strokeDasharray="4 3" />

              {/* Buildings */}
              <rect x="90" y="95" width="12" height="22" rx="1" fill="#EBF2FF" stroke="#C7DCFF" strokeWidth="1" />
              <rect x="105" y="103" width="10" height="14" rx="1" fill="#EBF2FF" stroke="#C7DCFF" strokeWidth="1" />
              <rect x="118" y="100" width="9" height="17" rx="1" fill="#EBF2FF" stroke="#C7DCFF" strokeWidth="1" />
            </svg>
          </div>
        </div>

        {/* ── Three-Column Grid ───────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          <RecentDocuments />
          <UserPersona />
          <ImportantLinks />
        </div>

      </div>
    </section>
  )
}