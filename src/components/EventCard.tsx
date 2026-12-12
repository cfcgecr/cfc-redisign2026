"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FiArrowRight,
  FiCalendar,
  FiCode,
  FiMapPin,
  FiMic,
  FiTool,
} from "react-icons/fi";
import { EnrichedEvent, EventCategory } from "@/utils/eventHelpers";

const categoryStyles: Record<
  EventCategory,
  { badge: string; icon: React.ReactNode }
> = {
  Workshop: {
    badge: "bg-gradient-to-r from-[#1D63ED] to-[#00B4D8] text-white",
    icon: <FiTool className="w-3.5 h-3.5" />,
  },
  Seminar: {
    badge: "bg-gradient-to-r from-[#0284C7] to-[#38BDF8] text-white",
    icon: <FiMic className="w-3.5 h-3.5" />,
  },
  Hackathon: {
    badge: "bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] text-white",
    icon: <FiCode className="w-3.5 h-3.5" />,
  },
};

export default function EventCard({ event }: { event: EnrichedEvent }) {
  const style = categoryStyles[event.category];
  const subtitle = event.content?.[0]?.title?.trim() || event.name;

  return (
    <article className="group bg-white rounded-2xl border border-blue-100/80 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 p-4 flex flex-col h-full">
      {/* Top Row: Category Pill + Date */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold shadow-sm ${style.badge}`}
        >
          {style.icon}
          <span>{event.category}</span>
        </span>

        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
          <FiCalendar className="w-3.5 h-3.5 text-[#1D63ED] shrink-0" />
          <span className="truncate max-w-[130px]">{event.date}</span>
        </span>
      </div>

      {/* Poster Thumbnail */}
      <Link
        href={`/events/${event.indexId}`}
        draggable={false}
        className="block relative overflow-hidden rounded-xl bg-slate-100 aspect-[4/3] mb-4"
      >
        <Image
          src={event.image}
          alt={event.name}
          fill
          draggable={false}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
        />
      </Link>

      {/* Event Name & Description */}
      <div className="flex-1 flex flex-col">
        <Link href={`/events/${event.indexId}`} draggable={false}>
          <h3 className="text-base sm:text-[17px] font-bold text-[#0A1A3C] group-hover:text-[#1D63ED] transition-colors line-clamp-1">
            {event.name}
          </h3>
        </Link>
        <p className="mt-1.5 text-sm text-slate-600 leading-snug line-clamp-2 flex-1">
          {subtitle}
        </p>
      </div>

      {/* Footer: Read more + Location badge */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <Link
          href={`/events/${event.indexId}`}
          draggable={false}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1D63ED] hover:text-[#0A1A3C] transition-colors"
        >
          <span>Read more</span>
          <FiArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>

        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold max-w-[135px]">
          <FiMapPin className="w-3 h-3 text-[#1D63ED] shrink-0" />
          <span className="truncate">{event.location}</span>
        </span>
      </div>
    </article>
  );
}
