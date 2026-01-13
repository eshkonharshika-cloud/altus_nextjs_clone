import "./globals.css";
import React from "react";
import Topnavbar from "@/components/ui/NavBar/Topnavbar";
import MainNav from "@/components/ui/NavBar/Mainnavbar";
import HeroSection from "@/components/ui/sections/hero";
import EventSection from "@/components/ui/sections/articles";
import AboutHighlight from "@/components/ui/sections/about";
import StatsSection from "@/components/ui/sections/stats";
import PressReleaseSection from "@/components/ui/sections/press";
import Footer from "@/components/ui/footer/footer";
import ArticleSection from "@/components/ui/sections/event";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#020617] to-[#0b1220]">
      <Topnavbar />
      <MainNav />
      <HeroSection />
      <EventSection />
      <AboutHighlight />
      <StatsSection />
      <ArticleSection />
      <PressReleaseSection />
      <Footer />
      
    </div>
  )
}
