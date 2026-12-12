"use client";
import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  titlePrefix?: string;
  titleAccent: string;
  titleSuffix?: string;
  subtitle?: string;
  handwrittenLines?: string[];
  rightDecoration?: React.ReactNode;
}

export function BlueSwoop({
  className = "w-32 sm:w-44 h-4 mx-auto mt-1",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 13.5C58 3.5 148 2.5 216 11.5"
        stroke="url(#cfc-swoop-grad)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient
          id="cfc-swoop-grad"
          x1="4"
          y1="10"
          x2="216"
          y2="10"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#1D63ED" />
          <stop offset="1" stopColor="#00B4D8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function SectionBackdrop({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`relative overflow-hidden ${className}`}>
      {/* Soft pastel organic waves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-br from-blue-100/70 via-sky-50/60 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 sm:w-[28rem] sm:h-[28rem] rounded-full bg-gradient-to-tl from-blue-200/50 via-cyan-100/40 to-transparent blur-2xl"
      />
      {/* Left & Right subtle dot matrices */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute left-6 top-20 w-24 h-24 cfc-dot-grid opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-6 bottom-20 w-24 h-24 cfc-dot-grid opacity-70"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {children}
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  titlePrefix = "",
  titleAccent,
  titleSuffix = "",
  subtitle,
  handwrittenLines,
  rightDecoration,
}: SectionHeaderProps) {
  return (
    <div className="relative mb-10 sm:mb-12">
      {/* Optional handwritten side note (visible on md+) */}
      {handwrittenLines && handwrittenLines.length > 0 && (
        <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 -rotate-6 select-none pointer-events-none">
          <div className="font-handwriting text-2xl lg:text-3xl font-bold text-[#1D4ED8] leading-tight">
            {handwrittenLines.map((line, idx) => (
              <div key={idx}>{line}</div>
            ))}
          </div>
          <svg
            viewBox="0 0 120 12"
            fill="none"
            className="w-28 h-3 mt-0.5 text-[#1D4ED8]"
            aria-hidden="true"
          >
            <path
              d="M2 9C35 3 82 2 118 7"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}

      {/* Optional right floating 3D-style illustration */}
      {rightDecoration && (
        <div className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none select-none">
          {rightDecoration}
        </div>
      )}

      {/* Center eyebrow + title */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="h-[1.5px] w-8 sm:w-14 bg-gradient-to-r from-transparent to-blue-300" />
          <span className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#1E3A8A]/80">
            {eyebrow}
          </span>
          <span className="h-[1.5px] w-8 sm:w-14 bg-gradient-to-l from-transparent to-blue-300" />
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#0A1A3C] leading-tight">
          {titlePrefix && <span>{titlePrefix} </span>}
          <span className="relative inline-block bg-gradient-to-r from-[#1D63ED] to-[#00B4D8] bg-clip-text text-transparent">
            {titleAccent}
            <BlueSwoop className="w-full h-3.5 mt-0.5" />
          </span>
          {titleSuffix && <span> {titleSuffix}</span>}
        </h2>

        {subtitle && (
          <p className="mt-3 text-sm sm:text-base text-slate-600 font-medium">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
