import eventData from "../data/eventData.json";
import idImgData from "../data/eventImgData.js";
import { StaticImageData } from "next/image";

export type EventCategory = "Workshop" | "Seminar" | "Hackathon";

export interface EnrichedEvent {
  id: number;
  indexId: number;
  name: string;
  date: string;
  time: string;
  location: string;
  category: EventCategory;
  image: StaticImageData;
  content: { title: string; content: string }[];
  speakers?: string[];
  learning?: { title: string; li: string[] }[];
}

function inferCategory(name: string, title: string): EventCategory {
  const combined = `${name} ${title}`.toLowerCase();
  if (combined.includes("hackathon") || combined.includes("coding contest")) {
    return "Hackathon";
  }
  if (combined.includes("seminar") || combined.includes("alumni talks")) {
    return "Seminar";
  }
  return "Workshop";
}

export function getAllEventsReversed(): EnrichedEvent[] {
  return [...eventData].reverse().map((ev) => {
    const idx = ev.id - 1;
    const firstTitle = ev.content?.[0]?.title || "";
    return {
      id: ev.id,
      indexId: idx,
      name: ev.name.trim(),
      date: ev.date.trim(),
      time: ev.time.trim(),
      location: (ev.location || "CGIT Raipur").trim(),
      category: inferCategory(ev.name, firstTitle),
      image: idImgData[idx],
      content: ev.content || [],
      speakers: (ev as { speakers?: string[] }).speakers,
      learning: (ev as { learning?: { title: string; li: string[] }[] })
        .learning,
    };
  });
}
