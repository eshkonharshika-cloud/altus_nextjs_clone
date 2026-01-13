"use client";

import React from "react";

const StatsSection: React.FC = () => {
  return (
    <section className="stats-section bg-gradient-to-r from-slate-950 to-blue-900 py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          
          <div className="stat-card">
            <h3 className="text-lime-400 text-4xl sm:text-5xl lg:text-6xl font-extrabold">
              ~1,800
            </h3>
            <p className="text-white text-sm sm:text-base tracking-wide">
              professionals worldwide
            </p>
          </div>

          <div className="stat-card">
            <h3 className="text-lime-400 text-4xl sm:text-5xl lg:text-6xl font-extrabold">
              85+
            </h3>
            <p className="text-white text-sm sm:text-base tracking-wide">
              countries served
            </p>
          </div>

          <div className="stat-card">
            <h3 className="text-lime-400 text-4xl sm:text-5xl lg:text-6xl font-extrabold">
              20+
            </h3>
            <p className="text-white text-sm sm:text-base tracking-wide">
              years listed on TSX
            </p>
          </div>

          <div className="stat-card">
            <h3 className="text-lime-400 text-4xl sm:text-5xl lg:text-6xl font-extrabold">
              30+
            </h3>
            <p className="text-white text-sm sm:text-base tracking-wide">
              years developing CRE software
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default StatsSection;
