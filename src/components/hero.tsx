"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FiArrowRight,
  FiAward,
  FiCalendar,
  FiCode,
  FiLayers,
  FiUsers,
} from "react-icons/fi";
import heroCodingImg from "../assets/gall/img20.jpeg";
import heroCommunityImg from "../assets/gall/img12.png";

const JOIN_FORM_URL = "https://forms.gle/SBVYqAh1xvda9UnL7";

const achievements = [
  {
    number: "3+",
    task: "Expert Talks",
    icon: <FiUsers className="w-6 h-6 text-[#1D63ED]" />,
  },
  {
    number: "2+",
    task: "Web Dev & Android Projects",
    icon: <FiLayers className="w-6 h-6 text-[#4F46E5]" />,
  },
  {
    number: "5+",
    task: "Workshops Conducted",
    icon: <FiAward className="w-6 h-6 text-[#00B4D8]" />,
  },
  {
    number: "4+",
    task: "Hackathons Conducted",
    icon: <FiCode className="w-6 h-6 text-[#7C3AED]" />,
  },
  {
    number: "4+",
    task: "Alumni Meets Conducted",
    icon: <FiUsers className="w-6 h-6 text-[#1D63ED]" />,
  },
];

function Hero() {
  const [startIdx, setStartIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStartIdx((prev) => (prev + 1) % achievements.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const visibleStats = [0, 1, 2].map(
    (offset) => achievements[(startIdx + offset) % achievements.length]
  );

  return (
    <section className="relative w-full overflow-hidden pt-10 sm:pt-14 lg:pt-16 pb-10 sm:pb-14">
      {/* Ambient pastel background blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-gradient-to-br from-purple-100/70 via-blue-100/50 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 -right-24 w-[30rem] h-[30rem] rounded-full bg-gradient-to-bl from-blue-100/70 via-cyan-100/50 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-10 top-10 w-24 h-24 cfc-dot-grid opacity-70"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#1E3A8A]/80 mb-3">
              <span className="h-[2px] w-6 bg-[#7C3AED] rounded-full" />
              <span>Code For Community</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[3.5rem] font-extrabold tracking-tight text-[#0A1A3C] leading-[1.12]">
              Welcome to the <br className="hidden sm:inline" />
              Code For{" "}
              <span className="relative inline-block bg-gradient-to-r from-[#7C3AED] via-[#4F46E5] to-[#1D63ED] bg-clip-text text-transparent">
                Community
                <svg
                  viewBox="0 0 260 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-3.5 mt-0.5"
                  aria-hidden="true"
                >
                  <path
                    d="M4 13C66 4 176 3 256 12"
                    stroke="url(#hero-brush)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient
                      id="hero-brush"
                      x1="4"
                      y1="10"
                      x2="256"
                      y2="10"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#7C3AED" />
                      <stop offset="1" stopColor="#1D63ED" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Hello World! Our community is a dynamic and inclusive space of
              passionate coders and tech enthusiasts who believe in the power of
              code to make a positive impact.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <Link
                href={JOIN_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 cfc-btn-purple px-7 py-3.5 rounded-full text-sm sm:text-base font-bold shadow-lg shadow-purple-500/25"
              >
                <span>Join Now</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/events"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-blue-50/70 text-[#0A1A3C] border border-blue-100 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold shadow-card transition-all"
              >
                <FiCalendar className="w-4 h-4 text-[#1D63ED]" />
                <span>Explore Events</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Polaroid Collage + Paper Plane + Sticky Note */}
          <div className="lg:col-span-6 relative flex items-center justify-center pt-6 pb-8 sm:py-8">
            {/* Dashed flight curve + paper plane SVG */}
            <svg
              viewBox="0 0 220 90"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="hidden sm:block absolute -top-4 left-2 xl:left-6 w-44 h-20 pointer-events-none z-20"
              aria-hidden="true"
            >
              <path
                d="M10 72C45 68 62 28 112 34C150 38 164 16 196 14"
                stroke="#6366F1"
                strokeWidth="2"
                strokeDasharray="5 5"
                strokeLinecap="round"
                opacity="0.65"
              />
              <g transform="translate(182, 2) rotate(-12)">
                <path
                  d="M2 12L28 2L19 26L14 16L2 12Z"
                  fill="#60A5FA"
                  stroke="#1E3A8A"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M28 2L14 16"
                  stroke="#1E3A8A"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </g>
            </svg>

            <div className="relative flex items-center justify-center w-full max-w-[520px] min-h-[260px] sm:min-h-[320px]">
              {/* Left Polaroid Card */}
              <div className="relative z-10 w-[52%] sm:w-[245px] bg-white p-2.5 sm:p-3.5 rounded-2xl shadow-card border border-blue-100/80 -rotate-6 -translate-x-4 sm:-translate-x-6 hover:rotate-0 transition-transform duration-300">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src={heroCodingImg}
                    alt="Code For Community Collaborative Coding Session"
                    fill
                    placeholder="blur"
                    quality={80}
                    sizes="(max-width: 640px) 45vw, 250px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="h-3 sm:h-4" />
              </div>

              {/* Right Polaroid Card */}
              <div className="relative z-20 w-[54%] sm:w-[255px] bg-white p-2.5 sm:p-3.5 rounded-2xl shadow-card-hover border border-blue-100/80 rotate-6 translate-x-4 sm:translate-x-6 -translate-y-2 hover:rotate-0 transition-transform duration-300">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src={heroCommunityImg}
                    alt="Code For Community CGIT Raipur Members"
                    fill
                    placeholder="blur"
                    quality={80}
                    sizes="(max-width: 640px) 45vw, 260px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="h-3 sm:h-4" />
              </div>

              {/* Sticky Note */}
              <div className="absolute -bottom-2 right-2 sm:right-4 z-30 bg-[#FEF08A] text-[#0A1A3C] px-4 py-3 sm:px-5 sm:py-4 rounded-xl shadow-lg border border-yellow-300/80 rotate-3">
                <p className="font-handwriting text-xl sm:text-2xl font-bold leading-none text-center">
                  Build <br /> Together
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div className="mt-10 sm:mt-14 bg-white/90 backdrop-blur-md rounded-2xl sm:rounded-full border border-blue-100/90 shadow-card px-5 py-4 sm:px-8 sm:py-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80">
            {visibleStats.map((item, idx) => (
              <div
                key={`${item.task}-${idx}`}
                className="flex items-center justify-center gap-3.5 pt-3 first:pt-0 sm:pt-0 sm:px-4"
              >
                <div className="w-11 h-11 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div className="text-left">
                  <p className="text-xl sm:text-2xl font-extrabold text-[#0A1A3C] leading-none">
                    {item.number}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-600">
                    {item.task}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
