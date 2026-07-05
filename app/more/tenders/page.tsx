"use client";

import * as React from "react";
import Link from "next/link";
import NextImage from "next/image";
import { Download, Search, Calendar, FileText, ExternalLink, ShieldCheck } from "lucide-react";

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
  radiusCard: 12,
};

/* ══════════════════════════════════════════════════════════════════════
   TENDERS PORTAL MASTER DATA DATA STREAM
   ══════════════════════════════════════════════════════════════════════ */
const TENDERS_DATA = [
  {
    sno: 1,
    title: "Request for Quotation (RFQ) For Selection of Agency for Third Party Audit of Pilot project regarding extending BharatNet connectivity up to villages in the State of Bihar executed by M/s CSC-SPV",
    publishedDate: "15-09-2025",
    closingDate: "29-09-2025",
    openingDate: "29-09-2025",
    documents: [
      { name: "Addendum to RFQ with Annexure-I", url: "https://usof.gov.in/assets/documents/1759248321_54cc2c050d9cc16aa4ff.pdf", size: "1007.85 KB", isAmendment: true },
      { name: "Core RFQ Tender Document", url: "https://usof.gov.in/assets/documents/1758181659_61c70d5e1424beb6f03a.pdf", size: "1699.59 KB", isAmendment: false }
    ]
  },
  {
    sno: 2,
    title: "Monthly Basis Cab & Taxi Hiring Services",
    publishedDate: "28-05-2025",
    closingDate: "13-06-2025",
    openingDate: "13-06-2025",
    documents: [
      { name: "Monthly Cab Hiring Service Document", url: "https://usof.gov.in/assets/documents/1748501834_24af6d86b7306f3f812c.pdf", size: "100.62 KB", isAmendment: false }
    ]
  },
  {
    sno: 3,
    title: "RFQ for Selection of Agency for Third Party Audit of Pilot project regarding extending BharatNet connectivity up to villages in the State of Bihar executed by M/s CSC-SPV",
    publishedDate: "17-04-2025",
    closingDate: "24-04-2025",
    openingDate: "08-05-2025",
    documents: [
      { name: "Extension of timelines (08.05.2025 to 22.05.2025)", url: "https://usof.gov.in/assets/documents/1746446049_3db37399826d89239a6e.pdf", size: "259.62 KB", isAmendment: true },
      { name: "Extension of timelines (22.05.2025 to 02.06.2025)", url: "https://usof.gov.in/assets/documents/1748353193_ebb6ccd5432bae4710c2.pdf", size: "263.5 KB", isAmendment: true },
      { name: "Addendum to RFQ No. DDG(SplProj)", url: "https://usof.gov.in/assets/documents/1748353353_ec4d4ae7a79fab17ca30.pdf", size: "1314.28 KB", isAmendment: true },
      { name: "Tender Core Specifications", url: "https://usof.gov.in/assets/documents/1744904527_09164723efef2ab94880.pdf", size: "1422.53 KB", isAmendment: false }
    ]
  },
  {
    sno: 4,
    title: "Request for Expression of Interest (EOI) for Empanelment of Agencies for providing DBN Extension Services for Samriddh Gram Project",
    publishedDate: "29-01-2025",
    closingDate: "17-03-2025",
    openingDate: "17-03-2025",
    documents: [
      { name: "EoI for Empanelment Document", url: "https://usof.gov.in/assets/documents/1741260250_214ba19a4844e2df1b04.pdf", size: "1918.21 KB", isAmendment: false }
    ]
  },
  {
    sno: 5,
    title: "REQUEST FOR PROPOSAL (RFP) for Selection of Managed Service Provider for Migration, Hosting & Operations of IT applications of Digital Bharat Nidhi on MeitY empanelled Cloud (30-40/2022/USOF/PMU/Part-II)",
    publishedDate: "27-01-2025",
    closingDate: "27-01-2025",
    openingDate: "27-01-2025",
    documents: [
      { name: "DBN Cloud RFP Corrigendum-II", url: "https://usof.gov.in/assets/documents/1737959294_fc7f97f05192aca9692f.pdf", size: "197.3 KB", isAmendment: true },
      { name: "DBN Cloud RFP Pre-Bid Query Response-II", url: "https://usof.gov.in/assets/documents/1737959293_8cf4c4a367508e2c53ec.pdf", size: "189.42 KB", isAmendment: false }
    ]
  },
  {
    sno: 6,
    title: "DBN Cloud RFP Pre-Bid Query Response-II",
    publishedDate: "27-01-2025",
    closingDate: "27-01-2025",
    openingDate: "27-01-2025",
    documents: [
      { name: "DBN Cloud Financial Bid Revised-II", url: "https://usof.gov.in/assets/documents/1737958831_c4617ae8bcf757a35a23.pdf", size: "199.54 KB", isAmendment: false }
    ]
  },
  {
    sno: 7,
    title: "REQUEST FOR PROPOSAL (RFP) for Selection of Managed Service Provider for Migration, Hosting & Operations of IT applications of Digital Bharat Nidhi on MeitY empanelled Cloud - 30-40/2022/USOF/PMU/Part-II",
    publishedDate: "27-12-2024",
    closingDate: "20-01-2025",
    openingDate: "20-01-2025",
    documents: [
      { name: "DBN Cloud RFP Corrigendum-I", url: "https://usof.gov.in/assets/documents/1737191225_c71ea6ba80406f992f70.pdf", size: "154.21 KB", isAmendment: true },
      { name: "RFP - Cloud Core System", url: "https://usof.gov.in/assets/documents/1737185692_b8211c328edcc1dbfad5.pdf", size: "1117.54 KB", isAmendment: false }
    ]
  },
  {
    sno: 8,
    title: "DBN Cloud RFP Pre-Bid Query Response",
    publishedDate: "27-12-2024",
    closingDate: "01-01-2025",
    openingDate: "27-01-2025",
    documents: [
      { name: "DBN Cloud RFP Pre-Bid Query Response", url: "https://usof.gov.in/assets/documents/1737186127_38d17602ecee4d313572.pdf", size: "650.46 KB", isAmendment: false }
    ]
  },
  {
    sno: 9,
    title: "Expression of Interest (EOI) for monthly basis cab and taxi hiring services Ref GEM/2024/B/4953264No.",
    publishedDate: "17-05-2024",
    closingDate: "07-06-2024",
    openingDate: "07-06-2024",
    documents: [
      { name: "GeM Bid Document", url: "https://usof.gov.in/assets/documents/1716042934_9d6d679792f09bd17446.pdf", size: "93.3 KB", isAmendment: false }
    ]
  },
  {
    sno: 10,
    title: "Projects under USOF EoI Ref. No. DDG(SP)/USOF-2022/EOI for TPA",
    publishedDate: "10-01-2023",
    closingDate: "16-01-2023",
    openingDate: "17-01-2023",
    documents: [
      { name: "EoI Cancellation Notice", url: "https://usof.gov.in/assets/documents/1689573501_74c30e036ff006094e75.pdf", size: "50.63 KB", isAmendment: false }
    ]
  },
  {
    sno: 11,
    title: "Expression of Interest (EoI) for Empanelment of Third-Party Agency(ies) for Mobile Services Projects under USOF EoI Ref. No. DDG(SP)/USOF-2022/EOI for TPA",
    publishedDate: "20-12-2022",
    closingDate: "16-01-2023",
    openingDate: "17-01-2023",
    documents: [
      { name: "Pre-Bid Meeting Notice", url: "https://usof.gov.in/assets/documents/1689573620_550d7c624fd88703073a.pdf", size: "671.83 KB", isAmendment: true },
      { name: "EoI Tender Specifications", url: "https://usof.gov.in/assets/documents/1689573527_1250237c1c42fdb448e6.pdf", size: "973.84 KB", isAmendment: false }
    ]
  }
];

export default function TendersPage() {
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredTenders = TENDERS_DATA.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.publishedDate.includes(searchQuery)
  );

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
              <span className="text-white/75">More</span>
              <span className="text-white/40 select-none">/</span>
              <span className="text-white font-medium">Tenders</span>
            </nav>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-[34px] font-bold text-white tracking-tight leading-[1.15]">Procurement &amp; Tenders</h1>
            <div className="w-16 h-1 my-5" style={{ background: T.saffron, borderRadius: 1 }} />
            <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
              Official commercial board hosting RFQs, Expression of Interests (EoI), live tenders, and associated corrigendum datasets under Digital Bharat Nidhi.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: CENTRAL PROCUREMENT ENGINE ── */}
      <main className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50 flex-1">
        <div className="max-w-7xl mx-auto lg:px-10 space-y-6">
          
          {/* SEARCH CONTROLLER MODULE */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 border border-gray-200 shadow-sm rounded-xl">
            <div>
              <h2 className="text-xs font-black text-gray-400 tracking-widest uppercase">Tender Management Ledger</h2>
              <p className="text-xs text-gray-500 font-medium mt-0.5">Active Records Stream: {filteredTenders.length}</p>
            </div>
            
            {/* Live Input Field Search */}
            <div className="relative w-full sm:w-80">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search tenders by keyword or reference..."
                className="w-full pl-9 pr-4 py-2 text-xs font-medium bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:ring-1 text-gray-800 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* CHRONOLOGICAL TABLE COMPONENT */}
          <div className="bg-white border border-gray-200 shadow-xs overflow-hidden rounded-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[1000px]">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-700 tracking-wide uppercase">
                    <th className="p-4 text-center w-16">#</th>
                    <th className="p-4 w-[35%]">Tender Title &amp; Scope</th>
                    <th className="p-4 text-center">Published Date</th>
                    <th className="p-4 text-center">Submission Closing</th>
                    <th className="p-4 text-center">Opening Date</th>
                    <th className="p-4 w-[25%]">Corrigendum / Tender Assets</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-sm font-medium text-gray-600 antialiased">
                  {filteredTenders.length > 0 ? (
                    filteredTenders.map((row, idx) => (
                      <tr key={row.sno} className="hover:bg-gray-50/40 transition-colors items-start">
                        {/* Index */}
                        <td className="p-4 text-center font-bold text-gray-400 border-r border-gray-100 bg-gray-50/20">
                          {String(idx + 1).padStart(2, "0")}
                        </td>

                        {/* Title */}
                        <td className="p-4 border-r border-gray-100 align-top text-xs font-bold text-gray-900 leading-relaxed">
                          {row.title}
                        </td>

                        {/* Published Date */}
                        <td className="p-4 text-center text-xs font-semibold text-gray-500 border-r border-gray-100 align-top pt-5">
                          {row.publishedDate}
                        </td>

                        {/* Closing Date */}
                        <td className="p-4 text-center text-xs font-bold text-red-600 border-r border-gray-100 align-top pt-5">
                          {row.closingDate}
                        </td>

                        {/* Opening Date */}
                        <td className="p-4 text-center text-xs font-semibold text-gray-800 border-r border-gray-100 align-top pt-5">
                          {row.openingDate}
                        </td>

                        {/* Documents Rack Bundle */}
                        <td className="p-4 align-top space-y-2">
                          {row.documents.map((doc, docIdx) => (
                            <a
                              key={docIdx}
                              href={doc.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/doc flex flex-col p-2 border border-gray-100 bg-gray-50/50 hover:bg-white rounded-md hover:border-blue-200 transition-all shadow-3xs"
                            >
                              <div className="flex items-start gap-1.5 justify-between">
                                <div className="flex items-start gap-1.5 min-w-0">
                                  <FileText size={13} className="text-gray-400 shrink-0 mt-0.5 group-hover/doc:text-red-500 transition-colors" />
                                  <span className="text-[11px] leading-tight font-semibold text-gray-700 group-hover/doc:text-blue-700 truncate min-w-0 pr-1">
                                    {doc.name}
                                  </span>
                                </div>
                                <span className="text-[9px] font-black tracking-wide shrink-0 px-1.5 py-0.5 rounded bg-gray-200 text-gray-500 uppercase scale-90">
                                  {doc.size}
                                </span>
                              </div>
                              {doc.isAmendment && (
                                <span className="text-[9px] font-bold text-amber-600 mt-1 flex items-center gap-0.5 animate-pulse">
                                  <ShieldCheck size={10} /> Corrigendum Added
                                </span>
                              )}
                            </a>
                          ))}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="p-16 text-center text-sm font-semibold text-gray-400 bg-white">
                        No active procurement tenders match your search parameters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}