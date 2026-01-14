"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { contentfulClient } from "@/lib/contentful";

type Article = {
  title: string;
  publishDate: string;
  image: any;
  readMoreLink: string;
};

const ArticleSection: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await contentfulClient.getEntries({
          content_type: "article", // 👈 replace with YOUR real API ID
          limit: 3,
        });

        setArticles(res.items.map((item: any) => item.fields));
      } catch (error) {
        console.error("Article fetch error:", error);
      }
    };

    fetchArticles();
  }, []);

  if (!articles.length) return null; // or skeleton loader

  return (
    <section className="article-section w-full bg-white py-20 px-6 sm:px-16 lg:px-32">
      <h2 className="sr-only">Latest insights</h2>

      <div className="container max-w-7xl mx-auto px-6">
        <div className="article-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {articles.map((article, idx) => {
            const imageUrl = "https:" + article.image.fields.file.url;
            const imageAlt =
              article.image.fields.description ||
              article.image.fields.title ||
              article.title;

            return (
              <article
                key={idx}
                className="cards bg-white rounded-xl shadow-sm hover:shadow-lg transition overflow-hidden"
              >
                {/* IMAGE */}
                <div className="card-image h-52 overflow-hidden">
                  <Image
                    src={imageUrl}
                    alt={imageAlt}
                    width={640}
                    height={420}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                {/* CONTENT */}
                <div className="card-container p-6">
                  <time
                    className="card-date block text-base text-gray-500 mb-2"
                    dateTime={article.publishDate}
                  >
                    {new Date(article.publishDate).toDateString()}
                  </time>

                  <h3 className="text-2xl font-bold text-slate-900 mb-6 leading-snug">
                    {article.title}
                  </h3>

                  <Button
                    asChild
                    variant="link"
                    className="inline-flex items-center gap-2 text-blue-600 font-bold text-lg hover:gap-3 transition-all p-0"
                  >
                    <a href={article.readMoreLink}>
                      Read more <ArrowRight size={16} />
                    </a>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ArticleSection;
