import React from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { AiFillInstagram, AiFillLinkedin } from "react-icons/ai";
import { FiArrowRight, FiAward, FiUser } from "react-icons/fi";
import { FaRegBuilding } from "react-icons/fa";

export interface OurTeamCardProps {
  name?: string;
  work?: string;
  institution?: string;
  img?: StaticImageData;
  insta?: string;
  linkedin?: string;
  priority?: boolean;
}

function OurTeamCard({
  name = "",
  work = "",
  institution,
  img,
  insta,
  linkedin,
  priority = false,
}: OurTeamCardProps) {
  const validLinkedin = linkedin && linkedin.startsWith("http") ? linkedin : "";
  const validInsta = insta && insta.startsWith("http") ? insta : "";

  return (
    <article className="group relative overflow-hidden bg-white rounded-2xl border border-blue-100/80 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col items-center text-center h-full">
      {/* Subtle corner ribbon accents matching design system */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -left-6 w-20 h-20 bg-blue-50 rotate-45 rounded-xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -right-6 w-20 h-20 bg-sky-50 rotate-45 rounded-xl"
      />

      {/* Top-left sparkle rays */}
      <svg
        viewBox="0 0 28 28"
        fill="none"
        className="absolute top-4 left-4 w-5 h-5 text-[#1D63ED]/70"
        aria-hidden="true"
      >
        <path
          d="M5 12L10 4M12 15L20 10M12 21L21 20"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      {/* Circular Avatar with Blue Ring */}
      <div className="relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-full p-1 bg-gradient-to-tr from-[#1D63ED] to-[#38BDF8] shadow-sm">
        <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-100 flex items-center justify-center">
          {img ? (
            <Image
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              src={img}
              alt={name}
              fill
              placeholder="blur"
              priority={priority}
              quality={75}
              sizes="128px"
            />
          ) : (
            <FiUser className="w-12 h-12 text-slate-400" />
          )}
        </div>
      </div>

      {/* Name */}
      <h3 className="relative z-10 mt-4 text-base sm:text-[17px] font-extrabold uppercase tracking-tight text-[#0A1A3C]">
        {name}
      </h3>

      {/* Role Pill */}
      {work && (
        <span className="relative z-10 mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#1D63ED] text-[11px] sm:text-xs font-bold uppercase tracking-wide max-w-full">
          <FiAward className="w-3.5 h-3.5 shrink-0" />
          <span className="line-clamp-2">{work}</span>
        </span>
      )}

      {/* Institution (for Faculty Mentors) */}
      {institution && (
        <div className="relative z-10 mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#0A1A3C]/80">
          <FaRegBuilding className="w-3.5 h-3.5 text-[#1D63ED]" />
          <span>{institution}</span>
        </div>
      )}

      {/* Social Action Buttons */}
      {(validLinkedin || validInsta) && (
        <div className="relative z-10 mt-auto pt-5 flex items-center justify-center gap-2">
          {validLinkedin && (
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href={validLinkedin}
              className="inline-flex items-center gap-1.5 bg-[#0A1A3C] hover:bg-[#1D63ED] text-white px-4 py-2 rounded-full text-xs font-bold transition-colors shadow-sm"
            >
              <AiFillLinkedin className="w-4 h-4" />
              <span>LinkedIn</span>
              <FiArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
          {validInsta && (
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href={validInsta}
              aria-label={`${name} Instagram`}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-50 text-[#1D63ED] hover:bg-[#1D63ED] hover:text-white transition-colors"
            >
              <AiFillInstagram className="w-4 h-4" />
            </Link>
          )}
        </div>
      )}
    </article>
  );
}

export default OurTeamCard;
