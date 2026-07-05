"use client";

/*
 * WhosWhoPage.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * Digital Bharat Nidhi (DBN) — "Who's Who" Official Directory Page
 * DBIM v3 + GIGW 3.0 Compliant, matches DBN design system tokens exactly.
 * ─────────────────────────────────────────────────────────────────────────
 */

import * as React from "react";
import NextImage from "next/image";
import Link from "next/link";
import {
  Mail,
  Phone,
  Printer,
  Building2,
  ShieldCheck,
  User,
  Layers,
  ChevronRight,
  Briefcase,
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

/* ══════════════════════════════════════════════════════════════════════
   DIRECTORY DATA STRUCTURE
   ══════════════════════════════════════════════════════════════════════ */
const DIRECTORY_DATA = [
  {
    category: "ADMINISTRATOR",
    categoryHi: "प्रशासक",
    id: "administrator",
    officers: [
      {
        sno: 1,
        name: "Shri Shyamal Misra",
        designation: "Administrator DBN",
        telephone: "23372144, 23372150",
        ext: "6078",
        email: "admn.dbn-dot@gov.in",
        img: "1782375433_a78a3c06b15d6717a0b6.jpg",
        profile: ""
      }
    ]
  },
  {
    category: "JOINT ADMINISTRATOR & DDG",
    categoryHi: "संयुक्त प्रशासक एवं डीडीजी",
    id: "joint-admin-ddg",
    officers: [
      {
        sno: 1,
        name: "Dr. Sanjay Kumar",
        designation: "Joint Administrator (Finance)",
        telephone: "23372190, 23372192",
        ext: "6886",
        email: "jaf.dbn-dot@gov.in",
        img: "1782382681_604998c42ead0abf9ff8.jpg",
        profile: ""
      },
      {
        sno: 2,
        name: "Dr. Mukesh Kumar Gupta",
        designation: "DDG (Policy)",
        telephone: "23036936, 23723575",
        ext: "6936",
        email: "ddgpolicy.dbn-dot@gov.in",
        img: "1782380388_6785e4cfaa1c0b6efdda.png",
        profile: "Dr. Mukesh Kumar Gupta is serving as Deputy Director General (Policy) in USOF unit of Department of Telecom..."
      },
      {
        sno: 3,
        name: "Sh. Dinesh Kumar Garg",
        designation: "DDG(ABP Implementation-I)",
        telephone: "-",
        ext: "-",
        email: "ddgabp1.dbn-dot@gov.in",
        img: "1782381578_e179d062591383cd25db.png",
        profile: ""
      },
      {
        sno: 4,
        name: "Dr. Parag Agrawal",
        designation: "DDG (TTDF)",
        telephone: "-",
        ext: "-",
        email: "ddgttdf.dbn-dot@gov.in",
        img: "1782382272_4e62313e641cad98b76c.png",
        profile: ""
      },
      {
        sno: 5,
        name: "Dr. Sanjiwan Sinha",
        designation: "PD, PMU",
        telephone: "23372136",
        ext: "6070",
        email: "pdpmu.dbn-dot@gov.in",
        img: "1782395097_1ab46d082817b6069fcd.png",
        profile: ""
      },
      {
        sno: 6,
        name: "Shri B P Sharma",
        designation: "JA(T&A)",
        telephone: "23372364",
        ext: "6740",
        email: "jat.dbn-dot@gov.in",
        img: "1782381209_35d08e42b00abff90eb4.png",
        profile: ""
      },
      {
        sno: 7,
        name: "Shri Ritesh Kavdia",
        designation: "DDG (Mobile)",
        telephone: "23723533",
        ext: "6559",
        email: "ddgmobile.dbn-dot@gov.in",
        img: "1782377619_a4e7961c345aaad94df8.jpg",
        profile: ""
      },
      {
        sno: 8,
        name: "Md. Zakir Hussain",
        designation: "DDG(ABP Implementation-II)",
        telephone: "011-23036044",
        ext: "-",
        email: "ddgabp2.dbn-dot@gov.in",
        img: "1782381785_0dd5d33b12698fada32a.jpg",
        profile: "An advisory board member and accomplished civil servant with over two decades of experience..."
      },
      {
        sno: 9,
        name: "Sh. Roopam Garg",
        designation: "DDG(Utilization)",
        telephone: "-",
        ext: "-",
        email: "ddgu.dbn-dot@gov.in",
        img: "1782381908_43220826f1e85066bf7e.png",
        profile: ""
      }
    ]
  },
  {
    category: "DEPUTY ADMINISTRATORS (FINANCE)",
    categoryHi: "उप प्रशासक (वित्त)",
    id: "deputy-admin-finance",
    officers: [
      {
        sno: 1,
        name: "Shri Sathish Kumar M C",
        designation: "Deputy Administrator (Finance - I)",
        telephone: "23372162, 23372158",
        ext: "6712",
        email: "daf1.dbn-dot@gov.in",
        img: "1782394562_b761ebc48c34ab51fbb4.jpg",
        profile: ""
      },
      {
        sno: 2,
        name: "Shri Deepanshu Agarwal",
        designation: "Deputy Administrator (Finance - II)",
        telephone: "-",
        ext: "-",
        email: "dy.admindbn@gov.in",
        img: "1782394706_d1d4622a91055a1d782f.png",
        profile: ""
      },
      {
        sno: 3,
        name: "Shri Ankit Verma",
        designation: "Deputy Administrator (Finance - III)",
        telephone: "23372162, 23372158",
        ext: "-",
        email: "dyadminf2-dbn@gov.in",
        img: "1782394804_0ea91ccf7b787a23f8d4.jpg",
        profile: ""
      }
    ]
  },
  {
    category: "DEPUTY ADMINISTRATORS (TECH & ADMIN)",
    categoryHi: "उप प्रशासक (तकनीकी एवं प्रशासन)",
    id: "deputy-admin-tech",
    officers: [
      {
        sno: 1,
        name: "Shri Sanjay Kumar",
        designation: "Deputy Administrator (T-I)",
        telephone: "011-23036838",
        ext: "-",
        email: "dat1.dbn-dot@gov.in",
        img: "1782381301_327c1ac160b68c8db100.png",
        profile: ""
      },
      {
        sno: 2,
        name: "Shri Pankaj Kumar Bhagat",
        designation: "Deputy Administrator (T-II & A)",
        telephone: "-",
        ext: "-",
        email: "dat2.dbn-dot@gov.in",
        img: "1782381405_9d0e9540d04c4f38a85c.png",
        profile: ""
      }
    ]
  },
  {
    category: "DIRECTORS & EXECUTIVE DIRECTORS",
    categoryHi: "निदेशक एवं कार्यकारी निदेशक",
    id: "directors-all",
    officers: [
      {
        sno: 1,
        name: "Shri Harikrishnan S.",
        designation: "Director (Policy)",
        telephone: "-",
        ext: "-",
        email: "dirpolicy2.dbn-dot@gov.in",
        img: "1782380540_fb624a34fab370bc3de4.jpg",
        profile: ""
      },
      {
        sno: 2,
        name: "Shri Ajay Singh Chauhan",
        designation: "Director (Policy)",
        telephone: "011-23372434",
        ext: "6357",
        email: "jtopolicy1.dbn-dot@gov.in",
        img: "1782380745_8021f2e4c9ec9e585b1e.png",
        profile: ""
      },
      {
        sno: 3,
        name: "Sh Harsh Sharma",
        designation: "Director (ABP Implementation-I)",
        telephone: "-",
        ext: "-",
        email: "dirabp1.dbn-dot@gov.in",
        img: "1782395462_aa138bf23beb7ae6f358.png",
        profile: ""
      },
      {
        sno: 4,
        name: "Shri Abhishek Sharma",
        designation: "Director (TTDF)",
        telephone: "23036132",
        ext: "6132",
        email: "dirttdf1.dbn-dot@gov.in",
        img: "1782382377_16e3f8c18a9435121591.png",
        profile: ""
      },
      {
        sno: 5,
        name: "Shri Ravi Kumar Mathur",
        designation: "Director(TTDF-II)",
        telephone: "-",
        ext: "-",
        email: "dirttdf2.dbn-dot@gov.in",
        img: "1782382562_fb4e6025e7077ded62d4.jpg",
        profile: ""
      },
      {
        sno: 6,
        name: "Shri Robin Kumar Lakhanpal",
        designation: "Director (PMU)",
        telephone: "-",
        ext: "-",
        email: "dirpmu.dbn-dot@gov.in",
        img: "1782382170_43af71c4ab026b1fef93.jpg",
        profile: ""
      },
      {
        sno: 7,
        name: "Shri Mohd. Aftab Alam",
        designation: "Director (M-1)",
        telephone: "0111-23724623",
        ext: "-",
        email: "dirmob1.dbn-dot@gov.in",
        img: "1782378732_0587b2124f85ff53e7dc.jpg",
        profile: ""
      },
      {
        sno: 8,
        name: "Shri Arun Kumar Yadav",
        designation: "Director (M-2)",
        telephone: "24668552",
        ext: "-",
        email: "dirmob2.dbn-dot@gov.in",
        img: "1782380134_9073fcb566685331b84d.jpg",
        profile: ""
      },
      {
        sno: 9,
        name: "Shri Narendra Kumar Oza",
        designation: "Director (M-3)",
        telephone: "23753039",
        ext: "6489",
        email: "dirmob3.dbn-dot@gov.in",
        img: "1782377773_18776adeae88a7964ee5.png",
        profile: ""
      },
      {
        sno: 10,
        name: "Shri Arun Gupta",
        designation: "Director (Utilization)",
        telephone: "23372434",
        ext: "6357",
        email: "diru.dbn-dot@gov.in",
        img: "1782382061_c847d5945985768c1a3b.jpg",
        profile: ""
      },
      {
        sno: 11,
        name: "Shri Shailesh Hiteshi",
        designation: "Assistant Administrator (Finance)",
        telephone: "7876178892",
        ext: "-",
        email: "aaf.dbn-dot@gov.in",
        img: "1782394935_74051b84e9a0f82e929f.jpg",
        profile: ""
      }
    ]
  }
];

export default function WhosWhoPage() {
  const { t, lang } = useLanguage() as { t: (k: string) => string; lang?: string };
  const isHindi = lang === "hi";

  return (
    <div className="flex flex-col min-h-screen" style={{ background: T.white }}>
      
      {/* ── SECTION 1: HERO CONTAINER ── */}
      <section
        className="relative w-full overflow-hidden border-b px-4 sm:px-6 lg:px-8"
        style={{ background: T.key, borderColor: T.border }}
        aria-label="Who's Who Directory Banner"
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
                {isHindi ? "मुख्य पृष्ठ" : "Home"}
              </Link>
              <span className="text-white/40 text-[13px] select-none" aria-hidden="true">/</span>
              <span className="text-white text-[13px] font-medium">
                {isHindi ? "कौन क्या है" : "Who's Who"}
              </span>
            </nav>
          </div>

          <div className="max-w-3xl">
            <h1
              className="text-[34px] md:text-[34px] font-bold text-white tracking-tight leading-[1.15] "
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {isHindi ? "कौन क्या है" : "Who's Who"}
            </h1>
            <div className="w-16 h-1 my-5" style={{ background: T.saffron, borderRadius: 1 }} />
            <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
              {isHindi 
                ? "डिजिटल भारत निधि (DBN) के वरिष्ठ अधिकारियों और संगठनात्मक संरचना की आधिकारिक निर्देशिका।" 
                : "Official directory and structural blueprint of the core administration and leadership driving Digital Bharat Nidhi (DBN)."}
            </p>
          </div>
        </div>
      </section>

      {/* ── STICKY QUICK ANCHORS NAV ── */}
      <nav
        aria-label="Directory sections"
        className="w-full border-b sticky top-0 z-30 backdrop-blur-sm shadow-sm px-4 sm:px-6 lg:px-8"
        style={{ background: "rgba(255,255,255,0.96)", borderColor: T.border }}
      >
        <div className="max-w-7xl mx-auto px-0 lg:px-10">
          <ul className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-none" role="list">
            {DIRECTORY_DATA.map((sec) => (
              <li key={sec.id} className="shrink-0">
                <a
                  href={`#${sec.id}`}
                  className="inline-flex items-center px-3 py-1.5 text-[12.5px] font-semibold whitespace-nowrap
                             transition-all hover:bg-[#EBF2FF] focus-visible:outline-none focus-visible:ring-2"
                  style={{ color: T.primary, borderRadius: T.radiusBtn, outlineColor: T.focus }}
                >
                  {isHindi ? sec.categoryHi : sec.category}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* ── CORE DIRECTORY CONTAINER ── */}
      <main className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto px-0 lg:px-10 space-y-14">
          
          {DIRECTORY_DATA.map((section) => (
            <div key={section.id} id={section.id} className="scroll-mt-24 space-y-6">
              
              {/* Category Section Header */}
              <div className="border-b pb-3 flex items-center justify-between border-gray-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-1.5 h-6 rounded-sm" style={{ background: T.saffron }} />
                  <h2 
                    className="text-lg md:text-xl font-bold tracking-tight text-slate-900 uppercase"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {isHindi ? section.categoryHi : section.category}
                  </h2>
                </div>
                <span className="text-xs font-semibold text-gray-400 bg-gray-50 px-2.5 py-1 rounded border border-gray-100">
                  {section.officers.length} {isHindi ? "अधिकारी" : "Officers"}
                </span>
              </div>

              {/* Responsive Grid System */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {section.officers.map((officer) => (
                  <div
                    key={officer.sno}
                    className="flex flex-col sm:flex-row gap-5 p-5 transition-all hover:shadow-md border"
                    style={{
                      background: T.white,
                      borderColor: T.border,
                      borderRadius: T.radiusCard,
                    }}
                  >
                    {/* Thumbnail Column */}
                    <div className="shrink-0 flex sm:flex-col items-center justify-center sm:justify-start">
                      <div 
                        className="relative w-28 h-28 sm:w-32 sm:h-32 bg-slate-50 overflow-hidden border shadow-inner"
                        style={{ borderRadius: "50%", borderColor: T.border }}
                      >
                        <Image
                          src={`https://usof.gov.in/assets/headquarter_office/${officer.img}`}
                          alt={officer.name}
                          fill
                          className="object-cover object-top transition-transform duration-300 hover:scale-105"
                          sizes="(max-w-640px) 112px, 128px"
                          unoptimized
                        />
                      </div>
                    </div>

                    {/* Meta Profile Info Content Column */}
                    <div className="flex-1 space-y-3.5">
                      <div>
                        <h3 className="text-base font-bold text-slate-900 tracking-tight leading-tight">
                          {officer.name}
                        </h3>
                        <p className="text-xs font-semibold mt-1 inline-block text-blue-800 bg-blue-50/70 border border-blue-100 px-2 py-0.5 rounded">
                          {officer.designation}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-2 pt-1 border-t border-dashed border-gray-100 text-xs text-gray-600">
                        {/* Telephone / Fax Numbers Mapping */}
                        {officer.telephone !== "-" && (
                          <div className="flex items-center gap-2">
                            <Phone size={13} className="text-slate-400" />
                            <span className="font-medium text-gray-400 select-none">{isHindi ? "दूरभाष:" : "Tel/Fax:"}</span>
                            <span className="text-gray-700 font-semibold">{officer.telephone}</span>
                          </div>
                        )}

                        {/* Internal Extension Number Block */}
                        {officer.ext !== "-" && (
                          <div className="flex items-center gap-2">
                            <Layers size={13} className="text-slate-400" />
                            <span className="font-medium text-gray-400 select-none">{isHindi ? "एक्सटेंशन:" : "Ext No:"}</span>
                            <span className="text-gray-700 font-bold">{officer.ext}</span>
                          </div>
                        )}

                        {/* Secure Clean Email Anchor */}
                        <div className="flex items-center gap-2 overflow-hidden">
                          <Mail size={13} className="text-slate-400 shrink-0" />
                          <span className="font-medium text-gray-400 select-none shrink-0">{isHindi ? "ईमेल:" : "Email:"}</span>
                          <a 
                            href={`mailto:${officer.email}`} 
                            className="text-blue-600 font-medium hover:underline truncate"
                          >
                            {officer.email}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))}

       

        </div>
      </main>
    </div>
  );
}