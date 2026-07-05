// @ts-nocheck
"use client"

/*
 * DashboardGridSection.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * GIGW 3.0 compliant interactive triple-column grid layout dashboard.
 * DBN Guidelines color palette applied.
 * ─────────────────────────────────────────────────────────────────────────
 */

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import {
    FileText,
    Users,
    Link2,
    Download,
    ChevronLeft,
    ChevronRight,
    ArrowRight,
    ExternalLink,
    FolderOpen,
    Dock
} from "lucide-react"

/* ─── Types & Interfaces ─── */
interface DocumentItem {
    title: string
    subtitle: string
    size: string
    iconColor: string
    bgColor: string
}

interface PersonaItem {
    id: string
    label: string
    description: string
    step: string
    theme: "blue" | "green" | "amber"
    avatarImage: string  // Changed from avatarPlaceholder
    avatarAlt: string    // Added for accessibility
}

interface ImportantLinkItem {
    title: string
    subtitle: string
    logoText: string
    logoBg: string
    logoColor: string
    href: string
    logoType?: 'text' | 'image'
    logoSrc?: string
}

/* ─── Static Data Structures ─── */
const DOCUMENTS: DocumentItem[] = [
    { title: "Annual Report 2024–25", subtitle: "Ministry of Communications", size: "8.4 MB", iconColor: "#18478F", bgColor: "#EBF2FF" },
    { title: "Operational Guidelines", subtitle: "DBN Scheme Guidelines", size: "2.6 MB", iconColor: "#2E7D32", bgColor: "#E8F5E9" },
    { title: "Notifications", subtitle: "Latest Government Notifications", size: "1.2 MB", iconColor: "#18478F", bgColor: "#EBF2FF" },
    { title: "Acts & Rules", subtitle: "Relevant Acts and Rules", size: "1.8 MB", iconColor: "#F57C00", bgColor: "#FFF3E0" },
    { title: "Tenders", subtitle: "Latest Tender Documents", size: "3.1 MB", iconColor: "#18478F", bgColor: "#EBF2FF" },
]

const PERSONAS: PersonaItem[] = [
    {
        id: "researcher",
        label: "For Researcher",
        description: "Access data, reports, publications and insights for research and analysis.",
        step: "01 / 03",
        theme: "blue",
        avatarImage: "/researcher.png",  // Your researcher image
        avatarAlt: "Researcher"
    },
    {
        id: "citizen",
        label: "For Citizen",
        description: "Information and services for general public",
        step: "02 / 03",
        theme: "green",
        avatarImage: "/citizen.png",      // Your citizen image
        avatarAlt: "Citizen"
    },
    {
        id: "state-gov",
        label: "For State Government",
        description: "Resources and services for state government officials",
        step: "03 / 03",
        theme: "amber",
        avatarImage: "/state_govt.png",    // Your state government image
        avatarAlt: "State Government Official"
    }
]

const IMPORTANT_LINKS: ImportantLinkItem[] = [
    {
        title: "Digital India", subtitle: "Power To Empower", logoText: "DI", logoBg: "#EBF2FF", logoColor: "#18478F", href: "#", logoType: 'image',
        logoSrc: '/digital.svg'
    },
    { title: "Telecom Technology Development Fund (TTDF)", subtitle: "Funding R&D in Telecom", logoText: "TTDF", logoBg: "#E8F5E9", logoColor: "#2E7D32", href: "#", logoType: 'text' },
    {
        title: "Sanchar Saathi", subtitle: "Citizen centric services", logoText: "SS", logoBg: "#EBF2FF", logoColor: "#18478F", href: "#", logoType: 'image',
        logoSrc: '/sanchar_sathi.jpg'
    },
    {
        title: "Department of Telecommunications (DoT)", subtitle: "Government of India", logoText: "DoT", logoBg: "#EBF2FF", logoColor: "#103D7A", href: "#", logoType: 'image',
        logoSrc: '/logo.png'
    },
    { title: "Ministry of Electronics & Information Technology", subtitle: "Government of India", logoText: "MeitY", logoBg: "#EBF2FF", logoColor: "#000", href: "#", logoType: 'text' },
    {
        title: "PM Gati Shakti", subtitle: "National Master Plan", logoText: "PMGS", logoBg: "#FFF3E0", logoColor: "#F57C00", href: "#", logoType: 'image',
        logoSrc: '/pm_gati.png'
    },
]

export default function DashboardGridSection() {
    const [activePersonaIdx, setActivePersonaIdx] = React.useState(0)

    const handlePrevPersona = () => {
        setActivePersonaIdx((prev) => (prev === 0 ? PERSONAS.length - 1 : prev - 1))
    }

    const handleNextPersona = () => {
        setActivePersonaIdx((prev) => (prev === PERSONAS.length - 1 ? 0 : prev + 1))
    }

    const featuredPersona = PERSONAS[activePersonaIdx]

    return (
        <section className="w-full bg-[#F8FAFC] py-8 px-4 sm:px-6 lg:px-8" aria-label="Information Hub Dashboard">
            <div className="max-w-7xl mx-auto px-0 lg:px-10 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">

                    {/* ════════════════ COLUMN 1: RECENT DOCUMENTS ════════════════ */}
                    <div className="bg-white border border-[#D9E4F5] rounded-2xl p-5 flex flex-col justify-between shadow-xs">
                        <div>
                            {/* Header Grid Layout */}
                            <div className="flex items-center justify-between border-b border-[#D9E4F5] pb-3 mb-4">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-9 h-9 rounded-full bg-[#EBF2FF] flex items-center justify-center text-[#18478F]">
                                        <Dock size={18} strokeWidth={2.5} />
                                    </div>
                                    <h3 className="text-[15px] font-bold text-[#18478F]">Recent Documents</h3>
                                </div>
                                <Link href="#" className="text-xs font-bold text-[#18478F] hover:underline flex items-center gap-0.5">
                                    View All <ArrowRight size={13} />
                                </Link>
                            </div>

                            {/* Stacked Rows Container */}
                            <div className="space-y-3">
                                {DOCUMENTS.map((doc, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-center justify-between p-2.5 rounded-xl border border-[#D9E4F5] hover:bg-[#EBF2FF]/30 transition-colors group"
                                    >
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div
                                                className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                                                style={{ backgroundColor: doc.bgColor, color: doc.iconColor }}
                                            >
                                                <FileText size={20} strokeWidth={2} />
                                            </div>
                                            <div className="min-w-0">
                                                <h4 className="text-xs font-bold text-[#1F2937] truncate group-hover:text-[#18478F] transition-colors">
                                                    {doc.title}
                                                </h4>
                                                <p className="text-[11px] text-[#1F2937]/60 truncate mt-0.5">{doc.subtitle}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 shrink-0 ml-2">
                                            <div className="text-right">
                                                <span className="block text-[10px] text-[#1F2937]/50 font-medium">{doc.size}</span>
                                            </div>
                                            <button
                                                className="w-7 h-7 rounded-lg bg-[#EBF2FF] flex items-center justify-center text-[#18478F] hover:bg-[#18478F] hover:text-white transition-colors"
                                                aria-label={`Download ${doc.title}`}
                                            >
                                                <Download size={13} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Bottom Panel Button Action */}
                        <div className="mt-5">
                            <Link
                                href="#"
                                className="w-full bg-[#EBF2FF] text-[#18478F] text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#D9E4F5] transition-colors"
                            >
                                <FolderOpen size={14} />
                                Browse All Documents
                                <ArrowRight size={13} />
                            </Link>
                        </div>
                    </div>

                    {/* ════════════════ COLUMN 2: EXPLORE USER PERSONAS ════════════════ */}
                    <div className="bg-white border border-[#D9E4F5] rounded-2xl p-5 flex flex-col justify-between shadow-xs">
                        <div>
                            {/* Header Segment Frame */}
                            <div className="flex items-center justify-between border-b border-[#D9E4F5] pb-3 mb-4">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-9 h-9 rounded-full bg-[#EBF2FF] flex items-center justify-center text-[#18478F]">
                                        <Users size={18} strokeWidth={2.5} />
                                    </div>
                                    <h3 className="text-[15px] font-bold text-[#18478F]">Explore User Personas</h3>
                                </div>
                                <Link href="#" className="text-xs font-bold text-[#18478F] hover:underline flex items-center gap-0.5">
                                    View All <ArrowRight size={13} />
                                </Link>
                            </div>

                            {/* Main Expanded Active Carousel Slide */}
                            <div className="bg-[#EBF2FF] rounded-2xl p-4 relative border border-[#D9E4F5]/50 flex flex-col items-center text-center min-h-[195px] justify-center">
                                <span className="absolute top-3 right-3 text-[10px] font-bold text-[#18478F] bg-white/80 px-2 py-0.5 rounded-full shadow-xs">
                                    {featuredPersona.step}
                                </span>

                                {/* Left/Right Absolute Arrows */}
                                <button
                                    onClick={handlePrevPersona}
                                    className="absolute left-2 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-xs text-[#1F2937] hover:text-[#18478F] outline-none"
                                    aria-label="Previous Persona"
                                >
                                    <ChevronLeft size={16} />
                                </button>
                                <button
                                    onClick={handleNextPersona}
                                    className="absolute right-2 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-xs text-[#1F2937] hover:text-[#18478F] outline-none"
                                    aria-label="Next Persona"
                                >
                                    <ChevronRight size={16} />
                                </button>

                                {/* Persona Image Circle - Now using Next.js Image */}
                                <div className="w-16 h-16 rounded-full bg-white overflow-hidden border-2 border-white shadow-inner mb-3">
                                    <Image
                                        src={featuredPersona.avatarImage}
                                        alt={featuredPersona.avatarAlt}
                                        width={64}
                                        height={64}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <h4 className="text-sm font-black text-[#18478F]">{featuredPersona.label}</h4>
                                <p className="text-[11px] text-[#1F2937]/70 leading-relaxed max-w-[200px] mt-1">
                                    {featuredPersona.description}
                                </p>

                                {/* Slider Position Dots Indicator Component Frame */}
                                <div className="flex gap-1 mt-3">
                                    {PERSONAS.map((_, dotIdx) => (
                                        <span
                                            key={dotIdx}
                                            className={`h-1.5 rounded-full transition-all duration-200 ${activePersonaIdx === dotIdx ? "w-4 bg-[#18478F]" : "w-1.5 bg-[#18478F]/30"}`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Stacked Secondary Inline Static View items matching layout format */}
                            <div className="mt-3 space-y-2">
                                {PERSONAS.filter((_, pIdx) => pIdx !== activePersonaIdx).map((persona, rowIdx) => (
                                    <div
                                        key={rowIdx}
                                        onClick={() => setActivePersonaIdx(PERSONAS.findIndex(p => p.id === persona.id))}
                                        className={`flex items-center justify-between p-2.5 rounded-xl border border-[#D9E4F5] cursor-pointer transition-all hover:translate-x-0.5 ${persona.theme === "green" ? "bg-[#E8F5E9] hover:bg-[#C8E6C9]" :
                                            persona.theme === "amber" ? "bg-[#FFF3E0] hover:bg-[#FFE0B2]" :
                                                "bg-[#EBF2FF] hover:bg-[#D9E4F5]"
                                            }`}
                                    >
                                        <div className="flex items-center gap-3 min-w-0">
                                            {/* Small Persona Image Circle */}
                                            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-xs shrink-0 overflow-hidden border border-white/50">
                                                <Image
                                                    src={featuredPersona.avatarImage}
                                                    alt={featuredPersona.avatarAlt}
                                                    width={64}
                                                    height={64}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="min-w-0">
                                                <h5 className={`text-xs font-bold ${persona.theme === "green" ? "text-[#2E7D32]" :
                                                    persona.theme === "amber" ? "text-[#F57C00]" :
                                                        "text-[#18478F]"
                                                    }`}>
                                                    {persona.label}
                                                </h5>
                                                <p className="text-[10px] text-[#1F2937]/50 truncate mt-0.5">{persona.description}</p>
                                            </div>
                                        </div>
                                        <span className="text-[9px] font-bold px-1.5 py-0.5 bg-white rounded-md text-[#1F2937]/40 shrink-0 ml-2">
                                            {persona.step}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Bottom Panel Actions Bar */}
                        <div className="mt-5">
                            <button className="w-full bg-[#EBF2FF] text-[#18478F] text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#D9E4F5] transition-colors">
                                <Users size={14} />
                                View All User Personas
                                <ArrowRight size={13} />
                            </button>
                        </div>
                    </div>

                    {/* ════════════════ COLUMN 3: IMPORTANT LINKS ════════════════ */}
                    <div className="bg-white border border-[#D9E4F5] rounded-2xl p-5 flex flex-col justify-between shadow-xs">
                        <div>
                            {/* Header Frame Row */}
                            <div className="flex items-center justify-between border-b border-[#D9E4F5] pb-3 mb-4">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-9 h-9 rounded-full bg-[#EBF2FF] flex items-center justify-center text-[#18478F]">
                                        <Link2 size={18} strokeWidth={2.5} />
                                    </div>
                                    <h3 className="text-[15px] font-bold text-[#18478F]">Important Links</h3>
                                </div>
                                <Link href="#" className="text-xs font-bold text-[#18478F] hover:underline flex items-center gap-0.5">
                                    View All <ArrowRight size={13} />
                                </Link>
                            </div>

                            {/* Rows Listing Block Container */}
                            <div className="space-y-2.5">
                                {IMPORTANT_LINKS.map((link, idx) => (
                                    <Link
                                        key={idx}
                                        href={link.href}
                                        className="flex items-center justify-between p-1.5 rounded-xl hover:bg-[#EBF2FF]/30 transition-colors group no-underline"
                                    >
                                        <div className="flex items-center gap-3 min-w-0">
                                            {/* Logo Rendering - Conditional */}
                                            {link.logoType === 'image' && link.logoSrc ? (
                                                // Image Logo
                                                <div
                                                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 overflow-hidden"
                                                    style={{ backgroundColor: link.logoBg }}
                                                >
                                                    <img
                                                        src={link.logoSrc}
                                                        alt={link.title}
                                                        className="w-6 h-6 object-contain"
                                                    />
                                                </div>
                                            ) : (
                                                // Text Logo (default)
                                                <div
                                                    className="w-8 h-8 rounded-full flex items-center justify-center text-[9px] font-black shrink-0 tracking-tighter"
                                                    style={{ backgroundColor: link.logoBg, color: link.logoColor }}
                                                >
                                                    {link.logoText}
                                                </div>
                                            )}

                                            <div className="min-w-0">
                                                <h4 className="text-xs font-bold text-[#1F2937] truncate group-hover:text-[#18478F] transition-colors no-underline">
                                                    {link.title}
                                                </h4>
                                                <p className="text-[11px] text-[#1F2937]/50 truncate mt-0.5 no-underline">{link.subtitle}</p>
                                            </div>
                                        </div>

                                        <ExternalLink size={13} className="text-[#1F2937]/30 group-hover:text-[#18478F] transition-colors shrink-0 ml-2" />
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Column 3 Quick Footer Trigger Link Box */}
                        <div className="mt-5">
                            <Link
                                href="#"
                                className="w-full bg-[#EBF2FF] text-[#18478F] text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#D9E4F5] transition-colors no-underline"
                            >
                                <Link2 size={14} />
                                Explore All Links
                                <ArrowRight size={13} />
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}