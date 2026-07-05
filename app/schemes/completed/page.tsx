"use client";

import * as React from "react";
import NextImage from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useLanguage } from "@/lib/i18n/i18n.context";

const Image = NextImage as any;

/* ══════════════════════════════════════════════════════════════════════
   DESIGN TOKENS — Synchronized with Core Schemes Framework Style
   ══════════════════════════════════════════════════════════════════════ */
const T = {
  primary: "#18478F",      
  navActive: "#0B3A82",     // Image standard tab active blueprint blue
  primaryLt: "#EBF2FF",
  key: "#0A2240",           // Premium Dark Key background for Top Hero
  saffron: "#F06200",
  focus: "#FFC107",
  white: "#FFFFFF",
  border: "#E4E7EC",
  radiusCard: 6,
  radiusBtn: 4,
};

/* ══════════════════════════════════════════════════════════════════════
   COMPLETED SCHEMES SYSTEM CONTEXT SCHEMA DATA
   ══════════════════════════════════════════════════════════════════════ */
const COMPLETED_SCHEMES = [
  {
    id: "rural-wireline",
    title: "Rural Wire Line Broadband",
    titleHi: "ग्रामीण वायरलाइन ब्रॉडबैंड",
    icon: "https://usof.gov.in/img/schemes/1667897489_1e5cfb3be32e690d7b49.png",
    isExternal: false,
    description: "The Rural Wireline Broadband Scheme was designed to provide wire-line broadband connectivity to rural and remote areas by leveraging the existing rural exchanges infrastructure and copper wire-line network. This scheme is being implemented at pan-India level. The objective is to make the rural and remote areas broadband enabled by facilitating the service providers in creating Broadband.",
    descriptionHi: "ग्रामीण वायरलाइन ब्रॉडबैंड योजना मौजूदा ग्रामीण एक्सचेंजों के बुनियादी ढांचे और तांबे के वायरलाइन नेटवर्क का लाभ उठाकर ग्रामीण और दूरदराज के क्षेत्रों में वायरलाइन ब्रॉडबैंड कनेक्टिविटी प्रदान करने के लिए तैयार की गई थी।",
    subProjects: [
      {
        title: "Rural Wire Line Broadband",
        url: "https://usof.gov.in/en/rural-wire-line-broadband",
        content: "The Rural Wireline Broadband Scheme was launched to provide broadband connectivity to rural & remote areas, at a speed of atleast 512 kbps, with a capacity to deliver data, voice and video services in a fixed mode. The scheme envisages providing wire-line broadband connectivity to institutional users, such as Gram Panchayats, Higher Secondary Schools and Public Health Centres, as well as individual users, located in the villages, by leveraging the existing rural exchanges infrastructure and copper wire-line network. This scheme is being implemented at a pan-India level. The objective is to make the rural and remote areas broadband enabled by facilitating the service providers in creating broadband. Universal Service Obligation (USO) Fund signed an agreement with BSNL on 20.01.2009, with a validity period of nine years. Under this scheme, BSNL was supposed to provide 888,832 wire-line broadband connections to individual users and government institutions and set up 28,672 kiosks over a period of six years, i.e., by 2015 (extended by one year from the original target of January 2014). The subsidy disbursement was provided for (i) broadband connections, Customer Premises Equipment (CPE), computer/computing devices (ii) setting up of kiosks for public access to broadband services. The estimated subsidy outflow under the scheme was Rs 1500 crore."
      }
    ]
  },
  {
    id: "amarnath",
    title: "Amarnath",
    titleHi: "अमरनाथ परियोजना",
    icon: "https://usof.gov.in/img/schemes/1667911723_06de0bed7cb2b12a308b.png",
    isExternal: false,
    description: "The project was envisaged to create telecom infrastructure for providing mobile services along the route of Shri Amarnath Ji Yatra.",
    descriptionHi: "इस परियोजना की परिकल्पना श्री अमरनाथ जी यात्रा के मार्ग में मोबाइल सेवाएं प्रदान करने के लिए दूरसंचार बुनियादी ढांचा तैयार करने के लिए की गई थी।",
    subProjects: [
      {
        title: "Amarnath",
        url: "https://usof.gov.in/en/amarnath",
        content: "The project was approved for developing network infrastructure and provioding high quality mobile services along the route of Shri Amarnath Ji Yatra. The subsidy for capital and operating expenses net of revenue incurred on the project by Bharat Sanchar Nigam Limited (BSNL) each year since 2010, was provisioned to be funded by the Universal Services Obligation Fund (USOF). Department of Telecommunications (DoT) agreed to disburse an amount of Rs 6.91 crore to BSNL from 2010 to 2015 and as per the provision made under Rule 525, Sub-Rule 2, Clause III, Item d, of the Indian Telegraph (Amendment) Rules, 2015 that came into force on 12.05.2010."
      }
    ]
  },
  {
    id: "sanchar-shakti",
    title: "Sanchar Shakti",
    titleHi: "संचार शक्ति",
    icon: "https://usof.gov.in/img/schemes/1667911651_95ce52dd3070b3b75ef4.png",
    isExternal: false,
    description: "“Sanchar Shakti” was launched as a programme of pilot projects aimed at facilitating women Self Help Group (SHG) members with the access to ICT enabled services and their contribution towards ICT enabling services.",
    descriptionHi: "“संचार शक्ति” को पायलट परियोजनाओं के एक कार्यक्रम के रूप में शुरू किया गया था जिसका उद्देश्य महिला स्वयं सहायता समूह (SHG) के सदस्यों को आईसीटी सक्षम सेवाओं तक पहुंच प्रदान करना था।",
    subProjects: [
      {
        title: "Sanchar Shakti",
        url: "https://usof.gov.in/en/sanchar-shakti",
        content: "“Sanchar Shakti” is a programme of pilot projects aimed at facilitating women Self Help Group (SHG) members with the access to ICT enabled services and their contribution towards ICT enabling services. The projects under the scheme comprises: a) provisioning of subsidized mobile Value Added Services (mVAS) subscriptions to SHG members which are valid for at least a year, b) setting up of SHG members run mobile repair centers in rural areas, c) setting up of SHG run modem repair centers in rural areas, and, d) setting up of SHG run solar-based mobile phone or fixed wireless terminal (phones) charging centres in rural areas. A total of 15,050 women members of different SHGs were targeted under the scheme and were to be covered under the mobile VAS projects. The projects identified and implemented under the programme will contribute to women empowerment through connectivity, information, skills, increased revenue and employment opportunities for rural women through better access to information and markets and their participation in running local repair facilities or charging centres."
      }
    ]
  },
  {
    id: "vpt",
    title: "Village Public Telephone",
    titleHi: "ग्राम सार्वजनिक दूरभाष (VPT)",
    icon: "https://usof.gov.in/img/schemes/1667912764_1538c0742dffa4c311a3.png",
    isExternal: false,
    description: "The project entails installation of new Village Public Telephones (VPTs) in replacement of Multi Access Radio Relay (MARR) VPTs followed by their operation & maintenance.",
    descriptionHi: "इस परियोजना में मल्टी एक्सेस रेडियो रिले (MARR) वीपीटी के बदले नए विलेज पब्लिक टेलीफोन (VPT) की स्थापना और उनके संचालन और रखरखाव शामिल हैं।",
    subProjects: [
      {
        title: "PROVISION OF VPTs IN UNCOVERED VILLAGES (Phase I)",
        url: "https://usof.gov.in/en/vpt-phase-1",
        content: "The project encompassed the provisioning, operation and maintenance of Village Public Terminals (VPTs) in uncovered villages. The project was effective with effect to 10.11.2004 and was valid for 8 years. The subsidy support was extended to a maximum period of 5 (five) years from the date the VPT is installed and made functional. The project had the provision of changing the location of VPTs to provide better access to the public within the geographical boundaries of the same village. However, no subsidy support was extended for relocating the VPTs by Universal Service Obligation (USO) Fund against the expenditure incurred on relocation. The USP was responsible for provisioning and operationalising of necessary equipment and systems, treatment of subscriber complaints, collection of call charges and the issue of receipt thereof, and attending to claims and damages arising out of operations."
      },
      {
        title: "VPTs MARR B",
        url: "https://usof.gov.in/en/vpts-marr-b",
        content: "The project entails installation of new Village Public Terminals (VPTs) between 01.04.02 and 30.06.03 in replacement of Multi Access Radio Relay (MARR) VPTs followed by their operation & maintenance. M/s BSNL was the Universal Service Provider (USP) of the project. The agreement with BSNL was signed in March 2004. The project was made effective on 1st April 2002 with a validity of 8 years and 3 months from 01.04.2002. The subsidy was payable as and when MARR VPT was replaced with a functional VPT made functional. The Universal Service Provider could change the location of VPTs to provide better access to the public within the same village. However no subsidy support was extended by Universal Service Obligation (USO) Fund for relocating the VPTs, against the expenditure incurred on relocation."
      },
      {
        title: "VPTs MARR A",
        url: "https://usof.gov.in/en/vpts-marr-a",
        content: "The project entails installation of new Village Public Terminals (VPTs) after 30.06.2003 in replacement of Multi Access Radio Relay (MARR) VPTs followed by their operation and maintenance. M/s BSNL was the Universal Service Provider (USP) for the project and the agreement was signed in September 2003. The project was made effective from 01.07.2003 with a validity of 9 years. The subsidy for the project was payable as and when MARR VPT was replaced by a fully functional VPT and was eligible for subsidy support upto 7 yrs from the date of replacement of MARR VPT. The Universal Service Provider could also change the location of VPTs to provide better access to the public within the same village. However, no subsidy support was extended for relocating the VPTs by Universal Service Obligation (USO) Fund against the expenditure incurred on relocation."
      },
      {
        title: "O&M of VPTs",
        url: "https://usof.gov.in/en/o-m-of-vpts",
        content: "The project entails provisioning and operation of necessary equipment and systems, treatment of subscriber complaints, collection of call charges and the issue of receipt thereof, & attending to claims and damages arising out of operations. The project was made effective on 28.03.2003 with validity of 7 years. The subsidy under this agreement is payable from the date of operation and maintenance of VPTs or 1.4.2002, whichever is later, till the duration of the agreement. Multi Access Radio Relay (MARR) VPTs, on their replacement were not be eligible for subsidy from Universal Service Obligation (USO) Fund. The Universal Service Provider could change the location of VPTs to provide better access to the public within the same village. However no payments were extended for relocating the VPTs from Universal Service Obligation (USO) Fund on the expenditure incurred on relocation."
      }
    ]
  },
  {
    id: "mobile-infra",
    title: "Mobile Infrastructure Scheme",
    titleHi: "मोबाइल इन्फ्रास्ट्रक्चर योजना",
    icon: "https://usof.gov.in/img/schemes/1667914535_28a3164b3e44fccd36a9.png",
    isExternal: false,
    description: "The scheme was envisaged for setting up and managing infrastructure sites and provisioning of mobile services in specified rural and remote areas of India.",
    descriptionHi: "यह योजना भारत के निर्दिष्ट ग्रामीण और दूरदराज के क्षेत्रों में बुनियादी ढांचा साइटों की स्थापना और प्रबंधन और mobile सेवाओं के प्रावधान के लिए परिकल्पित की गई थी।",
    subProjects: [
      {
        title: "Mobile Infrastructure Scheme",
        url: "https://usof.gov.in/en/mobile-infrastructure-scheme",
        content: "This agreement aims to set up and manage infrastructure sites and provision mobile services in specified rural and remote areas and is divided into two parts. Part - A of the Scheme is for setting up and managing infrastructure sites, and Part - B provides mobile services. The infrastructure provider (IP) was responsible for setting up, operationalising and maintaining infrastructure sites in the specified cluster(s) for the whole period of the agreement. The IP was suppose to provide the following infrastructure components: Land, Tower, Electrical Connection, Power Backup, Boundary Wall and Security Cabin. The infrastructure created was to be owned by the IP and the created infrastructure was provisioned to be shared with a maximum of 3 Universal Service Providers (USPs) to provide mobile services by installing necessary equipment. The project was made effective on 1st June 2007 and was valid for six and half years."
      }
    ]
  },
  {
    id: "rural-phone",
    title: "Rural Community Phone",
    titleHi: "ग्रामीण सामुदायिक फोन (RCP)",
    icon: "https://usof.gov.in/img/schemes/1667914881_1e36e3a93bc8b03b0ef5.jpg",
    isExternal: false,
    description: "The project was launched for installation of Rural Community Phones (RCPs) in uncovered villages with population exceeding 2000 (as per 1991 Census).",
    descriptionHi: "यह परियोजना 2000 से अधिक जनसंख्या वाले (1991 की जनगणना के अनुसार) बिना मोबाइल कवरेज वाले गांवों में ग्रामीण सामुदायिक फोन (RCP) की स्थापना के लिए शुरू की गई थी।",
    subProjects: [
      {
        title: "RURAL COMMUNITY PHONES (RCPs)",
        url: "https://usof.gov.in/en/r-c-p",
        content: "The project was launched for installation, commissioning and maintenance of Rural Community Phones (RCPs) in uncovered villages with population exceeding 2000 (as per 1991 Census). The project was effective from 30th September 2004 and was valid for 8 years. The subsidy support for the project was extended up to a maximum period of 5( five) years from the date the RCP is installed and made functional. The Universal Service Provider may change the location of RCPs to provide better access to the public within the geographical boundaries of the same village. No subsidy support for relocating the Village Public Telephones (VPTs) was made from USOF on the expenditure incurred on relocation. The USP shall be solely responsible for the provision and operation of necessary equipment and systems, treatment of subscriber complaints, collection of call charges and the issue of receipt thereof, & attending to claims and damages arising out of operations."
      }
    ]
  },
  {
    id: "rural-dels",
    title: "Rural Direct Exchange Lines",
    titleHi: "ग्रामीण डायरेक्ट एक्सचेंज लाइन्स (RDEL)",
    icon: "https://usof.gov.in/img/schemes/1667915426_79629d69df14913322bc.png",
    isExternal: false,
    description: "The project was designed to facilitate operation and maintenance of Rural Household Direct Exchange Lines (RDELs) installed in the specified Short Distance Charging Areas (SDCAs).",
    descriptionHi: "यह परियोजना निर्दिष्ट शॉर्ट डिस्टेंस चार्जिंग क्षेत्रों (SDCA) में स्थापित ग्रामीण घरेलू डायरेक्ट एक्सचेंज लाइनों (RDEL) के संचालन और रखरखाव की सुविधा के लिए डिज़ाइन की गई थी।",
    subProjects: [
      {
        title: "RDEL P",
        url: "https://usof.gov.in/en/rdel-p",
        content: "One-time subsidy support provided under Universal Service Obligation (USO) Fund in respect of about 90.5 lakh Rural Direct Exchange Lines (RDELs) installed prior to 1.4.2002. The support from USOF has been given for the period 1.4.2002 to 31.1.2004 (twenty two months) towards the difference between the TRAI prescribed rental and rental charged by the USP from the RDEL subscribers. In pursuance of TRAI recommendations dated 27th March, 2008 support is being extended to BSNL for rural wire lines installed prior to 01.04.2002 for a period of three years commencing 18th July, 2008. (Date of notification of enabling amendment to the Indian Telegraph Rules). The quantum of support shall be Rs. 2000 Crores per annum."
      },
      {
        title: "RDEL A-X",
        url: "https://usof.gov.in/en/rdel-a-x",
        content: "The project scope entails provisioning and maintenance of Rural Household Direct Exchange Lines (RDELs) in specified Short Distance Charging Areas (SDCAs) installed with effect from 01.04.2005. The validity of the agreement was for 5 years from the effective date of 01.04.2005. Subsidy was deemed payable towards RDELs installed between 1.4.2005 and 31.3.2007. The equated annual subsidy wherever payable was to be given up to a maximum period of validity of the agreement. The USP received subsidy only for net additions of RDELs in a local exchange area, ie., number of RDELs added after making adjustments of RDELs closed permanently on account of non-payment or shift out of the local exchange area. Provisions were provided to shift RDELs within the concerned Short Distance Charging Area (SDCA) during the validity of the agreement as per the demand of the customer. No subsidy support towards shifting of RDELs was provided to the USP."
      },
      {
        title: "RDEL B",
        url: "https://usof.gov.in/en/rdel-b",
        content: "The project was designed to facilitate operation and maintenance of Rural Household Direct Exchange Lines (RDELs) installed between 01.04.2002 and 31.3.2005 in the specified Short Distance Charging Areas (SDCAs). The project was effective from 01.04.2002 and was valid for 8 years. PCOs, RCPs and WLL Mobile including other mobile connections were not qualified as RDELs under the project. RDELs installed on landlines as also on any wireless technology and having fixed wireless terminals (FWTs) as subscriber end equipment qualify for subsidy support under the project. Under the project, payment of a one-time front-loaded subsidy (FLS) was made only for net additions of RDELs in a local exchange area. The subsidy was payable towards RDELs installed between 01.04.2002 and 31.03.2005. The equated annual subsidy, wherever payable, was to be given up to a maximum period of 5 years from the date of installation of these RDELs."
      }
    ]
  },
  {
    id: "solar-charging",
    title: "Solar Mobile Charging Facilities",
    titleHi: "सौर मोबाइल चार्जिंग सुविधाएं",
    icon: "https://usof.gov.in/img/schemes/1667915634_263ca92afc2fa0c888d2.png",
    isExternal: false,
    description: "The scheme is to provide solar photo voltaic based mobile phone charging facilities across 5000 select villages by augmenting Centralised Solar Charging Stations (CSCS) under the Lighting A Billion Lives (LaBL) scheme of The Energy and Resources Institute (TERI).",
    descriptionHi: "इस योजना का उद्देश्य द एनर्जी एंड रिसोर्सेज इंस्टीट्यूट (TERI) की लाइटिंग ए बिलियन लाइव्स (LaBL) योजना के तहत केंद्रीयकृत सौर चार्जिंग स्टेशनों (CSCS) को बढ़ाकर 5000 चुनिंदा गांवों में सौर फोटो वोल्टाइक आधारित मोबाइल फोन चार्जिंग सुविधाएं प्रदान करना है।",
    subProjects: [
      {
        title: "SOLAR MOBILE CHARGING FACILITIES",
        url: "https://usof.gov.in/en/solar-mobile-charging-facilities",
        content: "The project was launched to provide solar photo voltaic based mobile phone charging facilities across 5000 villages by augmenting centralized Solar Charging Stations (CSCS). USOF signed an agreement with The Energy and Resources Institute (TERI) on 29.04.2010 for four years. As per agreement, TERI was entrusted with the responsibility of establishing the charging facilities in villages, which were either un-electrified, or electrified with per day electricity supply of less than 6 hours. Before installing the charging facilities, TERI verified the availability of the mobile users in the select villages. TERI was solely responsible for the provision and operation of necessary equipment and systems, training and handholding of local institutions, treatment of customer complaints, collection of usage charges and issuing of receipts if any, thereof, attending to claims and damages arising out of his operations. The tariff packages were prescribed in the agreement signed."
      }
    ]
  },
  {
    id: "completed-towers",
    title: "Mobile Tower",
    titleHi: "मोबाइल टावर परियोजना",
    icon: "https://usof.gov.in/img/schemes/1690446495_7a386d0bd6a037ddb5aa.png",
    isExternal: false,
    description: "Provisioning of mobile infrastructure and services across border terrains and critical security core components.",
    descriptionHi: "सीमावर्ती क्षेत्रों और महत्वपूर्ण सुरक्षा कोर घटकों में मोबाइल बुनियादी ढांचे और सेवाओं का प्रावधान।",
    subProjects: [
      {
        title: "354 Uncovered Villages Project",
        url: "https://usof.gov.in/en/354-uncovered-villages-project",
        content: "The scheme was planned for provisioning of mobile services in 354 uncovered villages in the border areas of Jammu and Kashmir, Ladakh, Himachal Pradesh, Uttar Pradesh, Bihar, Rajasthan, Gujarat, Uttarakhand and other priority areas by installing 354 mobile towers at a cost of Rs 336.89 crore. An agreement was signed on 28.04.2020 with implementing agency M/s Reliance Jio Infocomm Limited (RJIL). Certain villages were exempted later due to prior coverage, leaving only 309 villages to be covered as a part of the project."
      },
      {
        title: "Left Wing Extremism (LWE) Phase I",
        url: "https://usof.gov.in/en/left-wing-extremism-lwe-phase-i",
        content: "The project for provisioning of mobile services (2G based) in 2199 locations in left wing extremism (LWE) affected areas was approved on 20.08.2014. The work was awarded to M/s Bharat Sanchar Nigam Limited (BSNL) on a nomination basis. Under the agreement (30.09.2014), Universal Service Obligation (USO) Fund shouldered the capital expenditure for 1836 sites and operational cost for 2199 sites for five years (1836 new towers and 363 existing towers which are already installed by M/s Bharat Sanchar Nigam Limited in these areas). Subsequently, Ministry of Communications (MOC) and IT in June 2016 approved the provisioning of mobile services for additional 156 sites under the Left Wing Extremism (LWE) agreement."
      }
    ]
  },
  {
    id: "ctdp-islands",
    title: "CTDP for Islands",
    titleHi: "द्वीपों के लिए सीटीडीपी",
    icon: "https://usof.gov.in/img/schemes/1782811237_242358294c1f044a2412.png",
    isExternal: false,
    description: "Comprehensive Telecom Development Project (CTDP) for islands aims to provide connectivity to Andaman and Nicobar Islands and Lakshadweep via Submarine Optical Fiber Cable and Bandwidth Augmentation to the Island groups.",
    descriptionHi: "द्वीपों के लिए व्यापक दूरसंचार विकास परियोजना (CTDP) का उद्देश्य सबमरीन ऑप्टिकल फाइबर केबल और बैंडविड्थ संवर्धन के माध्यम से अंडमान और निकोबार द्वीप समूह और लक्षद्वीप को कनेक्टिविटी प्रदान करना है।",
    subProjects: [
      {
        title: "Submarine OFC Connectivity to Andaman and Nicobar Islands",
        url: "https://usof.gov.in/en/submarine-ofc-connectivity-to-andaman-and-nicobar-islands",
        content: "The project of connecting Chennai with Port Blair and other islands of Andaman and Nicobar Islands, viz., Swaraj Deep (Havelock), Long Island, Rangat, Little Andaman (Hutbay), Kamorta, Car Nicobar & Great Nicobar (Campbell Bay) through 2312 km long Submarine Optical Fiber Cable (OFC) was approved on 21.09.2016. The project was commissioned during August 2020 and September 2020. Bharat Sanchar Nigam Limited (BSNL) is the Project Execution Agency to set up and provide the network and associated infrastructure and is solely responsible for tendering, monitoring of permits other than environment clearance and CRZ clearances including procurement of equipment and supply contract management, project implementation, testing and commissioning. As per approval of Telecom Commission dated 01.05.2018, the capital expenditure of the project is Rs 947.283 crore and the operational cost of the project is Rs 46.84 crore per year for 5 years. The total cost of the project is Rs 1224 crore."
      },
      {
        title: "Augmentation of Bandwidth in Andaman and Nicobar Islands",
        url: "https://usof.gov.in/en/augmentation-of-bandwidth-in-andaman-and-nicobar-islands",
        content: "The work of augmentation of satellite bandwidth from 2Gbps to 4Gbps in Andaman and Nicobar Islands was awarded to BSNL on a nomination basis. The CAPEX of Rs 36.39 crore (plus applicable taxes) is being funded by Universal Service Obligation (USO) Fund, while OPEX (Satellite Transponder charges) is being funded by the Ministry of Home Affairs (MHA)/Union Territory (UT) administration of Andaman and Nicobar Islands."
      },
      {
        title: "4G based Mobile services in Andaman and Nicobar Islands",
        url: "https://usof.gov.in/en/4g-based-mobile-services-in-andaman-and-nicobar-islands",
        content: "An agreement was signed between Universal Service Obligation (USO) Fund and M/s Reliance Jio Infocomm Limited (RJIL) on 15.03.2021 for setting up of 82 towers to provide 4G mobile services in identified 85 uncovered villages with a population of more than equal to 10 people and 42 towers for providing 4G mobile services to bridge the gaps in mobile connectivity along uncovered national highways at a cost of Rs 129.58 crore."
      },
      {
        title: "Augmentation of Bandwidth in Lakshadweep Island",
        url: "https://usof.gov.in/en/augmentation-of-bandwidth-in-lakshadweep-island",
        content: "Work of augmentation of satellite bandwidth from 318 Mbps to 1.71 Gbps in Lakshadweep Islands was awarded to BSNL on a nomination basis. The CAPEX of Rs 28.26 crore plus applicable taxes is being funded by USO Fund while OPEX (Satellite Transponder charges) is being funded by the MHA/UT Administration of Lakshadweep Islands."
      },
      {
        title: "Submarine OFC Connectivity to KLI",
        url: "https://usof.gov.in/en/submarine-ofc-connectivity-to-lakshadweep-islands",
        content: "The project of providing connectivity between Kochi and Lakshadweep Islands through Submarine Optical Fibre Cable (OFC) was approved on 09.12.2020. The project comprises islands of Kavarati and ten other islands from Lakshadweep, viz., Kalpeni, Agatti, Amini, Androth, Minicoy, Bangaram, Bitra, Chetlat, Kiltan and Kadmat. The project is targeted to be implemented within 1000 days from the date of announcement by Hon’ble Prime Minister on 15.08.2020. Total financial implication is about Rs 1072 crore (excluding taxes), which includes capital expenditure of Rs 837 crore to be funded by Universal Service Obligation (USO) Fund and operational expenditure of Rs. 235 Crore for 5 years is to be funded by Ministry of Home Affairs/Union Territory (UT) administration of Lakshadweep Islands. BSNL was nominated as the Project Execution Agency and TCIL was appointed as technical consultant. The project is completed."
      },
      {
        title: "4G services in Lakshadweep",
        url: "https://usof.gov.in/en/4g-services-in-lakshadweep",
        content: "Hon’ble MoC provided approval in Nov-2021 for the award of the work for augmentation of Telecom infrastructure in Lakshadweep islands to BSNL on nomination basis at the total cost of Rs. 60.61 Cr. The works includes: (i) Upgradation of 17 existing 2G towers sites to 4G mobile services at the cost of Rs.16.91Cr. with target date of completion as 26.11.2023. (ii) Installation of additional 20 new mobile tower sites (including Suheli Island) for provision of 4G mobile services at the cost of Rs.18.81Cr. with target date of completion as 26.11.2023. Project is Completed."
      }
    ]
  },
  {
    id: "ctdp-ner-completed",
    title: "CTDP for NER",
    titleHi: "पूर्वोत्तर क्षेत्र के लिए सीटीडीपी",
    icon: "https://usof.gov.in/img/schemes/1782806157_7f1b827665606c1f6159.png",
    isExternal: false,
    description: "The Government approved a proposal to implement a Comprehensive Telecom Development Plan (CTDP) for the North-Eastern Region. The project aims at providing mobile coverage to the States of Arunachal Pradesh, Assam, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim and Tripura.",
    descriptionHi: "सरकार ने उत्तर-पूर्वी क्षेत्र के लिए व्यापक दूरसंचार विकास योजना (CTDP) लागू करने के प्रस्ताव को मंजूरी दी। इसका उद्देश्य पूर्वोत्तर राज्यों में mobile कवरेज प्रदान करना है।",
    subProjects: [
      {
        title: "Uncovered Villages and National Highway (NH) sites",
        url: "https://usof.gov.in/en/uncovered-villages-and-national-highway-nh-sites",
        content: "Agreement(s) were signed on 08.12.2017 with the Bharti Airtel Limited/Bharti Hexacomm Limited (i.e USP) for provision of Mobile Services in Identified Uncovered Villages & Along National Highways in Assam, Sikkim, Manipur, Mizoram, Nagaland, Tripura and Arunachal Pradesh (National Highways only). The subsidy support to USP from Universal Service Obligation Fund under the agreement(s) is ₹1655.66 crore for covering 2128 villages and along National Highways by installing 2004 mobile towers. All feasible mobile towers (i.e. 1358) have been commissioned under the agreement(s). The remaining towers could not be commissioned due to pre-existence of mobile coverage, population migrated, pending forest/defence clearances, villages washed out, villages not found, accessibility issues, etc. Project is Completed."
      }
    ]
  }
];

export default function CompletedSchemesPage() {
  const { lang } = useLanguage() as { lang?: string };
  const [activeScheme, setActiveScheme] = React.useState(COMPLETED_SCHEMES[0]);
  const [activeSubTab, setActiveSubTab] = React.useState(0);
  const isHindi = lang === "hi";

  const contentSectionRef = React.useRef<HTMLDivElement>(null);
  
  // ── REFINED LOGIC: Initial load par auto-scroll rokne ke liye Ref ──
  const isFirstRender = React.useRef(true);

  React.useEffect(() => {
    setActiveSubTab(0);
    
    // Agar ye pehli baar render ho raha hai, toh flag ko false karein aur scroll skip karein
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    
    // User jab click karega tabhi ye block chalega
    if (contentSectionRef.current) {
      const yOffset = -24; 
      const element = contentSectionRef.current;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }, [activeScheme]);

  const handleSidebarClick = (scheme: typeof COMPLETED_SCHEMES[0]) => {
    if (scheme.isExternal && (scheme as any).url) {
      window.open((scheme as any).url, "_blank", "noopener,noreferrer");
    } else {
      setActiveScheme(scheme);
    }
  };

  const activeSubProject = activeScheme.subProjects[activeSubTab];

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
              <Link href="/" className="text-white/75 hover:text-white transition-colors underline-offset-2 hover:underline">{isHindi ? "मुख्य पृष्ठ" : "Home"}</Link>
              <span className="text-white/40 select-none">/</span>
              <span className="text-white font-medium">{isHindi ? "पूर्ण योजनाएं" : "Completed Schemes"}</span>
            </nav>
          </div>

          <div className="max-w-3xl">
            <h1 className="text-[34px] md:text-[34px] font-bold text-white tracking-tight leading-[1.15] ">{isHindi ? "पूर्ण योजनाएं" : "Completed Schemes"}</h1>
            <div className="w-16 h-1 my-5" style={{ background: T.saffron, borderRadius: 1 }} />
            <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
              {isHindi ? "डिजिटल भारत निधि (DBN) के तहत सफलतापूर्वक पूरी की जा चुकी ऐतिहासिक और पूर्ण दूरसंचार परियोजनाओं का आधिकारिक संग्रह।" : "Official historical repository and dynamic framework tracking completed telecom lifelines delivered under Digital Bharat Nidhi (DBN)."}
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: WORKSPACE LAYOUT ── */}
      <main className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-white flex-1">
        <div className="max-w-7xl mx-auto lg:px-10 flex flex-col lg:flex-row gap-8 items-start">
          
          {/* LEFT SIDEBAR NAVIGATION */}
          <nav className="w-full lg:w-[280px] shrink-0 lg:sticky lg:top-6 space-y-0 border-y lg:border border-gray-200 divide-y divide-gray-200 rounded-sm" aria-label="Schemes Directory">
            {COMPLETED_SCHEMES.map((scheme) => {
              const isSelected = activeScheme.id === scheme.id;
              return (
                <button
                  key={scheme.id}
                  onClick={() => handleSidebarClick(scheme)}
                  className="w-full flex items-center justify-between p-4 transition-all text-left group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-offset-1 focus-visible:ring-[#18478F]"
                  style={{ 
                    background: isSelected ? T.navActive : T.white,
                  }}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="relative w-8 h-8 rounded-full overflow-hidden border p-0.5 shrink-0 bg-white" style={{ borderColor: T.border }}>
                      <img src={scheme.icon} alt="" className="w-full h-full object-contain rounded-full" />
                    </div>
                    <span className="font-bold text-[15px] tracking-tight antialiased" style={{ color: isSelected ? T.white : "#1A202C" }}>
                      {isHindi ? scheme.titleHi : scheme.title}
                    </span>
                  </div>
                  {scheme.isExternal && (
                    <ExternalLink size={13} className={isSelected ? "text-white/80" : "text-gray-400 group-hover:text-blue-600 shrink-0 ml-2"} />
                  )}
                </button>
              );
            })}
          </nav>

          {/* RIGHT VIEW PANEL */}
          <section ref={contentSectionRef} className="flex-1 w-full min-w-0">
            <div className="space-y-6">
              
              <div>
                <h2 className="text-[22px] font-bold text-gray-900 uppercase tracking-tight" style={{ color: T.key }}>
                  {isHindi ? activeScheme.titleHi : activeScheme.title}
                </h2>
                <div className="w-12 h-0.5 mt-2 bg-gray-200" />
              </div>

              <p className="text-[15px] text-gray-600 leading-relaxed font-normal">
                {isHindi ? activeScheme.descriptionHi : activeScheme.description}
              </p>

              {/* HORIZONTAL TABS SYSTEM */}
              {activeScheme.subProjects.length > 0 && (
                <div className="space-y-6 pt-2">
                  <div>
                    <h3 className="text-xs font-bold tracking-wider text-gray-400 uppercase mb-4">
                      {isHindi ? "परियोजनाएं" : "PROJECTS"}
                    </h3>
                    
                    <div className="flex border border-[#0B3A82] overflow-hidden" style={{ borderRadius: T.radiusCard }}>
                      {activeScheme.subProjects.map((sub, idx) => {
                        const isSubSelected = activeSubTab === idx;
                        return (
                          <button
                            key={idx}
                            onClick={() => setActiveSubTab(idx)}
                            className="px-5 py-3 text-xs md:text-[13px] font-bold transition-all duration-150 flex-1 text-center border-r last:border-r-0"
                            style={{
                              background: isSubSelected ? T.navActive : T.white,
                              color: isSubSelected ? T.white : T.navActive,
                              borderColor: "#0B3A82"
                            }}
                          >
                            {sub.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {activeSubProject && (
                    <div className="bg-white border border-gray-200 p-6 space-y-4" style={{ borderRadius: T.radiusCard }}>
                      <h4 className="text-base font-bold text-gray-900 tracking-tight uppercase">
                        {activeSubProject.title}
                      </h4>
                      <p className="text-[14px] md:text-[15px] text-gray-600 leading-relaxed font-normal antialiased">
                        {activeSubProject.content}
                      </p>
                      
                      <div className="pt-4 border-t border-dashed border-gray-100 flex justify-start">
                        <a
                          href={activeSubProject.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[13px] font-bold text-[#18478F] hover:underline"
                        >
                          {isHindi ? "विस्तृत विवरण" : "Read More"}
                          <ArrowUpRight size={14} className="mt-0.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              )}

            </div>
          </section>

        </div>
      </main>
    </div>
  );
}