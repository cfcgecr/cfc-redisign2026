"use client";
import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { wrap } from "@popmotion/popcorn";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import imgone from "../assets/achievements/one.jpeg";
import img1 from "../assets/achievements/1.jpg";
import img2 from "../assets/achievements/2.jpg";
import img3 from "../assets/achievements/3.jpg";
import img4 from "../assets/achievements/4.jpg";
import img5 from "../assets/achievements/5.jpg";
import { SectionBackdrop, SectionHeader } from "./PageShell";

const IMAGES = [
  { imageSrc: imgone, caption: "Community Achiever Highlight" },
  { imageSrc: img1, caption: "Campus & Tech Milestones" },
  { imageSrc: img2, caption: "Student Excellence" },
  { imageSrc: img3, caption: "Hackathon & Placement Wins" },
  { imageSrc: img4, caption: "National Recognition" },
  { imageSrc: img5, caption: "Code For Community Pride" },
];

const sliderVariants = {
  incoming: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  active: { x: 0, opacity: 1 },
  exit: (direction: number) => ({
    x: direction > 0 ? "-100%" : "100%",
    opacity: 0,
  }),
};

const sliderTransition = {
  duration: 0.55,
  ease: [0.32, 0.72, 0, 1],
};

const AchievementSlider = () => {
  const [[imageCount, direction], setImageCount] = useState([0, 0]);
  const activeImageIndex = wrap(0, IMAGES.length, imageCount);

  const swipeToImage = useCallback((swipeDirection: number) => {
    setImageCount(([prev]) => [prev + swipeDirection, swipeDirection]);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      swipeToImage(1);
    }, 4500);
    return () => clearInterval(interval);
  }, [swipeToImage]);

  return (
    <SectionBackdrop className="w-full py-16 sm:py-20">
      <SectionHeader
        eyebrow="Our Pride"
        titlePrefix="Our Incredible"
        titleAccent="Achievers"
        subtitle="Celebrating student breakthroughs, placements, and hackathon victories"
      />

      <div className="max-w-4xl mx-auto">
        <div className="relative bg-white p-3 sm:p-4 rounded-3xl border border-blue-100/90 shadow-card-hover">
          <div className="relative overflow-hidden rounded-2xl aspect-[16/10] sm:aspect-[16/9] bg-slate-100">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={imageCount}
                custom={direction}
                variants={sliderVariants}
                initial="incoming"
                animate="active"
                exit="exit"
                transition={sliderTransition}
                className="absolute inset-0"
              >
                <Image
                  src={IMAGES[activeImageIndex].imageSrc}
                  alt={IMAGES[activeImageIndex].caption}
                  fill
                  sizes="(max-width: 1024px) 95vw, 896px"
                  className="object-contain bg-slate-50"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Prev / Next Floating Controls */}
          <button
            type="button"
            onClick={() => swipeToImage(-1)}
            aria-label="Previous achievement"
            className="absolute left-5 sm:left-7 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 border border-blue-100 shadow-card flex items-center justify-center text-[#0A1A3C] hover:text-[#1D63ED] hover:scale-105 transition-all"
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => swipeToImage(1)}
            aria-label="Next achievement"
            className="absolute right-5 sm:right-7 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 border border-blue-100 shadow-card flex items-center justify-center text-[#0A1A3C] hover:text-[#1D63ED] hover:scale-105 transition-all"
          >
            <FiChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {IMAGES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() =>
                setImageCount([idx, idx > activeImageIndex ? 1 : -1])
              }
              aria-label={`Slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeImageIndex === idx
                  ? "w-7 bg-[#1D63ED]"
                  : "w-2.5 bg-blue-200 hover:bg-blue-300"
              }`}
            />
          ))}
        </div>

        <div className="mt-7 text-center">
          <Link
            href="/achievements"
            className="inline-flex items-center gap-2 cfc-btn-blue px-7 py-3 rounded-full text-sm sm:text-base font-bold shadow-pill"
          >
            <span>View All Achievements</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </SectionBackdrop>
  );
};

export default AchievementSlider;
