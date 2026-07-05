"use client";

import * as React from "react";
import Link from "next/link";
import NextImage from "next/image";
import { ShieldAlert, Mail, Phone, User, FileText, Search } from "lucide-react";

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
   RTI OFFICERS DIRECTORY SCHEMA DATA
   ══════════════════════════════════════════════════════════════════════ */
const RTI_DIRECTORY = [
  {
    sno: 1,
    cpio: {
      name: "Sh. Sanjay Kumar",
      designation: "Dy. Admin.(T-I)",
      phone: "Ext: 6838",
      email: "dat1.dbn-dot@gov.in",
    },
    subject: [
      "Daily/Weekly/Monthly/Annual Report/E-Samiksha /OOMF/ DGQI Reports, NITI Aayog, PMO reports, etc.",
      "Coordination works related to Parliament matters, TRAI matters, Audit, Court case, Aspirational Block Program.",
      "Nodal for VIP/PG cases, ISCS meetings, Secretary(Coord) meetings, Karmyogi, Social media outreach (for DBN), MDoNER",
      "Any other matter as assigned.",
    ],
    faa: {
      name: "Shri B P Sharma",
      designation: "Joint Administrator (T&A), DBN",
      address: "Ministry of Communications, DoT, Sanchar Bhawan, New Delhi-110001",
      email: "jat.dbn-dot@gov.in",
      phone: "011-23372364",
    },
  },
  {
    sno: 2,
    cpio: {
      name: "Sh. Pankaj Kumar Bhagat",
      designation: "Dy. Admin(T-II&A)",
      phone: "011-24686403",
      email: "dat2.dbn-dot@gov.in",
    },
    subject: [
      "Posting, Transfer, Training, Deputation & Promotion related matters of officials posted in DBN.",
      "Maintenance of IT infrastructure at DBN office, NBCC Building East Kidwai Nagar.",
      "Coordination with NBCC for outdoor maintenance & Lease agreement administration.",
      "Preparation of Tender documents for hiring outsourcing staff (OA, MTS, Housekeeping, Security) through GeM.",
      "Procurement of goods and services through GeM & monitoring post-contract vendor obligations.",
      "All activities related to RTI matters, tendering, Contract Management, Administration and Establishment work.",
    ],
    faa: {
      name: "Shri B P Sharma",
      designation: "Joint Administrator (T&A), DBN",
      address: "Ministry of Communications, DoT, Sanchar Bhawan, New Delhi-110001",
      email: "jat.dbn-dot@gov.in",
      phone: "011-23372364",
    },
  },
  {
    sno: 3,
    cpio: {
      name: "Sh. Harikrishnan S.",
      designation: "Director (Policy-II)",
      phone: "Room No.1311",
      email: "dirpolicy2.dbn-dot@gov.in",
    },
    subject: [
      "Amended BharatNet Program, Agreements & Contract Management.",
      "Alternate Technologies & Satellite Communication in BharatNet.",
      "Monitoring of upgradation of Block-level Infrastructure (State HQ to DHQ, DHQ to BHQ).",
      "Monitoring and coordination of RoW (Right of Way) related issues, RTI, Public Grievances (PG), VIP Cases, and Parliamentary Matters.",
    ],
    faa: {
      name: "Shri Mukesh Kumar Gupta",
      designation: "DDG (Policy), DBN",
      address: "Ministry of Communications, DoT, Sanchar Bhawan, New Delhi-110001",
      email: "ddgpolicy.dbn-dot@gov.in",
      phone: "011-23723575, Ext: 6132",
    },
  },
  {
    sno: 4,
    cpio: {
      name: "Ajay Singh Chauhan",
      designation: "Director (Policy-I)",
      phone: "Ext: 6111",
      email: "dirpolicy1.dbn-dot@gov.in",
    },
    subject: [
      "All residual works related to Phase-I and Phase-II.",
      "All CSC projects & All Wi-Fi projects.",
      "TRAI reports (Himachal Pradesh, North East etc).",
      "RTI, PG, VIP case, Parliamentary matters etc.",
    ],
    faa: {
      name: "Shri Mukesh Kumar Gupta",
      designation: "DDG (Policy), DBN",
      address: "Ministry of Communications, DoT, Sanchar Bhawan, New Delhi-110001",
      email: "ddgpolicy.dbn-dot@gov.in",
      phone: "011-23723575, Ext: 6132",
    },
  },
  {
    sno: 5,
    cpio: {
      name: "Sh. Arun Gupta",
      designation: "Director (U)",
      phone: "N/A",
      email: "diru.dbn-dot@gov.in",
    },
    subject: [
      "BharatNet Utilization Policy and Implementation.",
      "Digital Portal Setup: Demand Aggregation (FTTH/Dark fiber/Bandwidth) & ILL uptime tracking.",
      "Development of Dashboard for monitoring the progress of FTTH.",
      "Agreements/Contract management related to BharatNet utilization (Revenue share with BSNL/State led SPV).",
      "Monitoring dark fiber, bandwidth leasing, tower fiberization, and operator onboarding.",
      "Coordination with field units of DoT (LSAs/CCAs), User Ministries, and State Governments.",
      "Special Assistance Scheme 2022-23 for Last Mile Connectivity under BharatNet.",
      "MoUs with NABARD, Prasar Bharti, ONDC & DBN for utilization analytics.",
    ],
    faa: {
      name: "Sh. Roopam Garg",
      designation: "DDG (U), DBN",
      address: "Ministry of Communications, DoT, Sanchar Bhawan, New Delhi-110001",
      email: "ddgu.dbn-dot@gov.in",
      phone: "N/A",
    },
  },
  {
    sno: 6,
    cpio: {
      name: "Sh. Harsh Sharma",
      designation: "Director (ABP Implementation-I)",
      phone: "N/A",
      email: "dirabp1.dbn-dot@gov.in",
    },
    subject: [
      "All matters of State led models & implementation monitoring of ABP.",
      "All works related to HoTo, Survey, BoQ, HDD laying in State led packages.",
      "Commissioning of Active equipment at GPs/Blocks, Material management, Quality Assurance, and AT.",
      "All works related to SNOC & Project Monitoring Tools (State-Led & ABP-PIA).",
      "Data analytics related to ABP implementation and works related to new SPV.",
    ],
    faa: {
      name: "Shri Dinesh Kumar Garg",
      designation: "DDG ABP, Implementation-I, DBN",
      address: "Ministry of Communications, DoT, Sanchar Bhawan, New Delhi-110001",
      email: "ddgabp1.dbn-dot@gov.in",
      phone: "011-23372324",
    },
  },
  {
    sno: 7,
    cpio: {
      name: "Robin Kumar Lakhanpal",
      designation: "Director, PMU",
      phone: "N/A",
      email: "dirpmu.dbn-dot@gov.in",
    },
    subject: [
      "Matters related to ABP implementation in BSNL-Led packages and utilization metrics.",
    ],
    faa: {
      name: "Shri Sanjiwan Sinha",
      designation: "PD (PMU) & Jt. Administrator, DBN",
      address: "Ministry of Communications, DoT, Sanchar Bhawan, New Delhi-110001",
      email: "pdpmu.dbn-dot@gov.in",
      phone: "011-23372136",
    },
  },
  {
    sno: 8,
    cpio: {
      name: "Md. Aftab Alam",
      designation: "Director (M-I)",
      phone: "N/A",
      email: "dirmob1.dbn-dot@gov.in",
    },
    subject: [
      "Project: 4G Saturation.",
      "Resolution of Issues reported by Implementing Agencies for all Mobile Projects.",
      "Performance Monitoring of Projects post-commissioning & Data dissemination.",
      "PM Tool related architectural works.",
    ],
    faa: {
      name: "Shri Ritesh Kavdia",
      designation: "DDG (Mobile), DBN",
      address: "Ministry of Communications, DoT, Sanchar Bhawan, New Delhi-110001",
      email: "ddgmobile.dbn-dot@gov.in",
      phone: "N/A",
    },
  },
  {
    sno: 9,
    cpio: {
      name: "Sh. Arun Kumar Yadav",
      designation: "Director (M-II)",
      phone: "N/A",
      email: "dirmob2.dbn-dot@gov.in",
    },
    subject: [
      "Projects: BoP-BiP Project & LWE-1 Upgradation.",
      "Meetings with stakeholders regarding coverage like MHA/Defence/MoTA for Border Villages, VVP etc.",
      "Nodal officer of Mobile coverage in PM JANMAN (PVTG Villages project of MoTA).",
      "VIP cases of uncovered villages.",
    ],
    faa: {
      name: "Shri Ritesh Kavdia",
      designation: "DDG (Mobile), DBN",
      address: "Ministry of Communications, DoT, Sanchar Bhawan, New Delhi-110001",
      email: "ddgmobile.dbn-dot@gov.in",
      phone: "N/A",
    },
  },
  {
    sno: 10,
    cpio: {
      name: "N.K. Oza",
      designation: "Director (M-III)",
      phone: "N/A",
      email: "dirmob3.dbn-dot@gov.in",
    },
    subject: [
      "Projects: 4G in 7,287 uncovered villages in Aspirational Districts, LWE Phase-2, 502 Aspirational District Scheme, 354 Uncovered Villages Scheme.",
      "Mobile services along National Highways of Meghalaya, Arunachal Pradesh, and 2 Districts of Assam.",
      "Mobile Projects for A&N Islands, Lakshadweep Island, KLI Submarine OFC, CANI Submarine Cable Project, and CTDP for NER.",
      "Third-Party Auditor (TPA) related work management.",
    ],
    faa: {
      name: "Shri Ritesh Kavdia",
      designation: "DDG (Mobile), DBN",
      address: "Ministry of Communications, DoT, Sanchar Bhawan, New Delhi-110001",
      email: "ddgmobile.dbn-dot@gov.in",
      phone: "N/A",
    },
  },
  {
    sno: 11,
    cpio: {
      name: "Sh. Atique Ahmed",
      designation: "Director (ABP Implementation-II)",
      phone: "N/A",
      email: "N/A",
    },
    subject: [
      "Implementation and monitoring of ABP in all states (except State-led).",
      "All works related to HoTo, Survey, BoQ, HDD laying, and overall implementation of ABP.",
      "Commissioning of Active equipment at GPs/Blocks, Material management, QA, and Testing.",
      "All works related to S-NOC/C-NOC & Project Monitoring Tools.",
    ],
    faa: {
      name: "Sh. Md. Zakir Hussain",
      designation: "DDG (ABP-Implementation-II), DBN",
      address: "Ministry of Communications, DoT, Sanchar Bhawan, New Delhi-110001",
      email: "ddgabp2-dbn-dot@gov.in",
      phone: "N/A",
    },
  },
  {
    sno: 12,
    cpio: {
      name: "Sh. Abhishek Sharma",
      designation: "Director (TTDF-I)",
      phone: "Sanchar Bhawan",
      email: "dirttdf1.dbn-dot@gov.in",
    },
    subject: [
      "Handling Call for Proposals for TTDF: Scrutiny, evaluation, financial/legal due-diligence, physical verification, and AC approval.",
      "Coordinating with industry/academia for Screening Committee, TECs, AC, BAEC constitution and MOM preparation.",
      "Coordinating with IAs for milestone-based disbursal of grants.",
      "Organizing knowledge-sharing sessions, workshops, and networking events for TTDF grantees.",
    ],
    faa: {
      name: "Sh. Parag Agarwal",
      designation: "DDG (TTDF), DBN",
      address: "Ministry of Communications, DoT, Sanchar Bhawan, New Delhi-110001",
      email: "ddgttdf.dbn-dot@gov.in",
      phone: "N/A",
    },
  },
  {
    sno: 13,
    cpio: {
      name: "Sh. Ravi Kumar Mathur",
      designation: "Director (TTDF-II)",
      phone: "Sanchar Bhawan",
      email: "dirttdf2.dbn-dot@gov.in",
    },
    subject: [
      "Post-approval activities: MoU signings, PEC creations, and project tracking.",
      "Overseeing schedule and agenda for Project Evaluation Meetings of IA.",
      "Facilitating Industry Connect, Commercialization Pathways, and 3rd party audits.",
      "Managing TTDF online portal framework, UK-India Centre of Excellence for Telecoms, and guidelines updates.",
    ],
    faa: {
      name: "Sh. Parag Agarwal",
      designation: "DDG (TTDF), DBN",
      address: "Ministry of Communications, DoT, Sanchar Bhawan, New Delhi-110001",
      email: "ddgttdf.dbn-dot@gov.in",
      phone: "N/A",
    },
  },
  {
    sno: 14,
    cpio: {
      name: "Shri Deepanshu Agarwal",
      designation: "Dy. Administrator (Finance - II)",
      phone: "Sanchar Bhawan",
      email: "dy.admindbn@gov.in",
    },
    subject: [
      "Financial matters related to BharatNet (State led and PPP models).",
      "Parliament questions, Budget handling, and USO Fund status tracking.",
      "Social Impact Assessment workflows, VIP, and PMO references.",
    ],
    faa: {
      name: "Dr. Sanjay Kumar",
      designation: "Joint Administrator (Finance), DBN",
      address: "Ministry of Communications, DoT, Sanchar Bhawan, New Delhi-110001",
      email: "jaf.dbn-dot@gov.in",
      phone: "011-23372190, Ext: 6886",
    },
  },
  {
    sno: 15,
    cpio: {
      name: "Shri Ankit Verma",
      designation: "Dy. Administrator (Finance - III)",
      phone: "011-23372162, Ext: 6712",
      email: "dyadminf2-dbn@gov.in",
    },
    subject: [
      "All financial matters related to BharatNet Phase-I.",
      "All matters pertaining to CSC projects (Wi-Fi, LMC, O&M workflows).",
      "Parliamentary Standing Committee and Estimate Committee financial alignments.",
      "Preparation of Audit paras, ATN reports, DAP compilations, and closed schemes.",
    ],
    faa: {
      name: "Dr. Sanjay Kumar",
      designation: "Joint Administrator (Finance), DBN",
      address: "Ministry of Communications, DoT, Sanchar Bhawan, New Delhi-110001",
      email: "jaf.dbn-dot@gov.in",
      phone: "011-23372190, Ext: 6886",
    },
  },
];

export default function RTIPage() {
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredDirectory = RTI_DIRECTORY.filter((item) => {
    const query = searchQuery.toLowerCase();
    return (
      item.cpio.name.toLowerCase().includes(query) ||
      item.cpio.designation.toLowerCase().includes(query) ||
      item.subject.some((s) => s.toLowerCase().includes(query)) ||
      item.faa.name.toLowerCase().includes(query)
    );
  });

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
              <span className="text-white font-medium">RTI</span>
            </nav>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-[34px] font-bold text-white tracking-tight leading-[1.15]">Right to Information (RTI)</h1>
            <div className="w-16 h-1 my-5" style={{ background: T.saffron, borderRadius: 1 }} />
            <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
              Statutory transparency framework identifying designated CPIOs, Appellate Authorities, and structural allocation of subject portfolios.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: WORKSPACE INFORMATION INTERFACE ── */}
      <main className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50 flex-1">
        <div className="max-w-7xl mx-auto lg:px-10 space-y-8">
          
          {/* INTRODUCTION BOX */}
          <section className="bg-white border border-gray-200 p-6 flex flex-col md:flex-row gap-5 items-start shadow-sm" style={{ borderRadius: T.radiusCard }}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: T.primaryLt }}>
              <ShieldAlert size={22} style={{ color: T.primary }} />
            </div>
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-gray-900 tracking-tight">Introduction</h3>
              <p className="text-[15px] text-gray-600 leading-relaxed font-normal">
                Any citizen of India seeking any information relating to the **Digital Bharat Nidhi (DBN) Fund**, an attached office of the Department of Telecommunications (DoT), may address his or her application to officers designated as **Central Public Information Officer (CPIO)** in pursuance of section 5(1) of the{" "}
                <a 
                  href="https://rti.gov.in/RTI%20Act,%202005%20(Amended)-English%20Version.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-bold underline transition-colors"
                  style={{ color: T.primary }}
                >
                  Right to Information Act, 2005.
                </a>
              </p>
            </div>
          </section>

          {/* DYNAMIC SEARCH DIRECTORY CONTROLLER */}
          <section className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-md font-bold text-gray-900 tracking-tight uppercase">In respect of Finance and Technical wings</h3>
                <p className="text-xs text-gray-400 font-medium">Designated CPIOs &amp; First Appellate Authorities (FAAs)</p>
              </div>
              
              {/* Search Bar */}
              <div className="relative w-full md:w-80">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by Name, Portfolio..."
                  className="w-full pl-9 pr-4 py-2 text-xs font-medium bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-1 text-gray-800"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* DIRECTORY LISTING CONTAINER */}
            <div className="overflow-x-auto border border-gray-200 rounded-xl bg-white shadow-sm">
              <table className="w-full text-left border-collapse min-w-[900px]">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-700 tracking-wide uppercase">
                    <th className="p-4 text-center w-16">#</th>
                    <th className="p-4 w-64">Details of CPIO</th>
                    <th className="p-4">Subject Matter / Portfolio</th>
                    <th className="p-4 w-72">First Appellate Authority (FAA)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-sm font-medium text-gray-600 antialiased">
                  {filteredDirectory.length > 0 ? (
                    filteredDirectory.map((row) => (
                      <tr key={row.sno} className="hover:bg-gray-50/50 transition-colors items-start">
                        <td className="p-4 text-center font-bold text-gray-400 border-r border-gray-100 bg-gray-50/20">{row.sno}</td>
                        
                        {/* CPIO Column */}
                        <td className="p-4 border-r border-gray-100 align-top space-y-2">
                          <div className="flex items-start gap-2">
                            <User size={14} className="mt-0.5 text-gray-400 shrink-0" />
                            <div>
                              <div className="font-bold text-gray-900 leading-snug">{row.cpio.name}</div>
                              <div className="text-xs text-gray-400 font-bold">{row.cpio.designation}</div>
                            </div>
                          </div>
                          <div className="space-y-1 pt-1 border-t border-gray-100 border-dashed text-xs">
                            {row.cpio.phone !== "N/A" && (
                              <div className="flex items-center gap-1.5 text-gray-500">
                                <Phone size={12} className="text-gray-400" />
                                <span>{row.cpio.phone}</span>
                              </div>
                            )}
                            {row.cpio.email !== "N/A" && (
                              <div className="flex items-center gap-1.5 text-gray-500 break-all">
                                <Mail size={12} className="text-gray-400" />
                                <a href={`mailto:${row.cpio.email}`} className="hover:underline text-blue-600 font-semibold">{row.cpio.email}</a>
                              </div>
                            )}
                          </div>
                        </td>

                        {/* Subject Matter Column */}
                        <td className="p-4 border-r border-gray-100 align-top">
                          <ul className="list-disc pl-4 space-y-1.5 text-xs text-gray-600 font-normal leading-relaxed">
                            {row.subject.map((bullet, i) => (
                              <li key={i}>{bullet}</li>
                            ))}
                          </ul>
                        </td>

                        {/* FAA Column */}
                        <td className="p-4 align-top space-y-2 bg-gray-50/10">
                          <div>
                            <div className="font-bold text-gray-900 leading-snug">{row.faa.name}</div>
                            <div className="text-xs text-gray-500 font-semibold">{row.faa.designation}</div>
                            <div className="text-[11px] text-gray-400 font-medium leading-tight mt-1">{row.faa.address}</div>
                          </div>
                          <div className="space-y-1 pt-1.5 border-t border-gray-200 border-dashed text-xs">
                            {row.faa.phone !== "N/A" && (
                              <div className="flex items-center gap-1.5 text-gray-500">
                                <Phone size={12} className="text-gray-400" />
                                <span>{row.faa.phone}</span>
                              </div>
                            )}
                            {row.faa.email !== "N/A" && (
                              <div className="flex items-center gap-1.5 text-gray-500 break-all">
                                <Mail size={12} className="text-gray-400" />
                                <a href={`mailto:${row.faa.email}`} className="hover:underline text-blue-600 font-semibold">{row.faa.email}</a>
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="p-10 text-center text-sm font-semibold text-gray-400">
                        No designated officers found matching your query.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}