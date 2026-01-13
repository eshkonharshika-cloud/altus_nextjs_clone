"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const PressReleaseSection: React.FC = () => {
  const pressItems = [
    {
      date: "Jan 6, 2026",
      title: "Altus Group Appoints Rich Sarkis as Chief Commercial Officer",
    },
    {
      date: "Dec 15, 2025",
      title: "Altus Group announces Exemptive Relief from the Ontario Securities",
    },
    {
      date: "Nov 26, 2025",
      title: "Altus Group announces commencement of substantial issuer bid",
    },
  ];

  return (
    <section className="press-release bg-white px-6 py-16">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
        <h2 className="text-4xl font-bold text-blue-900">Press releases</h2>

        <Button asChild className="press-header-btn flex items-center gap-2 bg-blue-700 text-white px-10 py-2 rounded-full text-lg font-semibold hover:bg-blue-800 transition">
          <a href="#">
            View all press releases <ArrowRight size={18} />
          </a>
        </Button>
      </div>

      <div className="container max-w-6xl mx-auto px-6">
        <div className="press-list grid grid-cols-1 md:grid-cols-3 gap-10">
          {pressItems.map((item, idx) => (
            <article key={idx} className="press-item">
              <span className="press-date block text-base text-gray-500 mb-3">{item.date}</span>
              <h3 className="press-title text-xl font-bold text-blue-900 leading-snug">{item.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PressReleaseSection;
