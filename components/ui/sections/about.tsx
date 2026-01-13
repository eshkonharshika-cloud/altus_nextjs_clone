"use client";

import React from "react";

const AboutHighlight: React.FC = () => {
  return (
    <section className="about-highlight  bg-gradient-to-r from-slate-950 to-blue-900 py-24 sm:py-22 lg:py-30 lg:px-10">
      <h2 className="sr-only">About Altus Group</h2>

      <div className="container max-w-5xl mx-auto px-6 sm:px-8 lg:px-10">
        <p className="text-white text-center py-10 text-xl sm:text-3xl lg:text-4xl font-bold leading-tight tracking-tight max-w-3xl mx-auto">
          For over 20 years, Altus has played a vital role in empowering CRE professionals with the data, analytics, and trusted advice they need to make high-stake decisions – whether to buy, sell, build, or reinvest in commercial real estate assets.
          <br />
          <br />
          The industry’s top leaders rely on our market-leading solutions and expertise to power performance and mitigate risk.
        </p>
      </div>
    </section>
  );
};

export default AboutHighlight;
