"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const ArticleSection: React.FC = () => {
  const articles = [
    {
      date: "Dec 16, 2025",
      title: "Canadian commercial real estate market update – Q3 2025",
      image: "https://www.altusgroup.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F8jgyidtgyr4v%2F6QNV6HFkDC9BmWJFos6jqZ%2Fd987a17e301264943e04986c62397338%2FInsight_758_Hero.png&w=1920&q=75",
      link: "#",
    },
    {
      date: "Dec 16, 2025",
      title: "Investors revisit US malls amid mixed consumer signals",
      image: "https://www.altusgroup.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F8jgyidtgyr4v%2F4OywSFzoCvl5MXNWUeXQrT%2F720d4d35e22678c8305117e77c5bf519%2FGettyImages-1276035945_0.25x.jpg&w=1920&q=75",
      link: "#",
    },
    {
      date: "Dec 16, 2025",
      title: "Multifamily myth busting, data, and what actually matters",
      image: "https://www.altusgroup.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F8jgyidtgyr4v%2F7p46oBUTGguDhsvXY4kg4R%2Fda92780316d0380c21520c54da215ba3%2FCRE-Exchange-Card-Banner-2025-rebrand.jpg&w=1920&q=75",
      link: "#",
    },
  ];

  return (
    <section className="article-section w-full bg-white py-20 px-6 sm:px-16 lg:px-32">
      <h2 className="sr-only">Latest insights</h2>

      <div className="container max-w-7xl mx-auto px-6">
        <div className="article-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {articles.map((article, idx) => (
            <article key={idx} className="cards bg-white rounded-xl shadow-sm hover:shadow-lg transition overflow-hidden">
              <div className="card-image h-52 overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  width={640}
                  height={420}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="card-container p-6">
                <time className="card-date block text-base text-gray-500 mb-2" dateTime="2025-12-16">
                  {article.date}
                </time>
                <h3 className="text-2xl font-bold text-slate-900 mb-6 leading-snug">{article.title}</h3>

                <Button asChild variant="link" className="inline-flex items-center gap-2 text-blue-600 font-bold text-lg hover:gap-3 transition-all p-0">
                  <a href={article.link}>
                    Read more <ArrowRight size={16} />
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArticleSection;
