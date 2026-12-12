"use client";
import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  FiCalendar,
  FiChevronDown,
  FiGrid,
  FiImage,
  FiMic,
  FiTool,
  FiX,
} from "react-icons/fi";
import { SectionBackdrop, SectionHeader } from "@/components/PageShell";
import img1 from "@/assets/gall/img1.png";
import img2 from "@/assets/gall/img2.png";
import img3 from "@/assets/gall/img3.png";
import img4 from "@/assets/gall/img4.png";
import img5 from "@/assets/gall/img5.png";
import img6 from "@/assets/gall/img6.png";
import img7 from "@/assets/gall/img7.png";
import img8 from "@/assets/gall/img8.png";
import img9 from "@/assets/gall/img9.png";
import img10 from "@/assets/gall/img10.png";
import img11 from "@/assets/gall/img11.png";
import img12 from "@/assets/gall/img12.png";
import img16 from "../../assets/gall/img14.jpeg";
import img17 from "../../assets/gall/img15.jpeg";
import img18 from "../../assets/gall/img16.jpeg";
import img19 from "../../assets/gall/img17.jpeg";
import img20 from "../../assets/gall/img18.jpeg";
import img21 from "../../assets/gall/img19.jpeg";
import img22 from "../../assets/gall/img20.jpeg";
import img23 from "../../assets/gall/img21.jpeg";
import img24 from "../../assets/gall/img22.jpeg";
import img25 from "../../assets/gall/img23.jpeg";
import img26 from "../../assets/gall/img24.jpeg";
import img27 from "../../assets/gall/img25.jpeg";
import img28 from "../../assets/gall/img26.jpeg";
import img29 from "../../assets/gall/img27.jpeg";

const Images = [
  { name: "Community Session", category: "Events", img: img1 },
  { name: "Office Inauguration", category: "Events", img: img2 },
  { name: "Student Recognition", category: "Events", img: img3 },
  { name: "Achiever Felicitation", category: "Events", img: img4 },
  { name: "Web Development Workshop", category: "Workshops", img: img5 },
  { name: "Online Tech Seminar", category: "Seminars", img: img6 },
  { name: "Mentorship Interaction", category: "Seminars", img: img7 },
  { name: "CFC Community Meet", category: "Activities", img: img8 },
  { name: "Hands-on Coding Lab", category: "Workshops", img: img9 },
  { name: "Campus Tech Talk", category: "Seminars", img: img10 },
  { name: "Collaborative Session", category: "Activities", img: img11 },
  { name: "Group Milestone", category: "Events", img: img12 },
  { name: "Workshop Practice", category: "Workshops", img: img16 },
  { name: "Community Gathering", category: "Activities", img: img17 },
  { name: "Tech Meetup", category: "Events", img: img18 },
  { name: "Developer Bootcamp", category: "Workshops", img: img19 },
  { name: "Interactive Seminar", category: "Seminars", img: img20 },
  { name: "Peer Learning", category: "Activities", img: img21 },
  { name: "Campus Showcase", category: "Events", img: img22 },
  { name: "Coding Session", category: "Workshops", img: img23 },
  { name: "Speaker Session", category: "Seminars", img: img24 },
  { name: "Team Activity", category: "Activities", img: img25 },
  { name: "Project Demo", category: "Workshops", img: img26 },
  { name: "Community Celebration", category: "Events", img: img27 },
  { name: "Developer Discussion", category: "Seminars", img: img28 },
  { name: "CFC Snapshot", category: "Activities", img: img29 },
];

const filterCategories = [
  { label: "All", value: "All", icon: <FiGrid className="w-4 h-4" /> },
  { label: "Events", value: "Events", icon: <FiCalendar className="w-4 h-4" /> },
  { label: "Workshops", value: "Workshops", icon: <FiTool className="w-4 h-4" /> },
  { label: "Seminars", value: "Seminars", icon: <FiMic className="w-4 h-4" /> },
  { label: "Activities", value: "Activities", icon: <FiImage className="w-4 h-4" /> },
];

function CameraIllustration() {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-16 h-16 lg:w-20 lg:h-20 drop-shadow-md"
      aria-hidden="true"
    >
      <rect x="12" y="28" width="72" height="48" rx="14" fill="#2563EB" />
      <path d="M32 28L38 18H58L64 28H32Z" fill="#3B82F6" />
      <circle cx="48" cy="52" r="16" fill="#FFFFFF" />
      <circle cx="48" cy="52" r="11" fill="#1D4ED8" />
      <circle cx="44" cy="48" r="3.5" fill="#93C5FD" />
      <circle cx="71" cy="38" r="3" fill="#BFDBFE" />
    </svg>
  );
}

function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(8);
  const [selectedItem, setSelectedItem] = useState(null);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return Images;
    return Images.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <main className="w-full">
      <SectionBackdrop className="py-12 sm:py-16">
        <SectionHeader
          eyebrow="Our Moments"
          titleAccent="Gallery"
          subtitle="Capturing the spirit of Code For Community"
          handwrittenLines={["Events • Learning", "Community • Growth"]}
          rightDecoration={<CameraIllustration />}
        />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10">
          {filterCategories.map((cat) => {
            const isActive = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.value);
                  setVisibleCount(8);
                }}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 ${
                  isActive
                    ? "cfc-btn-blue shadow-pill"
                    : "bg-white text-[#0A1A3C] border border-blue-100 shadow-sm hover:bg-blue-50/70"
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* 4-Column Responsive Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
          {visibleItems.map((image, index) => (
            <button
              key={`${image.name}-${index}`}
              type="button"
              onClick={() => setSelectedItem(image)}
              className="group relative bg-white p-2 rounded-2xl border border-blue-100/80 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 text-left focus:outline-none"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100">
                <Image
                  src={image.img}
                  alt={image.name}
                  fill
                  placeholder="blur"
                  priority={index < 4}
                  quality={75}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A1A3C]/75 backdrop-blur-sm text-white text-xs font-bold">
                  {image.category}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Load More Button */}
        {hasMore && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 8)}
              className="inline-flex items-center gap-2 cfc-btn-blue px-8 py-3 rounded-full text-sm sm:text-base font-bold shadow-pill"
            >
              <span>Load More</span>
              <FiChevronDown className="w-4 h-4" />
            </button>
          </div>
        )}
      </SectionBackdrop>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-[#0A1A3C]/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-3xl p-3 sm:p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close image preview"
              className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-[#0A1A3C] text-white flex items-center justify-center shadow-lg hover:bg-[#1D63ED] transition-colors z-10"
            >
              <FiX className="w-5 h-5" />
            </button>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-100">
              <Image
                src={selectedItem.img}
                alt={selectedItem.name}
                fill
                placeholder="blur"
                quality={80}
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="pt-3 px-2 flex items-center justify-between">
              <p className="font-bold text-[#0A1A3C] text-sm sm:text-base">
                {selectedItem.name}
              </p>
              <span className="px-3 py-1 rounded-full bg-blue-50 text-[#1D63ED] text-xs font-bold">
                {selectedItem.category}
              </span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Gallery;
