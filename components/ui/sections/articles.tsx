"use client";

import React from "react";
import { ArrowRight } from "lucide-react"; 
import { Button } from "@/components/ui/button"; 
import Image from "next/image";
const EventSection: React.FC = () => {
  return (
    <section className="event-section w-full bg-white py-20">
      <h2 className="sr-only">Event Card</h2> 
      <div className="container max-w-7xl mx-auto px-6">
        <article className="event-card max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-gradient-to-r from-slate-950 to-blue-900 rounded-3xl p-8 sm:p-12 lg:p-16">
          <div className="text-left max-w-xl">
            <p className="event-title text-lime-400 uppercase text-sm font-bold tracking-wide mb-4">
              <time dateTime="2026-04-13">APRIL 13–15, 2026</time>
              <span className="mx-2 text-white">|</span>
              TERRANEA – PALOS VERDES, CA
            </p>
            <h2 className="text-white font-extrabold leading-tight text-3xl sm:text-4xl lg:text-5xl mb-6">
              Altus Connect<br />
              2026
            </h2>
            <p className="event-info text-slate-200 text-base sm:text-lg mb-8 max-w-md">
              Two days of big ideas, real conversations, and connections that drive results.
            </p>
            <Button
              className="bg-blue-600 text-white hover:bg-blue-800 px-6 py-3 rounded-full font-semibold flex items-center gap-2 max-w-xl max-h-15"
              asChild
            >
              <a className="text-lg font-bold">
                Register for Early bird tickets <ArrowRight size={18} />
              </a>
            </Button>
          </div>
          <div className="image-right w-full h-64 sm:h-72 lg:h-96 overflow-hidden rounded-2xl">

            <Image
                src="/Homepage_2.webp"
                alt="Altus Connect 2026 commercial real estate conference"
                width={1200}
                height={600}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover"
                />
          </div>
        </article>
      </div>
    </section>
  );
};

export default EventSection;
