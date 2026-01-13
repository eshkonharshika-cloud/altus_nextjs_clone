"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button"; // shadcn/ui button

const HeroSection: React.FC = () => {
  return (
    <section className="w-full min-h-[100svh] bg-gradient-to-r from-[#020617] to-[#001a70] text-white">
        <div className="max-w-7xl mx-auto px-8 sm:px-16 lg:px-32 flex items-start pt-24">

        <div className=" max-w-2xl space-y-6">
          <h1 className="hero-title text-white font-extrabold leading-tight text-4xl sm:text-5xl lg:text-6xl">
            A leading <br />
            provider of <br />
            CRE <br />
            intelligence
          </h1>

          <p className="mt-6 text-slate-200 text-base sm:text-lg leading-relaxed">
            We connect data, analytics, applications and expertise to <br />
            power performance and mitigate risk throughout every <br />
            phase of the CRE investment lifecycle
          </p>

          <div className="hero-button mt-10 flex flex-col sm:flex-row gap-4">
            <Button
              className="bg-lime-400 text-black hover:bg-blue-500 hover:text-white px-6 py-3 rounded-full font-bold flex items-center gap-2"
              asChild
            >
              <a href="#" className="text-shadow-lg">
                Explore solution <ArrowRight size={18} />
              </a>
            </Button>

            <Button
              variant="outline"
              className="text-white hover:text-black px-6 py-3 rounded-full font-bold flex items-center gap-2"
              asChild
            >
              <a href="#">
                About us <ArrowRight size={18} />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
