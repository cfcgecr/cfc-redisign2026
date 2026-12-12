"use client";
import Image from "next/image";
import React from "react";
import webImg from "../assets/WebDevelopement.png";
import appImg from "../assets/app.png";
import uiixImg from "../assets/uiux.png";
import dataImg from "../assets/DataAnalytics.png";
import consultancyImg from "../assets/consultancy.png";
import bootcampImg from "../assets/people-and-technology.png";
import AnimatedCard from "./animtedCard";
import { SectionBackdrop, SectionHeader } from "./PageShell";

const sections = [
  {
    title: "Web Development",
    description:
      "Modern, responsive websites and full-stack web apps built with React and Next.js.",
    accent: "from-blue-500 to-cyan-500",
    ring: "bg-blue-50 border-blue-200",
    imgSrc: webImg,
  },
  {
    title: "App Development",
    description:
      "Cross-platform and native Android mobile experiences crafted for real-world impact.",
    accent: "from-rose-500 to-orange-500",
    ring: "bg-rose-50 border-rose-200",
    imgSrc: appImg,
  },
  {
    title: "UI/UX Development",
    description:
      "Human-centered interfaces, wireframes, and design systems focused on clarity.",
    accent: "from-amber-400 to-yellow-500",
    ring: "bg-amber-50 border-amber-200",
    imgSrc: uiixImg,
  },
  {
    title: "Data Analytics",
    description:
      "Actionable data insights, dashboards, and machine learning foundations.",
    accent: "from-pink-500 to-purple-500",
    ring: "bg-pink-50 border-pink-200",
    imgSrc: dataImg,
  },
  {
    title: "Consultancy Service",
    description:
      "Technical mentorship, architecture reviews, and student project guidance.",
    accent: "from-cyan-500 to-teal-500",
    ring: "bg-cyan-50 border-cyan-200",
    imgSrc: consultancyImg,
  },
  {
    title: "Bootcamps",
    description:
      "Hands-on multi-day coding bootcamps taking beginners from fundamentals to projects.",
    accent: "from-indigo-500 to-blue-600",
    ring: "bg-indigo-50 border-indigo-200",
    imgSrc: bootcampImg,
  },
];

function Services() {
  return (
    <SectionBackdrop className="w-full py-16 sm:py-20">
      <div id="service" className="scroll-mt-24">
        <SectionHeader
          eyebrow="What We Do"
          titlePrefix="Our"
          titleAccent="Services"
          subtitle="Empowering students and projects across core engineering and design domains"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {sections.map((section, index) => (
            <AnimatedCard key={section.title} index={index}>
              <div className="group bg-white rounded-2xl border border-blue-100/80 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 p-7 flex flex-col items-center text-center h-full">
                <div
                  className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 ${section.ring} flex items-center justify-center p-5 mb-5 group-hover:scale-105 transition-transform duration-300`}
                >
                  <Image
                    className="w-full h-full object-contain"
                    src={section.imgSrc}
                    alt={section.title}
                    width={180}
                    height={180}
                  />
                </div>
                <h3 className="text-xl font-extrabold text-[#0A1A3C] mb-2">
                  {section.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {section.description}
                </p>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </SectionBackdrop>
  );
}

export default Services;
