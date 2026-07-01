import AboutDBN from "@/components/landing/AboutDbn";
import AnnouncementTicker from "@/components/landing/AnnouncementTicker";
import DashboardGridSection from "@/components/landing/DashboardGridSection";
import DbnMedia from "@/components/landing/Dbn_media";
import MediaGallery from "@/components/landing/Gallery";
import HeroSlider from "@/components/landing/hero";
import InfographicsSection from "@/components/landing/Infographics";
import OurActivities from "@/components/landing/OurActivities";
import OurJourney from "@/components/landing/OurJourney";
import PartnersSlider from "@/components/landing/PartnersSlider";
import PmQuote from "@/components/landing/PmQuote";
import ResourcesQuickAccess from "@/components/landing/RecentDoc";
import Role from "@/components/landing/Role";
import SocialMediaFeeds from "@/components/landing/Social_media";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 font-sans dark:bg-black">
      {/* Hero Carousel Section */}
      <HeroSlider />
      
   <AnnouncementTicker/>
   <PmQuote/>
   <AboutDBN/>
   <Role/>
   <DashboardGridSection/>
   <SocialMediaFeeds/>
   <InfographicsSection/>
   {/* <ResourcesQuickAccess/> */}
   {/* <OurJourney/> */}
   {/* <OurActivities/> */}
   {/* <DbnMedia/> */}
   {/* <MediaGallery/> */}
   <PartnersSlider/>
    </div>
  );
}