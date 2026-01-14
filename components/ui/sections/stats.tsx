"use client";

import React, { useEffect, useState } from "react";
import { contentfulClient } from "@/lib/contentful";

type StatItem = {
  value: string;
  label: string;
};

const StatsSection: React.FC = () => {
  const [stats, setStats] = useState<StatItem[]>([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await contentfulClient.getEntries({
          content_type: "statSection", // use YOUR real API ID
        });

        setStats(res.items.map((item: any) => item.fields));
      } catch (error) {
        console.error("Stats fetch error:", error);
      }
    };

    fetchStats();
  }, []);

  if (!stats.length) return null;

  return (
    <section className="stats-section bg-gradient-to-r from-slate-950 to-blue-900 py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <h3 className="text-lime-400 text-4xl sm:text-5xl lg:text-6xl font-extrabold">
                {stat.value}
              </h3>
              <p className="text-white text-sm sm:text-base tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
