"use client";

import { useEffect, useState } from "react";
import TopNavbar from "@/components/ui/NavBar/Topnavbar";
import { Search } from "lucide-react";
import algoliasearch from "algoliasearch";


type MovieHit = {
  "Movie Name": string;
  Genre: string;
  Language: string;
  Votes: number;
  Year: number;
};

const client = algoliasearch(
  "JEPZYHP3MO",
  "9dc439dbc7ef19145648a40a4252df17"
);

const index = client.initIndex("indianmovies");

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<MovieHit[]>([]);

  const showDefault = query.trim() === "" || hits.length === 0;

  useEffect(() => {
    const runSearch = async () => {
      if (!query.trim()) {
        setHits([]);
        return;
      }

      try {
        const res = await index.search<MovieHit>(query);
        setHits(res.hits);
      } catch (error) {
        console.error("Algolia search error:", error);
      }
    };

    runSearch();
  }, [query]);

  return (
    <div className="min-h-screen bg-gradient-to-r from-[#020617] to-[#001a70] text-white">
      <TopNavbar />

      <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#0b1a4a,_#020617)] py-20">
        <div className="max-w-6xl mx-auto px-10">

          {/* Search Input */}
          <div className="relative flex items-center gap-3 text-lg w-full ml-10">
          <Search className="text-indigo-300" />
          
          <input
            type="text"
            placeholder="Search altusgroup.com"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent outline-none border-none text-white placeholder:text-indigo-300 pr-8"
          />

          {/* Clear Button */}
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-2 text-white/50 hover:text-white transition"
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>


          <hr className="my-6 h-px border-0 bg-white/30" />

          {/* DEFAULT CONTENT */}
          {showDefault && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-20 ">
              <div>
                <h3 className="text-lime-400 text-sm mb-5">
                  Suggested Links
                </h3>
              </div>

              <div className="md:col-span-2">
                <h3 className="text-lime-400 text-sm mb-6">
                  Recommended Insights
                </h3>
              </div>
            </div>
          )}

          {/* ALGOLIA RESULTS */}
          {!showDefault && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-20">

              {/* LEFT */}
              <div>
                <ul className="space-y-4">
                  {hits.slice(0, 5).map((hit, i) => (
                    <li key={i} className="cursor-pointer">
                      <div className="flex items-center gap-5 mb-6">
                        <div>
                          <p className="text-lg font-medium">
                            {hit["Movie Name"]}
                          </p>

                          <p className="text-sm text-indigo-300">
                            {hit.Genre} • {hit.Language}
                          </p>

                          <p className="text-sm text-white/70">
                            👍 {hit.Votes} votes | 📅 {hit.Year}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* RIGHT */}
              <div className="md:col-span-2 flex flex-col gap-7">
                {hits.slice(3, 7).map((hit, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-5 cursor-pointer"
                  >
                    <div className="w-20 h-20 bg-white/10 rounded-md flex items-center justify-center">
                      🎬
                    </div>

                    <div>
                      <p className="text-lg font-medium">
                        {hit["Movie Name"]}
                      </p>

                      <p className="text-sm text-indigo-300">
                        {hit.Genre} • {hit.Language}
                      </p>

                      <p className="text-sm text-white/70">
                        👍 {hit.Votes} votes | 📅 {hit.Year}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

        </div>
      </main>
    </div>
  );
}
