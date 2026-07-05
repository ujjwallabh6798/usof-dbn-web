"use client";

/*
 * AdministratorsPage.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * Digital Bharat Nidhi (DBN) — "List of Administrators" Page
 * DBIM v3 + GIGW 3.0 Compliant, matches DBN design system tokens exactly.
 * ─────────────────────────────────────────────────────────────────────────
 * Features:
 * - GIGW 3.0 compliant table layout (scrollable on mobile views).
 * - Multi-language support configuration setup (en/hi).
 * - Semantic layout structure matching other corporate profile pages.
 */

import * as React from "react";
import NextImage from "next/image";
import Link from "next/link";
import { 
  Users, 
  ArrowLeft, 
  Calendar, 
  Info,
  ExternalLink 
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/i18n.context";

const Image = NextImage as any;

/* ══════════════════════════════════════════════════════════════════════
   DESIGN TOKENS — Identical to DBN Design System Framework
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
  
  dbimHeaderBg: "#18478F", 
  dbimHeaderText: "#fff",
};

/** Section Header component matching standard design framework */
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
        <span 
          className="font-bold text-xs tracking-wider" 
          style={{ color: T.saffron }}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        id={id}
        className="text-2xl md:text-3xl font-bold tracking-tight leading-tight mt-1.5 scroll-mt-28"
        style={{ color: T.primary, fontFamily: "var(--font-heading)" }}
      >
        {title}
      </h2>

      <div className="w-12 h-1 mt-2" style={{ background: T.saffron }} />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   ADMINISTRATORS HARDCODED DATA MATRIX
   ══════════════════════════════════════════════════════════════════════ */
const ADMINISTRATORS_DATA = [
  { sno: 1, nameEn: "Shri Shyamal Ghosh", nameHi: "श्री श्यामल घोष", from: "01.06.2002", to: "31.05.2005", remarkEn: "Nil", remarkHi: "कोई नहीं" },
  { sno: 2, nameEn: "Shri Shantanu Consul", nameHi: "श्री शांतनु कंसल", from: "31.05.2005", to: "20.02.2008", remarkEn: "Nil", remarkHi: "कोई नहीं" },
  { sno: 3, nameEn: "Shri Ajay Bhattacharya", nameHi: "श्री अजय भट्टाचार्य", from: "20.02.2008", to: "02.11.2011", remarkEn: "Nil", remarkHi: "कोई नहीं" },
  { sno: 4, nameEn: "Shri N. Ravi Shanker", nameHi: "श्री एन. रवि शंकर", from: "02.11.2011", to: "31.07.2014", remarkEn: '"Look after" charge from 02.11.2011 to 04.12.2011', remarkHi: '02.11.2011 से 04.12.2011 तक "लुक आफ्टर" प्रभार' },
  { sno: 5, nameEn: "Smt. Rita Teaotia, AS(T), DoT", nameHi: "श्रीमती रीता तेवतिया, एएस(टी), दूरसंचार विभाग", from: "01.08.2014", to: "28.09.2014", remarkEn: "(Additional Charge)", remarkHi: "(अतिरिक्त प्रभार)" },
  { sno: 6, nameEn: "Smt. Aruna Sundararajan", nameHi: "श्रीमती अरुणा सुंदरराजन", from: "29.09.2014", to: "29.10.2015", remarkEn: "Nil", remarkHi: "कोई नहीं" },
  { sno: 7, nameEn: "Shri N. Sivasailam", nameHi: "श्री एन. शिवशैलम", from: "30.10.2015", to: "13.03.2016", remarkEn: '"Look after"', remarkHi: '"लुक आफ्टर"' },
  { sno: 8, nameEn: "Shri Sanjay Singh", nameHi: "श्री संजय सिंह", from: "14.03.2016", to: "31.01.2019", remarkEn: "Nil", remarkHi: "कोई नहीं" },
  { sno: 9, nameEn: "Smt. Anshuli Arya", nameHi: "श्रीमती अंशुली आर्या", from: "31.01.2019", to: "24.09.2021", remarkEn: "Nil", remarkHi: "कोई नहीं" },
  { sno: 10, nameEn: "Shri Hari Ranjan Rao", nameHi: "श्री हरि रंजन राव", from: "24.09.2021", to: "04.05.2022", remarkEn: "Nil", remarkHi: "कोई नहीं" },
  { sno: 11, nameEn: "Shri V. L. Kantha Rao", nameHi: "श्री वी. एल. कांत राव", from: "04.05.2022", to: "31.08.2023", remarkEn: '"Look after"', remarkHi: '"लुक आफ्टर"' },
  { sno: 12, nameEn: "Smt. Gunjan Dave", nameHi: "श्रीमती गुंजन दवे", from: "01.09.2023", to: "22.11.2023", remarkEn: "(Additional Charge)", remarkHi: "(अतिरिक्त प्रभार)" },
  { sno: 13, nameEn: "Shri. Niraj Verma", nameHi: "श्री नीरज वर्मा", from: "23.11.2023", to: "25.08.2025", remarkEn: "Nil", remarkHi: "कोई नहीं" },
  { sno: 14, nameEn: "Shri. Gulzar Natrajan", nameHi: "श्री गुलज़ार नटराजन", from: "28.08.2025", to: "08.02.2026", remarkEn: "(Additional Charge)", remarkHi: "(अतिरिक्त प्रभार)" },
  { sno: 15, nameEn: "Shri. Shyamal Misra", nameHi: "श्री श्यामुल मिश्रा", from: "09.02.2026", to: "Till Date", remarkEn: "Current Administrator", remarkHi: "वर्तमान प्रशासक" }
];

export default function AdministratorsPage() {
  const { t, lang } = useLanguage() as { t: (k: string) => string; lang?: string };
  const isHindi = lang === "hi";

  return (
    <div className="flex flex-col min-h-screen" style={{ background: T.white }}>
      
      {/* ── SECTION 1: HERO & BREADCRUMB ── */}
      <section
        className="relative w-full overflow-hidden border-b px-4 sm:px-6 lg:px-8"
        style={{ background: T.key, borderColor: T.border }}
        aria-label="Page Title Banner"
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
              background: "linear-gradient(90deg, rgba(10,34,64,0.97) 0%, rgba(10,34,64,0.90) 45%, rgba(10,34,64,0.75) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-0 lg:px-10 pt-8 pb-14 md:pt-10 md:pb-16">
          {/* Breadcrumb Links */}
          <div className="mb-8">
            <nav aria-label="breadcrumb" className="flex items-center gap-2">
              <Link
                href="/"
                className="text-white/75 hover:text-white transition-colors text-[13px] underline-offset-2 hover:underline"
              >
                {isHindi ? "होम" : "Home"}
              </Link>
              <span className="text-white/40 text-[13px] select-none" aria-hidden="true">/</span>
              <span className="text-white/75 text-[13px]">
                {isHindi ? "हमारे बारे में" : "About DBN"}
              </span>
              <span className="text-white/40 text-[13px] select-none" aria-hidden="true">/</span>
              <span className="text-white text-[13px] font-medium">
                {isHindi ? "प्रशासकों की सूची" : "List of Administrators"}
              </span>
            </nav>
          </div>

          <div className="max-w-3xl">
            <h1
              className="text-[34px] md:text-[34px] font-bold text-white tracking-tight leading-[1.2]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {isHindi ? "प्रशासकों की सूची" : "List of Administrators"}
            </h1>
            <div className="w-16 h-1 my-5" style={{ background: T.saffron, borderRadius: 1 }} />
            <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
              {isHindi 
                ? "डीबीएन (डिजिटल भारत निधि) की स्थापना के बाद से इसके नेतृत्व और प्रशासनिक प्रमुखों की कालानुक्रमिक समयरेखा।" 
                : "The chronological timeline of leadership and administrative heads directing DBN since its inception."}
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: TABLE CONTAINER ── */}
      <section 
        className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-white"
        aria-labelledby="table-title"
      >
        <div className="max-w-7xl mx-auto px-0 lg:px-10 relative z-10">

          {/* GIGW Accessible Scrollable Responsive Table Layout */}
          <div 
            className="w-full overflow-x-auto border shadow-xs"
            style={{ borderRadius: T.radiusCard, borderColor: T.border, background: T.white }}
          >
            <table className="w-full text-left border-collapse table-auto">
              <thead>
                {/* अपडेटेड: DBIM Toolkit (image_9d35ce.png) के अनुसार लाइट टील बैकग्राउंड */}
                <tr style={{ background: T.dbimHeaderBg, borderBottom: `1px solid ${T.border}` }}>
                  <th 
                    className="p-3.5 text-xs font-bold uppercase tracking-wider text-center w-[80px]"
                    style={{ color: T.dbimHeaderText }}
                  >
                    {isHindi ? "क्र.सं." : "SL No."}
                  </th>
                  <th 
                    className="p-3.5 text-xs font-bold uppercase tracking-wider"
                    style={{ color: T.dbimHeaderText }}
                  >
                    {isHindi ? "नाम" : "Name"}
                  </th>
                  <th 
                    className="p-3.5 text-xs font-bold uppercase tracking-wider w-[150px]"
                    style={{ color: T.dbimHeaderText }}
                  >
                    {isHindi ? "कब से" : "From"}
                  </th>
                  <th 
                    className="p-3.5 text-xs font-bold uppercase tracking-wider w-[150px]"
                    style={{ color: T.dbimHeaderText }}
                  >
                    {isHindi ? "कब तक" : "To"}
                  </th>
                  <th 
                    className="p-3.5 text-xs font-bold uppercase tracking-wider"
                    style={{ color: T.dbimHeaderText }}
                  >
                    {isHindi ? "टिप्पणी" : "Remark"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: T.border }}>
                {ADMINISTRATORS_DATA.map((admin) => {
                  const isCurrent = admin.to === "Till Date";
                  return (
                    <tr 
                      key={admin.sno}
                      className="transition-colors hover:bg-gray-50/60"
                      style={{ backgroundColor: isCurrent ? "rgba(25, 135, 84, 0.03)" : T.white }}
                    >
                      <td className="p-4 text-sm font-semibold text-center text-gray-600">
                        {admin.sno}
                      </td>
                      <td className="p-4 text-sm font-bold" style={{ color: T.text }}>
                        <div className="flex items-center gap-2">
                          <span>{isHindi ? admin.nameHi : admin.nameEn}</span>
                          {isCurrent && (
                            <span 
                              className="inline-flex items-center px-2 py-0.5 text-[10px] font-bold rounded-xs text-white uppercase tracking-wide"
                              style={{ background: T.success }}
                            >
                              {isHindi ? "वर्तमान" : "Active"}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-4 text-sm font-medium text-gray-600 whitespace-nowrap">
                        {admin.from}
                      </td>
                      <td className="p-4 text-sm font-medium text-gray-600 whitespace-nowrap">
                        {isCurrent ? (
                          <span className="font-semibold" style={{ color: T.success }}>
                            {isHindi ? "अब तक" : "Till Date"}
                          </span>
                        ) : (
                          admin.to
                        )}
                      </td>
                      <td className="p-4 text-xs font-medium text-gray-500 max-w-xs">
                        {admin.remarkEn === "Nil" ? (
                          <span className="text-gray-300">—</span>
                        ) : (
                          <span className={`inline-block px-2 py-1 rounded-sm text-[11px] ${
                            isCurrent ? 'font-semibold text-emerald-800 bg-emerald-50' : 'text-gray-600 bg-gray-100'
                          }`}>
                            {isHindi ? admin.remarkHi : admin.remarkEn}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* ── SECTION 3: BOTTOM BACK LINK ── */}
      <section 
        className="w-full py-10 px-4 sm:px-6 lg:px-8 border-t text-center bg-gray-50"
        style={{ borderColor: T.border }}
      >
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="text-sm font-bold" style={{ color: T.key }}>
              {isHindi ? "अन्य विवरण देखना चाहते हैं?" : "Need details on organizational hierarchy?"}
            </h4>
            <p className="text-xs text-gray-500">
              {isHindi ? "हमारे मंत्रालय और संगठनात्मक ढांचे की पूरी सूची देखें।" : "Explore the complete structural hierarchy under who's who."}
            </p>
          </div>
          <Link
            href="/whos-who"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold border transition-colors bg-white hover:bg-gray-50"
            style={{ color: T.primary, borderColor: T.border, borderRadius: T.radiusBtn }}
          >
            <ArrowLeft size={14} />
            {isHindi ? "हूज़ हू पेज पर वापस जाएं" : "Return to Who's Who"}
          </Link>
        </div>
      </section>
    </div>
  );
}