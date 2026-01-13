"use client";

import React from "react";
import { ChevronDown, Linkedin, Twitter, Facebook, Instagram } from "lucide-react";

interface FooterColumnProps {
  title: string;
  links: string[];
}

const FooterColumn: React.FC<FooterColumnProps> = ({ title, links }) => {
  return (
    <div>
      {/* Mobile accordion title */}
      <button className="flex items-center justify-between w-full lg:hidden font-semibold mb-3">
        {title}
        <ChevronDown size={16} />
      </button>

      {/* Desktop title */}
      <h4 className="hidden lg:block font-semibold mb-4">{title}</h4>

      <ul className="space-y-3 text-sm text-gray-300">
        {links.map((link) => (
          <li key={link}>
            <a href="#" className="hover:text-white">
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-b from-[#020b2d] to-[#020824] text-white">
      {/* Top section */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <div className="text-2xl font-bold tracking-wide">
              Altus Group
            </div>

            {/* Social icons */}
            <div className="flex gap-4">
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-blue-900 hover:bg-blue-100 transition"
              >
                <Linkedin size={18} />
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-blue-900 hover:bg-blue-100 transition"
              >
                <Twitter size={18} />
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-blue-900 hover:bg-blue-100 transition"
              >
                <Facebook size={18} />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-blue-900 hover:bg-blue-100 transition"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Footer columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <FooterColumn
              title="What we offer"
              links={[
                "ARGUS Intelligence",
                "ARGUS Enterprise",
                "ARGUS EstateMaster",
                "Forbury",
                "Reonomy",
                "Finance Active",
                "View all solutions",
              ]}
            />

            <FooterColumn
              title="Resources"
              links={[
                "Articles",
                "CRE Exchange podcast",
                "Webinars",
                "US CRE This Week",
              ]}
            />

            <FooterColumn
              title="Company"
              links={[
                "About us",
                "Careers",
                "Offices",
                "Contact us",
              ]}
            />

            <FooterColumn
              title="Customer support"
              links={[
                "Access Knowledge Base",
                "Submit a support ticket",
                "Live chat with support",
                "Software downloads and guides",
                "Getting started with ARGUS Intelligence",
                "Getting started with Forbury",
              ]}
            />
          </div>

          {/* Bottom links */}
          <ul className="flex flex-wrap justify-center gap-6 text-sm text-gray-400 mt-14">
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white">Terms of Use</a></li>
            <li><a href="#" className="hover:text-white">Cookie Settings</a></li>
            <li><a href="#" className="hover:text-white">Sitemap</a></li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10 py-6 text-center text-sm text-gray-400">
        © 2026 Altus Group Limited. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
