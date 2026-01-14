"use client";

import React, { useEffect, useState } from "react";
import { contentfulClient } from "@/lib/contentful";

type AboutData = {
  description: string;
};

const AboutHighlight: React.FC = () => {
  const [about, setAbout] = useState<AboutData | null>(null);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const res = await contentfulClient.getEntries({
          content_type: "aboutHighlightSection", // MUST match API ID
          limit: 1,
        });

        if (res.items.length > 0) {
          setAbout(res.items[0].fields as AboutData);
        }
      } catch (error) {
        console.error("About Highlight fetch error:", error);
      }
    };

    fetchAbout();
  }, []);

  if (!about) return null; // or loader

  return (
    <section className="about-highlight bg-gradient-to-r from-slate-950 to-blue-900 py-24 sm:py-22 lg:py-30 lg:px-10">
      <h2 className="sr-only">About Altus Group</h2>

      <div className="container max-w-5xl mx-auto px-6 sm:px-8 lg:px-10">
        <p className="text-white text-center py-10 text-xl sm:text-3xl lg:text-4xl font-bold leading-tight tracking-tight max-w-3xl mx-auto">
          {about.description}
        </p>
      </div>
    </section>
  );
};

export default AboutHighlight;
