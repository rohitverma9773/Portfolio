import React from "react";
import socialMediaDesign from "../assets/kumar.jpg";
import post1 from "../assets/post1.png";
import post2 from "../assets/post2.1.png";
import post22 from "../assets/post2.2.png";
import post3 from "../assets/post3.png";
import post4 from "../assets/post4.png";
import post6 from "../assets/post6.png";
import post7 from "../assets/post7.png";
import post8 from "../assets/post8.png";


export default function ContentSection() {
  const items = [
    { key: "social", image: post1 },
    { key: "fashion", image: post2 },
    { key: "product", image: post22 },
    { key: "sports", image: post3 },
    { key: "instagram", image: post4 },
    { key: "course", image: socialMediaDesign },
    { key: "instagram", image: post7 },
    { key: "instagram", image: post8 },
    { key: "instagram", image: post9 },
  ];

  return (
    <section
      id="content"
      className="relative overflow-hidden bg-[#070707] text-white py-24"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top_left,rgba(74,222,128,0.16),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(34,197,94,0.08),transparent_20%)]" />

      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent_15%),linear-gradient(90deg,rgba(255,255,255,0.03),transparent_15%)]" />

      <div className="relative max-w-6xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col items-start gap-6 border-b border-white/10 pb-10">
          <div className="flex items-center gap-3">
            <span className="block h-1 w-10 rounded-full bg-lime-400" />
            <span className="text-sm uppercase tracking-[0.4em] text-zinc-400">
              Table of Contents
            </span>
          </div>

          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Explore the design stories I bring to life.
          </h2>

          <p className="max-w-3xl text-base leading-7 text-zinc-400 sm:text-lg">
            A curated selection of my graphic design work, from bold campaigns
            to refined editorial layouts and promotional visuals.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.key}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 transition-all duration-300"
            >
              {/* Hover Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-lime-400/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="relative z-10">
                {/* Image */}
                <div className="flex h-72 items-center justify-center overflow-hidden rounded-2xl bg-[#0c0c0c]">
                  <img
                    src={item.image}
                    alt={item.key}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
