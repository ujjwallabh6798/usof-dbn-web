// @ts-nocheck
"use client"

/*
 * KeyOfferingsWhatsNew.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * GIGW 3.0 & DBIM Variant v3 compliant interactive component grid framework.
 * Syncs seamlessly with AboutDBN typography and layout token values.
 * ─────────────────────────────────────────────────────────────────────────
 */

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import {
  Wifi,
  FileText,
  Radio,
  ChevronRight,
  ArrowRight,
  ExternalLink,
  Megaphone,
  FileSpreadsheet,
  Building2,
  TowerControl
} from "lucide-react"

/* ─── Static Data Structures matching image_345bbf.png & image_352dbd.png ─── */
type OfferingItem = {
  label: string
  href: string
  desc?: string
  tag?: "Ongoing" | "New" | "Closed"
  iconBg: string
  Icon: React.FC<{ size?: number; className?: string }>
}

type Tab = {
  id: string
  label: string
  Icon: React.FC<{ size?: number }>
  bannerTitle: string
  bannerDesc: string
  bannerHref: string
  items: OfferingItem[]
}

const TABS: Tab[] = [
  {
    id: "schemes",
    label: "Schemes",
    Icon: Wifi,
    bannerTitle: "Explore all our schemes",
    bannerDesc: "Driving rural high speed connectivity across Indian Gram Panchayats.",
    bannerHref: "/schemes/ongoing",
    items: [
      {
        label: "BharatNet — Optical Fibre to Gram Panchayats",
        href: "/schemes/ongoing",
        desc: "2,65,064 GPs with high-speed optical fibre broadband.",
        tag: "Ongoing",
        iconBg: "#E3EFFC",
        Icon: Wifi
      },
      {
        label: "Left Wing Extremism (LWE) Mobile Connectivity",
        href: "/schemes/ongoing",
        desc: "4G towers in 2,554 LWE-affected villages.",
        tag: "Ongoing",
        iconBg: "#E2F6E9",
        Icon: TowerControl
      },
      {
        label: "4G Saturation Project",
        href: "/schemes/ongoing",
        desc: "14,383 mobile towers in uncovered rural areas.",
        tag: "Ongoing",
        iconBg: "#E3EFFC",
        Icon: Wifi
      }
    ]
  },
  {
    id: "tenders",
    label: "Tenders",
    Icon: FileText,
    bannerTitle: "Explore all our active tenders",
    bannerDesc: "Access the latest procurement documentation, expression of interests and RFQs.",
    bannerHref: "/more/tenders",
    items: [
      {
        label: "RFQ — Third Party Audit of BharatNet Pilot",
        href: "/more/tenders",
        desc: "Published: 15 Sep 2025 · Closing: 29 Sep 2025",
        tag: "Closed",
        iconBg: "#F3F4F6",
        Icon: FileText
      },
      {
        label: "Monthly Basis Cab & Taxi Hiring Services",
        href: "/more/tenders",
        desc: "Published: 28 May 2025 · Closing: 13 Jun 2025",
        tag: "Closed",
        iconBg: "#F3F4F6",
        Icon: FileText
      },
      {
        label: "EOI — DBN Extension Services",
        href: "/more/tenders",
        desc: "Published: 29 Jan 2025 · Closing: 17 Mar 2025",
        tag: "Closed",
        iconBg: "#F3F4F6",
        Icon: FileSpreadsheet
      }
    ]
  },
  {
    id: "initiatives",
    label: "Initiatives",
    Icon: Radio,
    bannerTitle: "Explore all our initiatives",
    bannerDesc: "Driving digital inclusion and empowerment across India.",
    bannerHref: "https://usof.gov.in/en/ongoing-schemes",
    items: [
      {
        label: "TTDF — Telecom Technology Development Fund",
        href: "https://ttdf.usof.gov.in/",
        desc: "Funding indigenous R&D in telecom products.",
        tag: "New",
        iconBg: "#E3EFFC",
        Icon: Radio
      },
      {
        label: "Aspirational Districts — Mobile Connectivity",
        href: "https://usof.gov.in/en/ongoing-schemes",
        desc: "3,299 towers installed across aspirational districts.",
        tag: "Ongoing",
        iconBg: "#E2F6E9",
        Icon: TowerControl
      },
      {
        label: "Mission Utkarsh",
        href: "https://usof.gov.in/en/mission-utkarsh",
        desc: "Capacity building and excellence initiative.",
        tag: "New",
        iconBg: "#EBF2FF",
        Icon: Building2
      }
    ]
  }
]

const NEWS = [
  {
    date: "03 Jun 2026",
    category: "Dashboard",
    catBg: "rgba(255, 255, 255, 0.18)",
    catColor: "#FFFFFF",
    title: "BharatNet Update — 2,65,064 Gram Panchayats Connected via OFC",
    href: "https://usof.gov.in/en/usof-dashboard"
  },
  {
    date: "15 Sep 2025",
    category: "Tender",
    catBg: "var(--dbim-saffron, #F06200)",
    catColor: "#FFFFFF",
    title: "RFQ for Third Party Audit of BharatNet Pilot Project — Bihar",
    href: "https://usof.gov.in/en/tenders"
  },
  {
    date: "29 Nov 2023",
    category: "Circular",
    catBg: "rgba(255, 255, 255, 0.18)",
    catColor: "#FFFFFF",
    title: "Amendment of LWE-II Agreement No. 30-164/2018-USOF",
    href: "https://usof.gov.in/en/press-releases"
  },
  {
    date: "15 Sep 2022",
    category: "Press Release",
    catBg: "rgba(255, 255, 255, 0.18)",
    catColor: "#FFFFFF",
    title: "Telecom Sector Reforms — Improving Quality of Services in Rural India",
    href: "https://usof.gov.in/en/press-releases"
  }
]

export default function KeyOfferingsWhatsNew() {
  const [activeTab, setActiveTab] = React.useState("schemes")
  const currentTab = TABS.find((t) => t.id === activeTab)!

  return (
    <section
      className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      aria-label="Key Offerings and What's New Dashboard"
    >
      <div className="max-w-7xl mx-auto px-0 lg:px-10 relative z-10">

        {/* ── Heading Section Frame with Vector Artwork Placement ──────── */}
        <div className="flex items-end justify-between border-b border-gray-100 pb-4 mb-6 relative min-h-[90px]">
          <div className="relative z-10">
            {/* Identity Badge */}
        <div className="flex items-center gap-2 select-none" aria-hidden="true">
              <span className="w-4 h-1 bg-[var(--dbim-saffron,#F06200)] rounded-sm" />
              <span className="text-[var(--dbim-saffron,#F06200)] font-bold text-xs tracking-wider">
                Services &amp; Information
              </span>
            </div>

            {/* Main Heading Linked with Core Design Sync */}
            <h2
              className="text-2xl md:text-3xl font-bold tracking-tight leading-tight mt-1.5"
              style={{ color: "var(--dbim-blue-500)" }}
            >
              Key Offerings &amp; What&apos;s New
            </h2>

            {/* Structural Accent Line */}
            <div className="w-12 h-1 bg-[var(--dbim-saffron,#F06200)] mt-2" />
          </div>  

          {/* Core Embedded Technical Graphics Illustration Layer */}
          <div className="hidden md:block absolute right-0 bottom-0 w-[300px] h-[150px] pointer-events-none select-none z-0 opacity-85">
            <Image
              src="/key_offerings_bg.png"
              alt="Key Offerings Technical Grid Backdrop Illustration"
              fill
              priority
              className="object-contain object-bottom opacity-70"
            />
          </div>

          <div className="relative z-10 pb-1">
            <Link
              href="/schemes/ongoing"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold flex items-center gap-1 transition-colors duration-150 hover:opacity-80"
              style={{ color: "var(--dbim-blue-500)" }}
            >
              View All <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* ── Main Two-Column Structure Split ─────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

          {/* ═══ LEFT INTERACTIVE DATA MATRIX (3 TABS) ═══════════════════ */}
          <div className="lg:col-span-7 flex flex-col border border-gray-200/90 rounded-md bg-white shadow-xs overflow-hidden">

            {/* Segmented Top Header Bar */}
            <div className="flex bg-gray-50/60 border-b border-gray-200" role="tablist">
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id
                const TabIcon = tab.Icon
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center gap-2 min-h-[44px] py-3.5 px-4 text-xs font-bold transition-all border-b-2 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFC107]
                      ${isActive
                        ? "bg-white border-blue-700"
                        : "text-gray-500 border-transparent hover:text-gray-800 hover:bg-gray-100/40"
                      }
                    `}
                    style={{
                      color: isActive ? "var(--dbim-blue-500)" : undefined,
                      borderBottomColor: isActive ? "var(--dbim-blue-500)" : "transparent"
                    }}
                  >
                    <TabIcon size={14} />
                    {tab.label}
                  </button>
                )
              })}
            </div>

            {/* List Row Collection View Frame */}
            <div className="flex-1 flex flex-col justify-between p-2">
              <div className="divide-y divide-gray-100">
                {currentTab.items.map((item, idx) => {
                  const RowIcon = item.Icon
                  return (
                    <Link
                      key={idx}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 p-4 min-h-[44px] rounded-[4px] border border-transparent transition-all hover:bg-slate-50/80 outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        {/* Circular Structural Vector Backdrop */}
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 border border-black/5"
                          style={{ backgroundColor: item.iconBg }}
                        >
                          <RowIcon size={20} style={{ color: "var(--dbim-blue-500)" }} />
                        </div>

                        <div className="min-w-0">
                          <h4
                            className="text-sm font-bold transition-colors line-clamp-1 group-hover:text-blue-700"
                            style={{ color: "var(--dbim-text)" }}
                          >
                            {item.label}
                          </h4>
                          {item.desc && (
                            <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                              {item.desc}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        {item.tag && (
                          <span
                            className="text-[10px] font-bold px-2 py-0.5 rounded-xs uppercase tracking-wider"
                            style={{
                              backgroundColor: item.tag === "Ongoing" ? "#E2F6E9" : "#FFF3CD",
                              color: item.tag === "Ongoing" ? "#1A6B2E" : "#7A4800"
                            }}
                          >
                            {item.tag}
                          </span>
                        )}
                        <ChevronRight size={16} className="text-gray-400 group-hover:text-blue-700 transition-transform transform group-hover:translate-x-0.5" />
                      </div>
                    </Link>
                  )
                })}
              </div>

              {/* ── Bottom Blueprint Banner Unit (Height and Borders Normalized) ── */}
              <div
                className="mt-4 mx-2 mb-2 p-4 rounded-md border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 relative overflow-hidden"
                style={{ backgroundColor: "var(--dbim-blue-50)", borderColor: "rgba(24, 71, 143, 0.08)" }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-[4px] bg-white/80 border border-black/5 flex items-center justify-center shrink-0 shadow-3xs">
                    <Radio size={18} style={{ color: "var(--dbim-blue-500)" }} />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold tracking-wide" style={{ color: "var(--dbim-blue-500)" }}>
                      {currentTab.bannerTitle}
                    </h5>
                    <p className="text-xs mt-0.5 line-clamp-1" style={{ color: "var(--dbim-text)" }}>
                      {currentTab.bannerDesc}
                    </p>
                  </div>
                </div>

                <Link
                  href={currentTab.bannerHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-xs font-bold inline-flex items-center gap-1 min-h-[44px] sm:min-h-0 py-0.5 transition-colors text-blue-700 hover:text-blue-800 outline-none rounded focus-visible:ring-2 focus-visible:ring-[#FFC107]"
                  style={{ color: "var(--dbim-blue-500)" }}
                >
                  <span>View All {currentTab.label}</span>
                  <ArrowRight size={12} />
                </Link>
              </div>

            </div>
          </div>

          {/* ═══ RIGHT PANEL DESIGN FRAME (WHAT'S NEW SIDEBAR) ═══════════════ */}
          <div
            className="lg:col-span-5 rounded-md flex flex-col text-white shadow-xs overflow-hidden border border-blue-800"
            style={{ backgroundColor: "var(--dbim-blue-500, #18478F)" }}
          >
            {/* Heading Matrix Layout */}
            <div className="p-5 py-3 flex items-center justify-between border-b border-white/10 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center border border-white/5">
                  <Megaphone size={16} className="text-amber-300" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/60 block">
                    Latest From DBN
                  </span>
                  <h3 className="text-base font-bold tracking-wide text-white">What&apos;s New</h3>
                </div>
              </div>

              <Link
                href="https://usof.gov.in/en/press-releases"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-white/80 hover:text-white inline-flex items-center gap-1 min-h-[44px] outline-none rounded focus-visible:ring-2 focus-visible:ring-[#FFC107]"
              >
                <span>View All</span>
                <ExternalLink size={12} />
              </Link>
            </div>

            {/* Scroll Contain List View */}
            <ul
              className="
                flex-1 overflow-y-auto max-h-[335px] divide-y divide-white/10 pr-1
                [&::-webkit-scrollbar]:w-2
                [&::-webkit-scrollbar-track]:bg-white/10
                [&::-webkit-scrollbar-thumb]:bg-[#4F8EF7]
                [&::-webkit-scrollbar-thumb]:rounded-full
                [&::-webkit-scrollbar-thumb]:border
                [&::-webkit-scrollbar-thumb]:border-[#18478F]
                hover:[&::-webkit-scrollbar-thumb]:bg-[#60A5FA]
              "
              style={{
                scrollbarWidth: "thin",
                scrollbarColor: "#4F8EF7 rgba(255,255,255,0.1)",
              }}
            >
              {NEWS.map((item, idx) => (
                <li key={idx} className="transition-colors hover:bg-white/5">
                  <Link
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 px-5 py-3 min-h-[44px] group outline-none focus-visible:bg-white/10"
                  >
                    {/* Compact Date Badge left */}
                    <div className="shrink-0 text-center pt-0.5">
                      <span className="block text-sm font-bold tracking-tight text-white">
                        {item.date.split(" ")[0]}
                      </span>
                      <span className="block text-[10px] uppercase text-white/60 tracking-wider font-bold">
                        {item.date.split(" ")[1]}
                      </span>
                    </div>

                    {/* Meta content details context */}
                    <div className="flex-1 min-w-0">
                      <div className="mb-1.5">
                        <span
                          className="text-[9px] font-bold px-1.5 py-0.5 rounded-xs tracking-wide inline-block"
                          style={{ backgroundColor: item.catBg, color: item.catColor }}
                        >
                          {item.category}
                        </span>
                      </div>
                      <p className="text-xs font-medium leading-relaxed text-white/90 group-hover:text-white line-clamp-2">
                        {item.title}
                      </p>
                    </div>

                    <ChevronRight size={14} className="shrink-0 text-white/40 mt-1 transition-transform transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>

            {/* Lower Footbar Quick Navigation Layout */}
            <div className="p-4 bg-black/15 border-t border-white/10 grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-3 text-center sm:text-left text-[11px] font-bold text-white/70 shrink-0">
              <Link href="https://usof.gov.in/en/press-releases" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-white min-h-[44px] sm:min-h-0 inline-flex items-center justify-center rounded outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]">
                Press Releases
              </Link>
              <span className="hidden sm:inline text-white/20 select-none" aria-hidden="true">|</span>
              <Link href="https://usof.gov.in/en/parliament-questions" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-white min-h-[44px] sm:min-h-0 inline-flex items-center justify-center rounded outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]">
                Parliament Q&amp;As
              </Link>
              <span className="hidden sm:inline text-white/20 select-none" aria-hidden="true">|</span>
              <Link href="https://usof.gov.in/en/tenders" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-white min-h-[44px] sm:min-h-0 inline-flex items-center justify-center rounded outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]">
                Tenders
              </Link>
              <span className="hidden sm:inline text-white/20 select-none" aria-hidden="true">|</span>
              <Link href="https://usof.gov.in/en/press-releases" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-white min-h-[44px] sm:min-h-0 inline-flex items-center justify-center rounded outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]">
                Circulars
              </Link>
            </div>

          </div>
        </div>
        </div>
    </section>
  )
}