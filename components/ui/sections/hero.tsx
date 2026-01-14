"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contentfulClient } from "@/lib/contentful";

type HeroData = {
  title: string;
  description: string;
  primaryButtonText: string;
  secondaryButtonText: string;
};

const HeroSection: React.FC = () => {
  const [hero, setHero] = useState<HeroData | null>(null);

  useEffect(() => {
    const fetchHero = async () => {
      try {
        const res = await contentfulClient.getEntries({
          content_type: "hero",
          limit: 1,
        });

        if (res.items.length > 0) {
          setHero(res.items[0].fields as HeroData);
        }
      } catch (error) {
        console.error("Hero fetch error:", error);
      }
    };

    fetchHero();
  }, []);

  if (!hero) return null; // or loader

  return (
    <section className="w-full min-h-[100svh] bg-gradient-to-r from-[#020617] to-[#001a70] text-white">
      <div className="max-w-7xl mx-auto px-8 sm:px-16 lg:px-32 flex items-start pt-24">
        <div className="max-w-2xl space-y-6">
          {/* TITLE */}
          <h1 className="hero-title text-white font-extrabold leading-tight text-4xl sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-6 text-slate-200 text-base sm:text-lg leading-relaxed">
            {hero.description}
          </p>

          {/* BUTTONS */}
          <div className="hero-button mt-10 flex flex-col sm:flex-row gap-4">
            <Button
              className="bg-lime-400 text-black hover:bg-blue-500 hover:text-white px-6 py-3 rounded-full font-bold flex items-center gap-2"
              asChild
            >
              <a href="#">
                {hero.primaryButtonText}
                <ArrowRight size={18} />
              </a>
            </Button>

            <Button
              variant="outline"
              className="text-white hover:text-black px-6 py-3 rounded-full font-bold flex items-center gap-2"
              asChild
            >
              <a href="#">
                {hero.secondaryButtonText}
                <ArrowRight size={18} />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
