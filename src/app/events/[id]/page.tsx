"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FiArrowLeft,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiMapPin,
  FiUsers,
} from "react-icons/fi";
import { EventType, getEvent } from "@/utils/getEvent";
import { SectionBackdrop } from "@/components/PageShell";
import idImgData from "../../../data/eventImgData.js";

import gallery from "../../../assets/event-images/event-gallery/img1.jpg";
import gallery2 from "../../../assets/event-images/event-gallery/img2.jpg";
import gallery3 from "../../../assets/event-images/event-gallery/img3.jpg";

type EventParams = {
  id: string;
};

const Event: React.FC<{ params: EventParams }> = ({ params }) => {
  const { id } = params;
  const event: EventType & { speakers?: string[] } = getEvent(
    id
  ) as EventType & {
    speakers?: string[];
  };
  const numericIndex = parseInt(id, 10);
  const posterSrc = idImgData[numericIndex];

  if (!event) {
    return (
      <SectionBackdrop className="py-20">
        <div className="max-w-xl mx-auto bg-white rounded-2xl border border-blue-100 shadow-card p-8 text-center">
          <h1 className="text-2xl font-extrabold text-[#0A1A3C] mb-3">
            Event Not Found
          </h1>
          <p className="text-slate-600 mb-6">
            The event you are looking for could not be found.
          </p>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 cfc-btn-blue px-6 py-2.5 rounded-full text-sm font-bold"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>Back to Events</span>
          </Link>
        </div>
      </SectionBackdrop>
    );
  }

  return (
    <SectionBackdrop className="w-full py-10 sm:py-14">
      {/* Back navigation */}
      <div className="mb-6">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-100 shadow-sm text-sm font-bold text-[#0A1A3C] hover:text-[#1D63ED] hover:bg-blue-50/70 transition-colors"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Events</span>
        </Link>
      </div>

      {/* Main Detail Card */}
      <div className="bg-white rounded-3xl border border-blue-100/90 shadow-card p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Poster */}
          {posterSrc && (
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-blue-100 bg-slate-50 shadow-sm">
                <Image
                  src={posterSrc}
                  alt={event.name}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
            </div>
          )}

          {/* Event Info */}
          <div
            className={
              posterSrc ? "lg:col-span-7 space-y-6" : "lg:col-span-12 space-y-6"
            }
          >
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-blue-50 text-[#1D63ED] text-xs font-bold uppercase tracking-wider mb-3">
                Event Details
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A1A3C]">
                {event.name}
              </h1>
            </div>

            {/* Metadata Pills */}
            <div className="flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-50/80 text-sm font-semibold text-[#0A1A3C]">
                <FiCalendar className="w-4 h-4 text-[#1D63ED]" />
                <span>{event.date}</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-50/80 text-sm font-semibold text-[#0A1A3C]">
                <FiClock className="w-4 h-4 text-[#1D63ED]" />
                <span>{event.time}</span>
              </div>
              {event.location && (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-50/80 text-sm font-semibold text-[#0A1A3C]">
                  <FiMapPin className="w-4 h-4 text-[#1D63ED]" />
                  <span>{event.location}</span>
                </div>
              )}
            </div>

            {/* Content Blocks */}
            <div className="space-y-4">
              {event.content.map((block, idx) => (
                <div
                  key={idx}
                  className={idx > 0 ? "pt-3 border-t border-slate-100" : ""}
                >
                  <h2 className="text-lg sm:text-xl font-bold text-[#0A1A3C] mb-1.5">
                    {block.title}
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {block.content}
                  </p>
                </div>
              ))}
            </div>

            {/* Learning Outcomes */}
            {event.learning && event.learning.length > 0 && (
              <div className="bg-[#F6F9FF] rounded-2xl border border-blue-100 p-5">
                <h3 className="text-base sm:text-lg font-extrabold text-[#0A1A3C] mb-3">
                  {event.learning[0].title}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {event.learning[0].li.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <FiCheckCircle className="w-4 h-4 text-[#1D63ED] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Speakers (e.g. Alumni Talks) */}
            {event.speakers && event.speakers.length > 0 && (
              <div className="bg-[#F6F9FF] rounded-2xl border border-blue-100 p-5">
                <h3 className="text-base sm:text-lg font-extrabold text-[#0A1A3C] mb-3 flex items-center gap-2">
                  <FiUsers className="w-4 h-4 text-[#1D63ED]" />
                  <span>Featured Speakers</span>
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {event.speakers.map((speaker, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-slate-700 bg-white px-3.5 py-2 rounded-xl border border-blue-100/70"
                    >
                      {speaker.replace(/,\s*$/, "")}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Event Highlights Gallery */}
      <div className="mt-12">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A1A3C] mb-6">
          Event Highlights
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { src: gallery3, title: "Alumni Talk", date: "12 Jan, 2022" },
            {
              src: gallery2,
              title: "Expert Talk Session",
              date: "12 Jan, 2022",
            },
            { src: gallery, title: event.name, date: event.date },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-blue-100/80 shadow-card overflow-hidden p-3"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="pt-3 px-1">
                <h4 className="text-base font-bold text-[#0A1A3C]">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">{item.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionBackdrop>
  );
};

export default Event;
export const runtime = "edge";
