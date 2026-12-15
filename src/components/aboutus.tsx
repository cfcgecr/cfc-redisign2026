"use client";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCode, FiTrendingUp, FiUsers } from "react-icons/fi";
import about1 from "../assets/about1.jpg";
import about2 from "../assets/about2.jpg";
import { SectionBackdrop, SectionHeader } from "./PageShell";

const pillars = [
  {
    title: "Learn",
    subtitle: "Build Skills",
    icon: <FiCode className="w-5 h-5 text-[#1D63ED]" />,
  },
  {
    title: "Collaborate",
    subtitle: "Grow Together",
    icon: <FiUsers className="w-5 h-5 text-[#1D63ED]" />,
  },
  {
    title: "Innovate",
    subtitle: "Create Impact",
    icon: <FiTrendingUp className="w-5 h-5 text-[#1D63ED]" />,
  },
];

function AboutUs() {
  return (
    <SectionBackdrop className="w-full py-16 sm:py-20">
      <div id="about" className="scroll-mt-24">
        <SectionHeader
          eyebrow="About Us"
          titlePrefix="About"
          titleAccent="Code For Community"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-[#1D63ED] text-sm font-bold">
              <FiUsers className="w-4 h-4" />
              <span>Together We Grow</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0A1A3C]">
              Code For Community
            </h3>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              We are a student-led community of developers at CGIT Raipur
              (Chhattisgarh Institute of Technology) exploring our paths in
              tech, collaborating on ideas, and building a better tomorrow
              together.
            </p>

            {/* 3-Pillar White Card */}
            <div className="bg-white rounded-2xl border border-blue-100/80 shadow-card p-4 sm:p-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
                {pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="flex flex-col items-center justify-center pt-3 first:pt-0 sm:pt-0 sm:px-3 text-center"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-2">
                      {pillar.icon}
                    </div>
                    <p className="text-sm font-bold text-[#0A1A3C]">
                      {pillar.title}
                    </p>
                    <p className="text-xs text-slate-500 font-medium">
                      {pillar.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-1">
              <Link
                href="/team"
                className="inline-flex items-center gap-2 cfc-btn-blue px-7 py-3 rounded-full text-sm sm:text-base font-bold shadow-pill"
              >
                <span>Know More</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Tilted Dual Photo Collage */}
          <div className="lg:col-span-6 relative flex justify-center items-center py-6">
            <div
              aria-hidden="true"
              className="absolute inset-6 rounded-[2rem] bg-gradient-to-tr from-blue-100/80 via-sky-50 to-cyan-100/60 -rotate-3"
            />
            {/* Top-right decorative burst lines */}
            <svg
              viewBox="0 0 40 40"
              fill="none"
              className="hidden sm:block absolute -top-2 right-4 w-9 h-9 text-[#1D63ED]"
              aria-hidden="true"
            >
              <path
                d="M8 26L18 8M18 30L32 18M20 36L36 30"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative w-full max-w-lg pb-10 sm:pb-12 pr-4 sm:pr-8">
              <div className="bg-white p-2.5 sm:p-3.5 rounded-2xl shadow-card-hover border border-blue-100 -rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                  <Image
                    src={about1}
                    alt="Code For Community Group"
                    fill
                    sizes="(max-width: 1024px) 90vw, 520px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="absolute right-0 bottom-0 w-[48%] sm:w-[44%] bg-white p-2 sm:p-2.5 rounded-2xl shadow-card-hover border border-blue-100 rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                  <Image
                    src={about2}
                    alt="Code For Community Event Showcase"
                    fill
                    sizes="(max-width: 1024px) 45vw, 240px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionBackdrop>
  );
}

export default AboutUs;
