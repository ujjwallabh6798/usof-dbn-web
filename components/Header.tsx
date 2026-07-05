"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import NextImage from "next/image";
import { Menu, X, ChevronDown, Search, Eye, Volume2 } from "lucide-react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/lib/i18n/i18n.context";
import { useFontSize } from "@/lib/accessibility/FontSizeContext";

const Image = NextImage as any;

export default function Header() {
    const { locale, setLocale, t } = useLanguage();
    const { fontScale, increaseFontSize, decreaseFontSize, resetFontSize } = useFontSize();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null);
    const [hoveredDropdown, setHoveredDropdown] = useState<string | null>(null);
    const [searchOpen, setSearchOpen] = useState(false);
    const searchInputRef = useRef<HTMLInputElement>(null);
    const pathname = usePathname();

    type NavItemKey = "home" | "ministry" | "offerings" | "documents" | "resources" | "connect";

    const getNavItems = () => [
        { key: "home", name: t("header.nav.home"), href: "/" },
        {
            key: "ministry",
            name: t("header.nav.ministry"),
            href: "/about",
            dropdown: true,
            items: [
                { name: t("header.ministryDropdown.introduction"), href: "/about/introduction" },
                { name: t("header.ministryDropdown.knowYourMinister"), href: "/about/minister" },
                { name: t("header.ministryDropdown.whosWho"), href: "/about/whos-who" },
                { name: t("header.ministryDropdown.listOfAdministrators"), href: "/about/administrator" },
            ],
        },
        {
            key: "offerings",
            name: t("header.nav.offerings"),
            href: "/schemes",
            dropdown: true,
            items: [
                { name: t("header.offeringsDropdown.ongoingSchemes"), href: "/schemes/ongoing" },
                { name: t("header.offeringsDropdown.completedProjects"), href: "/schemes/completed" },
                { name: t("header.offeringsDropdown.fundUtilised"), href: "/financials/fund-utilised" },
                { name: t("header.offeringsDropdown.fundDashboard"), href: "/dashboard" },
            ],
        },
        {
            key: "documents",
            name: t("header.nav.documents"),
            href: "/documents",
            dropdown: true,
            items: [
                { name: t("header.documentsDropdown.actRules"), href: "/about/act-rules" },
                { name: t("header.documentsDropdown.rti"), href: "/more/rti" },
                { name: t("header.documentsDropdown.parliamentQuestions"), href: "/more/parliament-questions" },
                { name: t("header.documentsDropdown.faqs"), href: "/more/faqs" },
            ],
        },
        
{
    key: "resources",
    name: t("header.nav.resources"),
    href: "/resources",
    dropdown: true,
    items: [
        { name: t("header.resourcesDropdown.mediaGallery"), href: "/more/gallery" },
        { name: t("header.resourcesDropdown.pressReleases"), href: "/more/press-releases" },
        { name: t("header.resourcesDropdown.dbnMobileApp"), href: "/more/dbn-mobile-application" },
        {
            name: t("header.resourcesDropdown.ttdf"),
            href: "https://ttdf.usof.gov.in/",
        },
        { name: t("header.resourcesDropdown.ekPedMaaKeNaam"), href: "/more/ek-ped-maa-ke-naam" },
        { name: t("header.resourcesDropdown.tenders"), href: "/more/tenders" },
    ],
},
        {
            key: "connect",
            name: t("header.nav.connect"),
            href: "/connect",
            dropdown: true,
            items: [
                { name: t("header.connectDropdown.feedbackPortal"), href: "/more/feedback" },
                { name: t("header.connectDropdown.requestFtth"), href: "https://ruralftth.bsnl.in/BNet/" },
            ],
        },
    ];

    useEffect(() => {
        if (searchOpen && searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, [searchOpen]);

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setSearchOpen(false);
                setMobileMenuOpen(false);
                setHoveredDropdown(null);
            }
        };
        document.addEventListener("keydown", handleKey);
        return () => document.removeEventListener("keydown", handleKey);
    }, []);

    const toggleMobileDropdown = (name: string) =>
        setOpenMobileDropdown((prev) => (prev === name ? null : name));

    // ============================================================
    // ACTIVE STATE FUNCTIONS - PERFECTED
    // ============================================================
    
    // For top-level nav items (Home, etc.)
    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname === href || pathname.startsWith(href + "/");
    };

    // For sub-items in dropdowns
    const isSubItemActive = (href: string) => {
        if (href.startsWith('http')) return false;
        // Exact match OR path starts with href (for nested routes)
        return pathname === href || pathname.startsWith(href + "/");
    };

    // Check if ANY sub-item in a dropdown is active
    const isDropdownActive = (item: any) => {
        if (!item.dropdown || !item.items) return false;
        return item.items.some((sub: any) => isSubItemActive(sub.href));
    };

    const toggleLanguage = () => {
        setLocale(locale === "en" ? "hi" : "en");
    };

    const navItems = getNavItems();

    return (
        <>
            <a href="#main-content" className="skip-link">
                {t("common.skipToMain")}
            </a>

            <header className="w-full sticky top-0 z-50 shadow-md" role="banner">
                {/* Tier 1 — Utility Bar */}
                <div
                    className="bg-[#18478F] text-white border-b border-blue-700/40"
                    style={{ minHeight: "36px" }}
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-[12px] font-semibold tracking-wide">
                            <span className="font-semibold">
                                {locale === "hi" ? "भारत सरकार" : "Government of India"}
                            </span>
                            <span className="opacity-40 select-none" aria-hidden="true">|</span>
                            <span className="font-semibold">
                                {locale === "hi" ? "Government of India" : "भारत सरकार"}
                            </span>
                        </div>

                        <div
                            className="hidden md:flex items-center gap-2 text-[11px]"
                            role="group"
                            aria-label="Accessibility and language controls"
                        >
                            <Link
                                href="/screen-reader"
                                className="flex items-center gap-1 text-blue-100 font-semibold
                                   hover:text-white hover:underline transition
                                   focus-visible:outline-none focus-visible:ring-2
                                   focus-visible:ring-[#FFC107] rounded px-1"
                                aria-label="Screen Reader Access information page"
                            >
                                <Volume2 size={12} aria-hidden="true" />
                                <span>{t("header.screenReaderAccess")}</span>
                            </Link>

                            <span className="opacity-30 select-none" aria-hidden="true">|</span>

                            <div
                                className="flex items-center gap-px"
                                role="group"
                                aria-label="Text size controls"
                            >
                                <button
                                    onClick={decreaseFontSize}
                                    disabled={fontScale <= 0.9}
                                    className="px-1.5 py-0.5 rounded text-[11px] font-bold leading-none
                                     hover:bg-blue-800 transition disabled:opacity-50 disabled:cursor-not-allowed
                                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]"
                                    aria-label="Decrease text size"
                                >
                                    A-
                                </button>
                                <button
                                    onClick={resetFontSize}
                                    className="px-1.5 py-0.5 text-[11px] font-bold leading-none border-x
                                     border-blue-600/60 hover:bg-blue-800 transition
                                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]"
                                    aria-label="Normal text size"
                                >
                                    A
                                </button>
                                <button
                                    onClick={increaseFontSize}
                                    disabled={fontScale >= 1.2}
                                    className="px-1.5 py-0.5 rounded text-[11px] font-bold leading-none
                                     hover:bg-blue-800 transition disabled:opacity-50 disabled:cursor-not-allowed
                                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]"
                                    aria-label="Increase text size"
                                >
                                    A+
                                </button>
                            </div>

                            <span className="opacity-30 select-none" aria-hidden="true">|</span>

                            <button
                                className="p-1 rounded hover:bg-blue-800 transition
                                   focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]"
                                aria-label="Toggle high contrast mode"
                                onClick={() => document.documentElement.classList.toggle("high-contrast")}
                            >
                                <Eye size={12} aria-hidden="true" />
                            </button>

                            <span className="opacity-30 select-none" aria-hidden="true">|</span>

                            <button
                                onClick={toggleLanguage}
                                className="px-1.5 py-0.5 rounded font-bold text-[12px] leading-none
                                   hover:text-[#FFC107] transition
                                   focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]"
                                aria-label={locale === "en" ? "Switch to Hindi language" : "Switch to English language"}
                                lang={locale === "en" ? "hi" : "en"}
                            >
                                {locale === "en" ? "हिन्दी" : "English"}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Tier 2 — Identity Bar */}
                <div className="bg-white border-b border-gray-100">
                    <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-24">
                        <div className="flex items-center gap-4 min-w-0 flex-1">
                            <Link
                                href="/"
                                aria-label="Digital Bharat Nidhi — Go to homepage"
                                className="flex-shrink-0 focus-visible:outline-none focus-visible:ring-2
                                   focus-visible:ring-[#FFC107] rounded"
                            >
                                <div className="relative w-[60px] h-[68px]">
                                    <Image
                                        src="/logo.png"
                                        alt="State Emblem of India — Ashoka Lion Capital, Satyameva Jayate"
                                        fill
                                        priority
                                        className="object-contain"
                                    />
                                </div>
                            </Link>

                            <div className="flex flex-col border-l border-gray-200 pl-4 justify-center min-w-0">
                                <span
                                    className="text-[12px] font-medium tracking-wide leading-none"
                                    style={{ color: "var(--dbim-grey-3)" }}
                                >
                                    {locale === "hi" ? "दूरसंचार विभाग" : "Department of Telecommunications"}
                                </span>

                                <p
                                    className="text-[18px] md:text-[22px] font-bold tracking-tight mt-1.5 leading-tight truncate"
                                    style={{ color: "var(--dbim-blue-500)" }}
                                    aria-label="Digital Bharat Nidhi DBN"
                                >
                                    {locale === "hi" ? "डिजिटल भारत निधि" : "Digital Bharat Nidhi"}{" "}
                                    <span className="text-[15px] md:text-[17px] font-semibold opacity-75">(DBN)</span>
                                </p>

                                <span
                                    className="text-[11px] md:text-[12px] font-medium mt-0.5 leading-snug"
                                    style={{ color: "var(--dbim-grey-2)" }}
                                >
                                    {locale === "hi" ? "संचार मंत्रालय, भारत सरकार" : "Ministry of Communications, Government of India"}
                                </span>
                            </div>
                        </div>

                        <div className="hidden lg:flex items-center gap-5 flex-shrink-0">
                            <div className="relative">
                                <label htmlFor="site-search" className="sr-only">
                                    {locale === "hi" ? "डीबीएन पोर्टल खोजें" : "Search DBN Portal"}
                                </label>
                                <input
                                    id="site-search"
                                    type="search"
                                    placeholder={t("common.search")}
                                    className="w-56 h-9 px-3 pr-9 border border-[#C6C6C6] rounded-lg bg-gray-50/60 outline-none focus:outline-none focus:border-transparent focus:ring-2 focus:ring-[#FFC107] focus:ring-offset-0"
                                />
                                <Search
                                    size={14}
                                    className="absolute right-2.5 top-2.5 pointer-events-none"
                                    style={{ color: "var(--dbim-grey-4)" }}
                                    aria-hidden="true"
                                />
                            </div>

                            <div
                                className="h-9 w-px"
                                style={{ background: "var(--dbim-grey-1)" }}
                                aria-hidden="true"
                            />

                            <div className="flex items-center gap-3">
                                <Image
                                    src="/digital.svg"
                                    alt="Digital India — Power To Empower"
                                    width={95}
                                    height={38}
                                    className="h-9 w-auto object-contain"
                                />
                                <Image
                                    src="/db.jpg"
                                    alt="Digital Bharat Nidhi logo"
                                    width={110}
                                    height={38}
                                    className="h-9 w-auto object-contain"
                                />
                            </div>
                        </div>

                        <button
                            onClick={() => setMobileMenuOpen((v) => !v)}
                            className="lg:hidden p-2 rounded-md transition hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]"
                            style={{ color: "var(--dbim-grey-3)" }}
                            aria-expanded={mobileMenuOpen}
                            aria-controls="mobile-nav"
                            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                        >
                            {mobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
                        </button>
                    </div>
                </div>

                {/* Tier 3 — Nav Bar */}
                <nav
                    className="hidden lg:block bg-[#18478F]"
                    aria-label="Primary navigation"
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div
                            className="flex items-center justify-between"
                            style={{ height: "48px" }}
                            role="menubar"
                            aria-label="Main menu"
                        >
                            <div className="flex h-full">
                                {navItems.map((item) =>
                                    item.dropdown ? (
                                        <div
                                            key={item.key}
                                            className="relative h-full flex"
                                            onMouseEnter={() => setHoveredDropdown(item.key)}
                                            onMouseLeave={() => setHoveredDropdown(null)}
                                        >
                                            <button
                                                role="menuitem"
                                                aria-haspopup="menu"
                                                aria-expanded={hoveredDropdown === item.key}
                                                className={[
                                                    "flex items-center gap-1 h-full px-4 text-[13px] font-semibold",
                                                    "tracking-wide relative transition-all duration-150",
                                                    "text-blue-100 hover:text-white hover:bg-[#103F8A]",
                                                    "focus-visible:outline-none focus-visible:ring-2",
                                                    "focus-visible:ring-inset focus-visible:ring-[#FFC107]",
                                                    (isActive(item.href) || isDropdownActive(item)) 
                                                        ? "bg-[#0D3066] text-white" 
                                                        : "",
                                                ].join(" ")}
                                                onFocus={() => setHoveredDropdown(item.key)}
                                                onBlur={(e: React.FocusEvent<HTMLButtonElement>) => {
                                                    if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) {
                                                        setHoveredDropdown(null);
                                                    }
                                                }}
                                            >
                                                {item.name}
                                                <ChevronDown
                                                    size={12}
                                                    className={[
                                                        "opacity-70 transition-transform duration-200 flex-shrink-0",
                                                        hoveredDropdown === item.key ? "rotate-180" : "",
                                                    ].join(" ")}
                                                    aria-hidden="true"
                                                />
                                                {(isActive(item.href) || isDropdownActive(item)) && (
                                                    <span
                                                        className="absolute bottom-0 left-0 w-full"
                                                        style={{ height: "3px", background: "var(--dbim-saffron)" }}
                                                        aria-hidden="true"
                                                    />
                                                )}
                                            </button>

                                            {hoveredDropdown === item.key && (
                                                <div
                                                    role="menu"
                                                    aria-label={`${item.name} Submenu`}
                                                    className="absolute top-full left-0 w-60 bg-white shadow-xl border border-gray-200 py-1 z-50 rounded-b"
                                                >
                                                    {item.items?.map((sub) => {
                                                        const isActiveSub = isSubItemActive(sub.href);
                                                        return (
                                                            <Link
                                                                key={sub.name}
                                                                href={sub.href}
                                                                role="menuitem"
                                                                className={[
                                                                    "no-underline flex items-center w-full px-4 py-2.5 text-[13px] font-medium",
                                                                    "border-l-4 transition-all duration-100",
                                                                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFC107]",
                                                                    isActiveSub
                                                                        ? "border-[#18478F] bg-[#EBF2FF] text-[#18478F] font-semibold"
                                                                        : "border-transparent hover:text-[#18478F] hover:bg-[#EBF2FF] hover:border-[#18478F]"
                                                                ].join(" ")}
                                                                style={{ 
                                                                    color: isActiveSub 
                                                                        ? "var(--dbim-blue-500)" 
                                                                        : "var(--dbim-text)" 
                                                                }}
                                                                onBlur={(e: React.FocusEvent<HTMLAnchorElement>) => {
                                                                    if (!e.currentTarget.parentElement?.parentElement?.contains(e.relatedTarget as Node)) {
                                                                        setHoveredDropdown(null);
                                                                    }
                                                                }}
                                                            >
                                                                {sub.name}
                                                                {isActiveSub && (
                                                                    <span 
                                                                        className="ml-auto w-2 h-2 rounded-full bg-[#18478F] flex-shrink-0" 
                                                                        aria-hidden="true"
                                                                    />
                                                                )}
                                                            </Link>
                                                        );
                                                    })}
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <div key={item.key} className="relative h-full flex">
                                            <Link
                                                href={item.href}
                                                role="menuitem"
                                                className={[
                                                    "flex items-center h-full px-4 text-[13px] font-semibold",
                                                    "tracking-wide relative transition-all duration-150",
                                                    "text-blue-100 hover:text-white hover:bg-[#103F8A]",
                                                    "focus-visible:outline-none focus-visible:ring-2",
                                                    "focus-visible:ring-inset focus-visible:ring-[#FFC107]",
                                                    isActive(item.href) ? "bg-[#0D3066] text-white" : "",
                                                ].join(" ")}
                                            >
                                                {item.name}
                                                {isActive(item.href) && (
                                                    <span
                                                        className="absolute bottom-0 left-0 w-full"
                                                        style={{ height: "3px", background: "var(--dbim-saffron)" }}
                                                        aria-hidden="true"
                                                    />
                                                )}
                                            </Link>
                                        </div>
                                    )
                                )}
                            </div>

                            <p
                                className="text-[11px] font-medium tracking-wide whitespace-nowrap"
                                style={{ color: "rgba(193,214,255,0.85)" }}
                            >
                                {t("common.lastUpdated")}{" "}
                                <time dateTime="2026-06-28" className="font-bold text-white">
                                    {locale === "hi" ? "28 जून 2026" : "28 June 2026"}
                                </time>
                            </p>
                        </div>
                    </div>
                </nav>

                {/* Mobile Navigation Drawer */}
                {mobileMenuOpen && (
                    <div
                        id="mobile-nav"
                        role="navigation"
                        aria-label="Mobile navigation"
                        className="lg:hidden bg-white border-t border-gray-100 shadow-2xl max-h-[calc(100vh-132px)] overflow-y-auto"
                    >
                        <div className="p-4 space-y-3">
                            <div className="relative">
                                <label htmlFor="mobile-search" className="sr-only">
                                    {locale === "hi" ? "डीबीएन पोर्टल खोजें" : "Search DBN Portal"}
                                </label>
                                <input
                                    id="mobile-search"
                                    type="search"
                                    placeholder={t("common.search")}
                                    className="w-full bg-gray-50 border border-[#C6C6C6] rounded py-2 pl-4 pr-10 text-[14px] transition focus:outline-none focus:ring-2 focus:ring-[#FFC107] focus:border-[#18478F]"
                                    style={{ color: "var(--dbim-text)" }}
                                />
                                <Search
                                    size={16}
                                    className="absolute right-3 top-2.5 pointer-events-none"
                                    style={{ color: "var(--dbim-grey-2)" }}
                                    aria-hidden="true"
                                />
                            </div>

                            <div role="menu" className="space-y-0.5">
                                {navItems.map((item) =>
                                    item.dropdown ? (
                                        <div key={item.key}>
                                            <button
                                                role="menuitem"
                                                aria-expanded={openMobileDropdown === item.key}
                                                onClick={() => toggleMobileDropdown(item.key)}
                                                className={[
                                                    "w-full flex items-center justify-between px-4 py-2.5",
                                                    "text-[14px] font-bold rounded transition",
                                                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]",
                                                    openMobileDropdown === item.key
                                                        ? "bg-[#EBF2FF] text-[#18478F]"
                                                        : (isActive(item.href) || isDropdownActive(item))
                                                            ? "text-[#18478F] bg-gray-50"
                                                            : "hover:bg-gray-50",
                                                ].join(" ")}
                                                style={
                                                    openMobileDropdown === item.key || isActive(item.href) || isDropdownActive(item)
                                                        ? {}
                                                        : { color: "var(--dbim-text)" }
                                                }
                                            >
                                                <span>{item.name}</span>
                                                <ChevronDown
                                                    size={14}
                                                    aria-hidden="true"
                                                    className={[
                                                        "transition-transform duration-200",
                                                        openMobileDropdown === item.key ? "rotate-180 text-[#18478F]" : "",
                                                    ].join(" ")}
                                                    style={openMobileDropdown === item.key ? {} : { color: "var(--dbim-grey-2)" }}
                                                />
                                            </button>

                                            {openMobileDropdown === item.key && (
                                                <div
                                                    className="bg-gray-50 border-l-4 border-[#18478F] pl-2 py-1 my-0.5 space-y-0.5 rounded-r"
                                                >
                                                    {item.items?.map((sub) => {
                                                        const isActiveSub = isSubItemActive(sub.href);
                                                        return (
                                                            <Link
                                                                key={sub.name}
                                                                href={sub.href}
                                                                role="menuitem"
                                                                onClick={() => setMobileMenuOpen(false)}
                                                                className={[
                                                                    "block px-4 py-2 text-[13px] font-medium rounded transition",
                                                                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]",
                                                                    isActiveSub 
                                                                        ? "text-[#18478F] font-semibold bg-[#EBF2FF]" 
                                                                        : "hover:text-[#18478F] hover:bg-gray-50",
                                                                ].join(" ")}
                                                                style={isActiveSub ? {} : { color: "var(--dbim-grey-3)" }}
                                                            >
                                                                {sub.name}
                                                                {isActiveSub && (
                                                                    <span className="ml-2 text-[#18478F]" aria-hidden="true">•</span>
                                                                )}
                                                            </Link>
                                                        );
                                                    })}
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <Link
                                            key={item.key}
                                            href={item.href}
                                            role="menuitem"
                                            onClick={() => setMobileMenuOpen(false)}
                                            className={[
                                                "block px-4 py-2.5 text-[14px] font-bold rounded transition",
                                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]",
                                                isActive(item.href) ? "text-[#18478F] bg-[#EBF2FF]" : "hover:bg-gray-50",
                                            ].join(" ")}
                                            style={isActive(item.href) ? {} : { color: "var(--dbim-text)" }}
                                        >
                                            {item.name}
                                        </Link>
                                    )
                                )}
                            </div>

                            <div
                                className="pt-3 border-t space-y-3 rounded-xl p-4"
                                style={{
                                    borderColor: "var(--dbim-grey-1)",
                                    background: "var(--dbim-linen)",
                                }}
                            >
                                <div className="flex items-center justify-between">
                                    <span
                                        className="text-[11px] font-bold uppercase tracking-wider"
                                        style={{ color: "var(--dbim-grey-3)" }}
                                    >
                                        {locale === "hi" ? "अभिगम्यता नियंत्रण" : "Accessibility Controls"}
                                    </span>
                                    <div
                                        className="flex items-center gap-px bg-white border rounded shadow-sm px-0.5 py-0.5"
                                        style={{ borderColor: "var(--dbim-grey-1)" }}
                                        role="group"
                                        aria-label="Text size"
                                    >
                                        <button
                                            onClick={decreaseFontSize}
                                            disabled={fontScale <= 0.9}
                                            className={[
                                                "px-2 py-0.5 text-[12px] font-bold rounded transition",
                                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]",
                                                "disabled:opacity-50 disabled:cursor-not-allowed"
                                            ].join(" ")}
                                            style={{
                                                color: "var(--dbim-text)",
                                                borderColor: "var(--dbim-grey-1)",
                                            }}
                                            aria-label="Decrease text size"
                                        >
                                            A-
                                        </button>
                                        <button
                                            onClick={resetFontSize}
                                            className={[
                                                "px-2 py-0.5 text-[12px] font-bold rounded transition",
                                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]",
                                                "border-x"
                                            ].join(" ")}
                                            style={{
                                                color: "var(--dbim-text)",
                                                borderColor: "var(--dbim-grey-1)",
                                            }}
                                            aria-label="Normal text size"
                                        >
                                            A
                                        </button>
                                        <button
                                            onClick={increaseFontSize}
                                            disabled={fontScale >= 1.2}
                                            className={[
                                                "px-2 py-0.5 text-[12px] font-bold rounded transition",
                                                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]",
                                                "disabled:opacity-50 disabled:cursor-not-allowed"
                                            ].join(" ")}
                                            style={{
                                                color: "var(--dbim-text)",
                                                borderColor: "var(--dbim-grey-1)",
                                            }}
                                            aria-label="Increase text size"
                                        >
                                            A+
                                        </button>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-1">
                                    <Link
                                        href="/screen-reader"
                                        className="flex items-center gap-1.5 text-[12px] font-bold hover:underline transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]"
                                        style={{ color: "var(--dbim-blue-500)" }}
                                    >
                                        <Volume2 size={13} aria-hidden="true" />
                                        {t("header.screenReaderAccess")}
                                    </Link>

                                    <button
                                        onClick={toggleLanguage}
                                        className="px-3 py-1.5 text-[12px] font-bold text-white rounded transition hover:bg-[#103F8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107]"
                                        style={{ background: "var(--dbim-blue-500)" }}
                                        aria-label={locale === "en" ? "Switch to Hindi language" : "Switch to English language"}
                                        lang={locale === "en" ? "hi" : "en"}
                                    >
                                        {locale === "en" ? "हिन्दी" : "English"}
                                    </button>
                                </div>
                            </div>

                            <p
                                className="text-center text-[11px] pb-2"
                                style={{ color: "var(--dbim-grey-2)" }}
                            >
                                {t("common.lastUpdated")}{" "}
                                <time dateTime="2026-06-28" className="font-semibold" style={{ color: "var(--dbim-blue-500)" }}>
                                    {locale === "hi" ? "28 जून 2026" : "28 June 2026"}
                                </time>
                            </p>
                        </div>
                    </div>
                )}
            </header>
        </>
    );
}