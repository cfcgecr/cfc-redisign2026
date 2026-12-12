"use client";
import React, { useMemo, useState } from "react";
import { FiCode, FiGrid, FiMic, FiTool } from "react-icons/fi";
import { SectionBackdrop, SectionHeader } from "@/components/PageShell";
import EventCard from "@/components/EventCard";
import { EventCategory, getAllEventsReversed } from "@/utils/eventHelpers";

const allEvents = getAllEventsReversed();

type FilterTab = "All" | EventCategory;

const filterTabs: { label: string; value: FilterTab; icon: React.ReactNode }[] =
  [
    { label: "All Events", value: "All", icon: <FiGrid className="w-4 h-4" /> },
    {
      label: "Workshops",
      value: "Workshop",
      icon: <FiTool className="w-4 h-4" />,
    },
    {
      label: "Seminars",
      value: "Seminar",
      icon: <FiMic className="w-4 h-4" />,
    },
    {
      label: "Hackathons",
      value: "Hackathon",
      icon: <FiCode className="w-4 h-4" />,
    },
  ];

function CalendarDecoration() {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-16 h-16 lg:w-20 lg:h-20 drop-shadow-md"
      aria-hidden="true"
    >
      <rect
        x="14"
        y="20"
        width="58"
        height="54"
        rx="12"
        fill="#FFFFFF"
        stroke="#2563EB"
        strokeWidth="2.5"
      />
      <path
        d="M14 32C14 25.3726 19.3726 20 26 20H60C66.6274 20 72 25.3726 72 32V36H14V32Z"
        fill="#2563EB"
      />
      <rect x="26" y="13" width="6" height="12" rx="3" fill="#60A5FA" />
      <rect x="54" y="13" width="6" height="12" rx="3" fill="#60A5FA" />
      <rect x="24" y="44" width="10" height="8" rx="2" fill="#BFDBFE" />
      <rect x="38" y="44" width="10" height="8" rx="2" fill="#93C5FD" />
      <rect x="24" y="56" width="10" height="8" rx="2" fill="#DBEAFE" />
      <circle
        cx="68"
        cy="64"
        r="16"
        fill="#FFFFFF"
        stroke="#1D63ED"
        strokeWidth="2.5"
      />
      <circle cx="68" cy="64" r="12" fill="#EFF6FF" />
      <path
        d="M68 57V64L73 67"
        stroke="#1D63ED"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RecentEvents() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("All");

  const filteredEvents = useMemo(() => {
    if (activeFilter === "All") return allEvents;
    return allEvents.filter((event) => event.category === activeFilter);
  }, [activeFilter]);

  return (
    <SectionBackdrop className="w-full py-12 sm:py-16">
      <SectionHeader
        eyebrow="Our Activities"
        titleAccent="Events"
        subtitle="Discover, Learn and Grow with CFC"
        handwrittenLines={["Be a Part of", "Our Events!"]}
        rightDecoration={<CalendarDecoration />}
      />

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10">
        {filterTabs.map((tab) => {
          const isActive = activeFilter === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActiveFilter(tab.value)}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 ${
                isActive
                  ? "cfc-btn-blue shadow-pill"
                  : "bg-white text-[#0A1A3C] border border-blue-100 shadow-sm hover:bg-blue-50/70"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Events Grid */}
      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-blue-100 p-10 text-center text-slate-600">
          No events found for this category yet.
        </div>
      )}
    </SectionBackdrop>
  );
}

export default RecentEvents;
