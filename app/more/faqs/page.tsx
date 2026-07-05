"use client";

import * as React from "react";
import Link from "next/link";
import NextImage from "next/image";
import { ChevronDown, Search, Mail, HelpCircle as QuestionIcon } from "lucide-react";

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
   FAQ DATA ENGINE (Structured Tab-wise)
   ══════════════════════════════════════════════════════════════════════ */
const FAQ_DATA = [
  {
    tabId: "dbn",
    tabTitle: "Digital Bharat Nidhi",
    questions: [
      {
        q: "What is Digital Bharat Nidhi (DBN)?",
        a: "Digital Bharat Nidhi (DBN) is a fund established by the Department of Telecommunications under the Telecommunications Act, 2023, in place of the Universal Service Obligation Fund (USOF)."
      },
      {
        q: "What are the Objectives of DBN?",
        a: "Objectives of Digital Bharat Nidhi are:\n• Support universal service through promoting access to and delivery of telecommunication services in underserved rural, remote and urban areas;\n• Support research and development of telecommunication services, technologies, and products;\n• Support pilot projects, consultancy assistance and advisory support towards provision of services;\n• Support introduction of telecommunication services, technologies, and products."
      },
      {
        q: "Who Oversees the Administration of DBN?",
        a: "Administration of DBN is managed by the Administrator appointed by Central Government of India."
      },
      {
        q: "What are the Powers and Functions of the Administrator of DBN?",
        a: "Powers and functions of the Administrator of DBN are provided in clause 3 of the Telecommunications (Digital Bharat Nidhi) Rules, 2024."
      },
      {
        q: "What are the Criteria for Undertaking Schemes and Projects under DBN?",
        a: "Clause 5 of the Telecommunications (Digital Bharat Nidhi) Rules, 2024 provides for the criteria for undertaking schemes and projects under DBN."
      },
      {
        q: "What is the Source of DBN Fund?",
        a: "The Telecommunications Act, 2023, provides that any sums of money attributable to the Digital Bharat Nidhi that is paid pursuant to an authorisation under section 3 of the Telecommunications Act 2023, shall be credited to the Digital Bharat Nidhi. The balance to the credit of the DBN is not lapsed at the end of the FY."
      },
      {
        q: "What is USOF?",
        a: "The Universal Service Support Policy for provision of telecom facilities in rural and remote areas of the country came into effect from 01.04.2002. The Indian Telegraph (Amendment) Act, 2003 passed by both the Houses of Parliament in December 2003 gave statutory status to the Universal Service Obligation Fund (USOF). Subsequently, the Indian Telegraph Act was amended on 29.12.2006 widening the scope of USOF to provide access to various telegraph services (including mobile services, broadband connectivity and creation of infrastructure like OFC) in rural and remote areas."
      },
      {
        q: "How the DBN is Different from USOF?",
        a: "DBN is mandated, inter-alia, to support universal service through promoting access and delivery of telecommunication service in underserved rural, remote and urban areas, whereas erstwhile USOF was mandated to provide access to telegraph services to people in the rural and remote areas."
      },
      {
        q: "What is the Treatment of USOF Balance after Creation of DBN?",
        a: "As per the Telecommunications Act, 2023, all amounts payable under licenses granted prior to the appointed day towards the Universal Service Obligation (USOF), shall be deemed to be the amounts payable towards the Digital Bharat Nidhi."
      },
      {
        q: "Who can Implement the DBN Schemes?",
        a: "The implementation of the DBN related activities is carried out by the 'implementers', i.e. the entities having valid license or registration or authorization from Central Government/ Department of Telecommunication for providing telecom services or infrastructure or any other entities as specified by the Central Government from time to time."
      },
      {
        q: "What are the Major Ongoing DBN Projects?",
        a: "The Major DBN projects are:\n• BharatNet & Amended BharatNet Program\n• Mobile Tower Projects (4G Saturation, Aspirational District Schemes, LWE Phase I & II, NER projects)\n• Telecom Technology Development Fund (TTDF)"
      }
    ]
  },
  {
    tabId: "bharatnet",
    tabTitle: "BharatNet & ABP",
    questions: [
      {
        q: "What is BharatNet/NOFN?",
        a: "The Union Cabinet approved on 25.10.2011, the National Optical Fibre Network (NOFN) project for provision of high-speed broadband connectivity through optical fiber cable in all the Gram Panchayat (GPs) of the country on non-discriminatory basis. Subsequently, the NOFN project has been renamed as BharatNet. The infrastructure created under BharatNet project is a national asset."
      },
      {
        q: "What is the Modified Strategy of BharatNet?",
        a: "For expediting the implementation of the project, a modified strategy to implement BharatNet was approved by Cabinet on 19.07.2017, which provides an optimal mix of media (OFC/Radio/Satellite) to connect Gram Panchayats; laying of fresh fibre from Block to GPs, and setting up of last mile architecture at all GPs."
      },
      {
        q: "What is BBNL?",
        a: "Bharat Broadband Network Limited (BBNL) is a Special Purpose Vehicle (SPV), set up by the Government of India under the Administrative Ministry of Communication & IT, Department of Telecommunications for the establishment, management and operation of National Optical Fibre Network (NOFN). BBNL has been incorporated on 25-02-2012 as a Public Sector Undertaking (PSU) / Company under the Companies Act."
      },
      {
        q: "For What Purpose BBNL was Set-up?",
        a: "To carry on the business of establishment, management and operation of National Optical Fibre Network (NOFN) which has been envisaged by the Government of India to provide high speed broadband connectivity to all Gram Panchayats."
      },
      {
        q: "What is the Current Status BBNL?",
        a: "Bharat Broadband Network Limited (BBNL) has been merged with Bharat Sanchar Nigam Limited (BSNL). The merger aims to expedite the rollout of the BharatNet network across rural India."
      },
      {
        q: "What is Amended BharatNet Program?",
        a: "The Union Cabinet on 04.08.2023 approved the Amended BharatNet Program, for upgradation of existing network of BharatNet Phase-I and Phase-II in ring network, creation of network in balance 47,000 GPs (approx.), Operation and Maintenance for 10 years and utilization. The connectivity to about 3.8 Lakh (approx.) non-GP villages is proposed to be provided on demand basis from their respective GPs. BSNL has been nominated as the Project Management Agency for Amended BharatNet Program."
      },
      {
        q: "What is BharatNet Phase I?",
        a: "The BharatNet Phase-I has been implemented through GPON (Gigabit Passive Optical Network) technology by using existing fibre of Central Public Sector Undertakings (CPSUs) - Bharat Sanchar Nigam Limited (BSNL), RailTel Corporation Limited (RailTel) and Power Grid Corporation of India Limited (PGCIL) and laying underground incremental fibre to bridge the connectivity gap up to the GPs."
      },
      {
        q: "What is BharatNet Phase II?",
        a: "The Cabinet approved a modified strategy for BharatNet on July 19, 2017, which integrates the implementation experience of Phase-I of the project and aligns it with the vision of Digital India. The modified strategy provides an optimal mix of media (OFC/ Radio/ satellite) to connect Gram Panchayats (GPs), each GP to be provided with up to 1 Gbps bandwidth (on wired media), laying of fresh fibre between GPs and Block, multiple implementing Models - State-led Model, Private Sector and CPSU Model, along with Last Mile connectivity in GPs through Wi-Fi or any other suitable broadband technology."
      },
      {
        q: "What are the Models Adopted Under BharatNet Project Phase-II?",
        a: "The BharatNet Phase-II implemented under following models:\n• State-led Model: Eight States namely Chhattisgarh, Gujarat, Jharkhand, Andhra Pradesh, Maharashtra, Odisha, Tamil Nadu and Telangana.\n• BBNL led Private Model: Punjab and Bihar implemented through private sector model directly by BBNL.\n• CPSU: BSNL is executing works in Madhya Pradesh, Uttar Pradesh and Sikkim.\n• Satellite: The satellite component of the Phase-II is being implemented by BSNL & BBNL."
      },
      {
        q: "What are the Salient Features of Amended BharatNet Program?",
        a: "The salient features of the program are:\n• To upgrade ~1.64 lakh GPs & to create remaining ~47 K GPs.\n• IP-MPLS network at Block and GPs with provision of Routers with 10 Gbps links in Blocks and 1 Gbps downward links at GPs.\n• O&M of ~2.64 lakh GPs with network uptime: 99% (KPIs based).\n• Minimum 25 Mbps download speed for each FTTH subscriber.\n• Target to provide 1.5 Crore FTTH connections across rural households/ institutions over a period of five years."
      },
      {
        q: "Who can be a BharatNet Udyami (BNU)?",
        a: "A BNU is a local champion, who could be a village level entrepreneur, Internet Service Provider, Self Help Group (SHG), etc."
      },
      {
        q: "What is BharatNet Udyami (BNU) Model for Providing FTTH Connections Under BharatNet?",
        a: "Under the BharatNet Udyamis (BNUs) model, BharatNet Udyamis are being used for providing and maintaining last-mile connectivity from village to household. BNUs will be given a one-time financial incentive for activating new home fibre connections."
      },
      {
        q: "How can Private Companies Participate in BharatNet?",
        a: "Private companies can participate by:\n• Leasing bandwidth and fiber from BharatNet.\n• Setting up last-mile connectivity solutions like Wi-Fi and fiber-to-the-home (FTTH)."
      },
      {
        q: "How does BharatNet contribute to Digital India?",
        a: "BharatNet is a crucial component of the Digital India Programme, facilitating E-governance services, digital banking access, telemedicine, remote working, and digital classrooms."
      },
      {
        q: "What is a FTTH Connection?",
        a: "FTTH stands for Fiber to the Home, and it's a type of broadband connection that delivers high-speed internet directly to a home or building using fiber-optic cables. FTTH offers faster download/upload speeds, greater reliability, and lower latency."
      },
      {
        q: "What is Ring Architecture using IP-MPLS UNDER BharatNet?",
        a: "The network is built in a ring shape using IP-MPLS, so if one path fails, data can take another route, ensuring a stable and reliable connection."
      }
    ]
  },
  {
    tabId: "towers",
    tabTitle: "Mobile Towers",
    questions: [
      {
        q: "What is a Mobile Tower and How Does it Work?",
        a: "A mobile tower, also known as a cell tower or base station, is a structure that houses the radio equipment needed for wireless communication between mobile devices and a mobile network core infrastructure."
      },
      {
        q: "How are 2G, 3G, 4G, and 5G Different from Each Other?",
        a: "2G brought digital voice and SMS; 3G introduced mobile broadband (up to 2 Mbps); 4G provided high-speed data (up to 1 Gbps) for HD streaming; while 5G provides ultra-fast speeds (1-10 Gbps) and ultra-low latency for IoT and advanced smart infrastructures."
      },
      {
        q: "What are the Steps taken by Government to Improve the Growth of Telecom Services?",
        a: "The DBN is implementing various schemes and projects such as BharatNet, 4G Saturation Project, Provision of Mobile Service in uncovered areas of Aspirational Districts, Left Wing Extremist Areas, Border areas, and Islands to improve telecom growth."
      },
      {
        q: "What is the Implementation Status of DBN Schemes?",
        a: "The implementation status of DBN schemes is available on DBN’s website (www.usof.gov.in)."
      },
      {
        q: "What is the Saturation 4G Mobile Coverage Scheme?",
        a: "The project provides 4G mobile services in all uncovered villages in remote and difficult areas, with provisions to dynamically include additional villages as needed."
      },
      {
        q: "What are the Schemes for Aspirational Districts?",
        a: "DBN implements two primary mobile tower projects for Aspirational Districts:\n• 7,287 villages scheme across AP, Chhattisgarh, Jharkhand, Maharashtra, and Odisha.\n• 502 uncovered villages scheme across MP, UP, Rajasthan, and Bihar."
      },
      {
        q: "What is the LWE Phase-I Scheme?",
        a: "The Mobile Connectivity in Left Wing Extremism (LWE) Affected Areas Phase-I focuses on providing mobile services and upgrading existing 2G mobile towers to 4G technology across 10 impacted states."
      },
      {
        q: "What is the LWE Phase-II Scheme?",
        a: "It is the continuation of Phase-I, extending high-speed 4G mobile coverage to additional remote Left Wing Extremism-affected regions."
      },
      {
        q: "What is the CTDP-NER Scheme?",
        a: "The Comprehensive Telecom Development Plan for the Northeastern Region (CTDP-NER) aims to provide mobile services in uncovered villages and along National Highways in all northeastern states."
      },
      {
        q: "What is the Arunachal Pradesh and Assam 2 Districts Scheme?",
        a: "This scheme aims to provide mobile services in uncovered villages of Arunachal Pradesh and two districts of Assam (Karbi Anglong and Dima Hasao)."
      },
      {
        q: "What is the Meghalaya National Highways Scheme?",
        a: "Focuses on providing 4G-based mobile services in uncovered villages and critical national highway corridors of Meghalaya."
      },
      {
        q: "What is the Andaman & Nicobar Islands Scheme?",
        a: "Improves telecom connectivity by deploying 4G mobile services in identified uncovered villages and highway sections across the A&N archipelago."
      },
      {
        q: "What is the Border Out Post and Border Intelligence Post Scheme?",
        a: "Approved in March 2023, this project provides 4G-based mobile services at 1,117 strategic locations of Border Out Posts (BOPs) and Border Intelligence Posts (BIPs) via BSNL."
      },
      {
        q: "What is the Lakshadweep Islands Scheme?",
        a: "Includes upgrading 17 existing 2G sites to 4G, installing 20 new mobile towers (including Suheli Island), and creating a 225 Km OFC network for FTTH provisioning."
      },
      {
        q: "How Many Mobile Towers Installed Under DBN?",
        a: "As on 31.03.2025, 18,305 towers have been commissioned under DBN funding, covering 24,678 villages."
      },
      {
        q: "What are Intra Circle Roaming (ICR) Rules?",
        a: "The ICR rules allow telecom service providers (TSPs like BSNL, Jio, Airtel) to share infrastructure at government-funded mobile towers, enabling seamless network handovers in remote areas."
      }
    ]
  },
  {
    tabId: "islands",
    tabTitle: "Submarine OFC (Islands)",
    questions: [
      {
        q: "What is the Comprehensive Telecom Development Project (CTDP) for Islands?",
        a: "The CTDP for Islands is a Government of India initiative to enhance telecom connectivity in Andaman & Nicobar Islands and Lakshadweep Island through Submarine OFC layouts and bandwidth augmentations."
      },
      {
        q: "What are the Objectives of CTDP for Islands Initiated?",
        a: "To improve communication infrastructure in remote island territories, provide better broadband access to residents, and seamlessly support e-governance, digital education, and healthcare portals."
      },
      {
        q: "What Specific Measures have the Ministry of Communications Implemented Under the Digital Bharat Nidhi Scheme to Improve Digital Infrastructure in Islands?",
        a: "DBN is executing the CANI (Chennai-Andaman) Submarine OFC Project, KLI (Kochi-Lakshadweep) Submarine OFC Project, 4G towers along NH-4, and comprehensive satellite transponder bandwidth augmentations."
      },
      {
        q: "Which Islands are Connected Under the Andaman & Nicobar Submarine OFC Project?",
        a: "Chennai is connected to Port Blair and seven other islands: Swaraj Dweep (Havelock), Long Island, Rangat, Little Andaman (Hutbay), Kamorta, Car Nicobar, and Great Nicobar (Campbell Bay)."
      },
      {
        q: "Which Islands are Connected Under the Kochi-Lakshadweep Submarine OFC Project?",
        a: "Connects Kochi to Kavaratti and ten other islands: Kalpeni, Agatti, Amini, Androth, Minicoy, Bangaram, Bitra, Chetlat, Kiltan, and Kadmat."
      }
    ]
  },
  {
    tabId: "ttdf",
    tabTitle: "TTDF (R&D)",
    questions: [
      {
        q: "What is the Telecom Technology Development Fund (TTDF)?",
        a: "Launched on October 01, 2022, TTDF aims to fund research and development (R&D) in rural-specific communication technologies, fostering collaboration between academia, start-ups, and the telecom industry."
      },
      {
        q: "Why is TTDF Important?",
        a: "It bridges the digital divide by building indigenous telecom technologies, supports MSMEs/startups, reduces import reliance, and creates high-value Intellectual Property Rights (IPR) within India."
      },
      {
        q: "What are the Key Features of TTDF?",
        a: "Aligned with 'Jai Anusandhan', features include milestone-based grants to Indian entities, transparent evaluation, 3rd party audits, and opening export channels for indigenous telecom products."
      },
      {
        q: "How can One Access the TTDF Guidelines?",
        a: "You can access the official TTDF guidelines document directly by visiting: https://ttdf.usof.gov.in/assets/pdf/ttdf_guidelines.pdf"
      }
    ]
  },
  {
    tabId: "others",
    tabTitle: "Others",
    questions: [
      {
        q: "What is the Difference between Internet and Broadband Connection? What Should be the Broadband Speed?",
        a: "An internet connection supports general data transmission. In India, an internet connection having a minimum download speed capability of 2 Mbps is officially classified as a Broadband connection."
      },
      {
        q: "What are the Different Methods of Providing Internet Services?",
        a: "Internet services are delivered through wireless infrastructures (2G, 3G, 4G, 5G, Wi-Fi), wireline architectures (FTTH, Copper cables), and satellite transponder beams."
      },
      {
        q: "How the Funds for Various Schemes under DBN are Generated?",
        a: "Funds are generated via the Universal Access Levy (UAL). Currently, 5% of the Adjusted Gross Revenue (AGR) is contributed by all telecom service providers toward the DBN fund."
      },
      {
        q: "What is Backhaul?",
        a: "Backhaul is the subnetwork pipeline that connects peripheral local cell sites/exchanges to the central data centers. It acts as the core spine for delivering wireline fiber routing and mobile data access."
      }
    ]
  }
];

export default function FAQPage() {
  const [activeTab, setActiveTab] = React.useState("dbn");
  const [searchQuery, setSearchQuery] = React.useState("");
  
  // ── 1. Exclusive Single ID State (Kholi hui FAQ ki ID track karne ke liye) ──
  const [activeFaqId, setActiveFaqId] = React.useState<string | null>(null);

  const toggleAccordion = (id: string) => {
    // ── 2. Agar vhi dobara click ho toh bnd, nahi toh nayi khulegi aur puraani automatically close ──
    setActiveFaqId((prev) => (prev === id ? null : id));
  };

  // Tab shift reset state logic
  const currentTabObj = FAQ_DATA.find((t) => t.tabId === activeTab) || FAQ_DATA[0];
  
  const displayedQuestions = currentTabObj.questions.filter((item) => {
    const query = searchQuery.toLowerCase();
    return item.q.toLowerCase().includes(query) || item.a.toLowerCase().includes(query);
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
              <span className="text-white font-medium">FAQs</span>
            </nav>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-[34px] font-bold text-white tracking-tight leading-[1.15]">Frequently Asked Questions</h1>
            <div className="w-16 h-1 my-5" style={{ background: T.saffron, borderRadius: 1 }} />
            <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
              Do you want to know more about Digital Bharat Nidhi (DBN)? Explore the consolidated framework FAQs below.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: LIVE METRICS FAQ WORKSPACE ── */}
      <main className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50 flex-1">
        <div className="max-w-5xl mx-auto lg:px-10 space-y-8">
          
          {/* MIDDLE SUPPORT CONTACT CTA */}
          <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg" style={{ background: T.primaryLt, color: T.primary }}>
                <QuestionIcon size={20} />
              </div>
              <div className="text-sm font-medium text-gray-600">
                Can't find the specific answer you are searching for?
              </div>
            </div>
            <a 
              href="mailto:connect-usof-dot@gov.in" 
              className="inline-flex items-center gap-1.5 text-xs font-bold text-white px-4 py-2.5 rounded transition-all shadow-sm shrink-0"
              style={{ backgroundColor: T.primary }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = T.navActive)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = T.primary)}
            >
              <Mail size={13} />
              Connect With Us
            </a>
          </div>

          {/* SEARCH BAR INPUT RIG */}
          <div className="relative w-full">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search across this category for questions or keywords..."
              className="w-full pl-11 pr-4 py-3 text-sm font-medium bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-1 text-gray-800 transition-all shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* HORIZONTAL CATEGORY SWAP TABS */}
          <div className="overflow-x-auto pb-2 flex border-b border-gray-200 gap-2 scrollbar-none">
            {FAQ_DATA.map((tab) => {
              const isSelected = activeTab === tab.tabId;
              return (
                <button
                  key={tab.tabId}
                  onClick={() => {
                    setActiveTab(tab.tabId);
                    setSearchQuery(""); 
                    setActiveFaqId(null); // Tab badalne par open FAQ clear ho jaye
                  }}
                  className="px-4 py-2.5 text-xs font-bold whitespace-nowrap border-b-2 transition-all"
                  style={{
                    borderColor: isSelected ? T.saffron : "transparent",
                    color: isSelected ? T.navActive : "#718096"
                  }}
                >
                  {tab.tabTitle.toUpperCase()}
                </button>
              );
            })}
          </div>

          {/* ACCORDION ACCELERATOR BODY */}
          <div className="space-y-3.5">
            {displayedQuestions.length > 0 ? (
              displayedQuestions.map((item, index) => {
                const uniqueId = `${activeTab}-${index}`;
                // ── 3. Check Condition: Kya ye current item open hai? ──
                const isOpen = activeFaqId === uniqueId;

                return (
                  <div 
                    key={index} 
                    className="bg-white border border-gray-200 shadow-2xs transition-all overflow-hidden" 
                    style={{ borderRadius: 8 }}
                  >
                    {/* Header Strip Toggle */}
                    <button
                      onClick={() => toggleAccordion(uniqueId)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left gap-4 transition-colors hover:bg-gray-50/50"
                    >
                      <span className="text-[14px] md:text-[15px] font-bold text-gray-800 leading-snug">
                        {item.q}
                      </span>
                      <ChevronDown 
                        size={16} 
                        className="text-gray-400 shrink-0 transition-transform duration-300"
                        style={{ transform: isOpen ? "rotate(-180deg)" : "rotate(0deg)" }}
                      />
                    </button>

                    {/* Collapsible Content Area (CSS Transitions handles animation) */}
                    <div 
                      className="transition-all duration-300 ease-in-out overflow-hidden"
                      style={{ 
                        maxHeight: isOpen ? "1000px" : "0px",
                        borderTop: isOpen ? "1px solid #F1F5F9" : "0px solid transparent"
                      }}
                    >
                      <div className="p-5 text-xs md:text-sm text-gray-600 font-normal leading-relaxed whitespace-pre-line bg-gray-50/30">
                        {item.a}
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="bg-white p-12 text-center border border-gray-200 rounded-xl text-sm font-semibold text-gray-400 shadow-2xs">
                No matching questions found in this category for your query.
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}