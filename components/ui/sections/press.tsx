"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contentfulClient } from "@/lib/contentful";

type PressItem = {
  title: string;
  publishDate: string;
  link?: string;
};

const PressReleaseSection: React.FC = () => {
  const [pressItems, setPressItems] = useState<PressItem[]>([]);

  useEffect(() => {
    const fetchPressReleases = async () => {
      try {
        const res = await contentfulClient.getEntries({
          content_type: "pressRelease", // 👈 replace with YOUR real API ID
          limit: 3,
          order: ["-fields.publishDate"],
        });

        setPressItems(res.items.map((item: any) => item.fields));
      } catch (error) {
        console.error("Press Release fetch error:", error);
      }
    };

    fetchPressReleases();
  }, []);

  if (!pressItems.length) return null; // or loader

  return (
    <section className="press-release bg-white px-6 py-16">
      {/* HEADER */}
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
        <h2 className="text-4xl font-bold text-blue-900">
          Press releases
        </h2>

        <Button
          asChild
          className="press-header-btn flex items-center gap-2 bg-blue-700 text-white px-10 py-2 rounded-full text-lg font-semibold hover:bg-blue-800 transition"
        >
          <a href="#">
            View all press releases <ArrowRight size={18} />
          </a>
        </Button>
      </div>

      {/* LIST */}
      <div className="container max-w-6xl mx-auto px-6">
        <div className="press-list grid grid-cols-1 md:grid-cols-3 gap-10">
          {pressItems.map((item, idx) => (
            <article key={idx} className="press-item">
              <span className="press-date block text-base text-gray-500 mb-3">
                {new Date(item.publishDate).toDateString()}
              </span>

              <h3 className="press-title text-xl font-bold text-blue-900 leading-snug">
                {item.title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PressReleaseSection;
