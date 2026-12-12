"use client";
import React, { useState } from "react";
import Image from "next/image";
import { FiAward, FiX } from "react-icons/fi";
import { SectionBackdrop, SectionHeader } from "@/components/PageShell";

import imgone from "../../assets/achievements/one.jpeg";
import img1 from "../../assets/achievements/1.jpg";
import img2 from "../../assets/achievements/2.jpg";
import img3 from "../../assets/achievements/3.jpg";
import img4 from "../../assets/achievements/4.jpg";
import img5 from "../../assets/achievements/5.jpg";
import img6 from "../../assets/achievements/6.jpg";
import img7 from "../../assets/achievements/7.jpg";
import img8 from "../../assets/achievements/8.jpg";
import img9 from "../../assets/achievements/9.jpg";
import img10 from "../../assets/achievements/10.jpg";
import img11 from "../../assets/achievements/11.jpg";
import img12 from "../../assets/achievements/12.jpg";
import img13 from "../../assets/achievements/13.jpg";
import img14 from "../../assets/achievements/14.jpg";

const IMAGES = [
  { imageSrc: imgone, label: "Achiever Spotlight" },
  { imageSrc: img1, label: "Achievement #1" },
  { imageSrc: img2, label: "Achievement #2" },
  { imageSrc: img3, label: "Achievement #3" },
  { imageSrc: img4, label: "Achievement #4" },
  { imageSrc: img5, label: "Achievement #5" },
  { imageSrc: img6, label: "Achievement #6" },
  { imageSrc: img7, label: "Achievement #7" },
  { imageSrc: img8, label: "Achievement #8" },
  { imageSrc: img9, label: "Achievement #9" },
  { imageSrc: img10, label: "Achievement #10" },
  { imageSrc: img11, label: "Achievement #11" },
  { imageSrc: img12, label: "Achievement #12" },
  { imageSrc: img13, label: "Achievement #13" },
  { imageSrc: img14, label: "Achievement #14" },
];

function TrophyIllustration() {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-16 h-16 lg:w-20 lg:h-20 drop-shadow-md"
      aria-hidden="true"
    >
      <path d="M30 22H66V42C66 52 58 60 48 60C38 60 30 52 30 42V22Z" fill="#2563EB" />
      <path d="M30 28H20C20 40 26 46 30 46" stroke="#60A5FA" strokeWidth="4" strokeLinecap="round" />
      <path d="M66 28H76C76 40 70 46 66 46" stroke="#60A5FA" strokeWidth="4" strokeLinecap="round" />
      <rect x="44" y="60" width="8" height="14" fill="#3B82F6" />
      <rect x="34" y="74" width="28" height="8" rx="4" fill="#1D4ED8" />
    </svg>
  );
}

function Achievements() {
  const [selected, setSelected] = useState(null);

  return (
    <main className="w-full">
      <SectionBackdrop className="py-12 sm:py-16">
        <SectionHeader
          eyebrow="Our Milestones"
          titlePrefix="Our"
          titleAccent="Achievements"
          subtitle="Celebrating the accomplishments and milestones of Code For Community members"
          handwrittenLines={["Dream • Build • Achieve"]}
          rightDecoration={<TrophyIllustration />}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 items-start">
          {IMAGES.map((item, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSelected(item)}
              className="group relative bg-white p-2.5 rounded-2xl border border-blue-100/80 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 text-left focus:outline-none"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-slate-50">
                <Image
                  src={item.imageSrc}
                  alt={item.label}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-contain group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0A1A3C]/75 backdrop-blur-sm text-white text-xs font-bold">
                  <FiAward className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Achiever</span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </SectionBackdrop>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#0A1A3C]/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-3xl p-3 sm:p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close achievement preview"
              className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-[#0A1A3C] text-white flex items-center justify-center shadow-lg hover:bg-[#1D63ED] transition-colors z-10"
            >
              <FiX className="w-5 h-5" />
            </button>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-50">
              <Image
                src={selected.imageSrc}
                alt={selected.label}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Achievements;
