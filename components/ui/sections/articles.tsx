"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { contentfulClient } from "@/lib/contentful";

type EventData = {
  date: string;
  location: string;
  title: string;
  year: string;
  description: string;
  buttonText: string;
  image: any;
};

const EventSection: React.FC = () => {
  const [event, setEvent] = useState<EventData | null>(null);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await contentfulClient.getEntries({
          content_type: "eventSection",
          limit: 1,
        });

        if (res.items.length > 0) {
          setEvent(res.items[0].fields as EventData);
        }
      } catch (error) {
        console.error("Event fetch error:", error);
      }
    };

    fetchEvent();
  }, []);

  if (!event) return null; // loader can go here

 const imageUrl = "https:" + event.image.fields.file.url;
  const imageAlt =
    event.image.fields.description ||
    event.image.fields.title ||
    "Event image";

  return (
    <section className="event-section w-full bg-white py-20">
      <h2 className="sr-only">Event Card</h2>

      <div className="container max-w-7xl mx-auto px-6">
        <article className="event-card max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-gradient-to-r from-slate-950 to-blue-900 rounded-3xl p-8 sm:p-12 lg:p-16">
          
          {/* LEFT CONTENT */}
          <div className="text-left max-w-xl">
            <p className="event-title text-lime-400 uppercase text-sm font-bold tracking-wide mb-4">
              <time>{event.date}</time>
              <span className="mx-2 text-white">|</span>
              {event.location}
            </p>

            <h2 className="text-white font-extrabold leading-tight text-3xl sm:text-4xl lg:text-5xl mb-6">
              {event.title}
              <br />
              {event.year}
            </h2>

            <p className="event-info text-slate-200 text-base sm:text-lg mb-8 max-w-md">
              {event.description}
            </p>

            <Button
              className="bg-blue-600 text-white hover:bg-blue-800 px-6 py-3 rounded-full font-semibold flex items-center gap-2"
              asChild
            >
              <a className="text-lg font-bold">
                {event.buttonText}
                <ArrowRight size={18} />
              </a>
            </Button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="image-right w-full h-64 sm:h-72 lg:h-96 overflow-hidden rounded-2xl">
            <Image
              src={imageUrl}
              alt={imageAlt}
              width={1200}
              height={600}
              priority
              className="w-full h-full object-cover"
            />
          </div>

        </article>
      </div>
    </section>
  );
};

export default EventSection;
