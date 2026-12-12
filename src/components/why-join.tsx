import React from "react";
import {
  FiAward,
  FiCode,
  FiCompass,
  FiHeart,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";
import { SectionBackdrop, SectionHeader } from "./PageShell";

const reasons = [
  {
    reason: "Skill Enrichment",
    desc: "Gain hands-on experience through mentoring sessions, hackathons, quizzes, and DSA sessions, enhancing your technical skills and problem-solving abilities.",
    icon: <FiCode className="w-5 h-5 text-[#1D63ED]" />,
  },
  {
    reason: "Networking Opportunities",
    desc: "Connect with like-minded individuals, fellow tech enthusiasts, and industry professionals through alumni talks, workshops, and collaborative projects.",
    icon: <FiUsers className="w-5 h-5 text-[#1D63ED]" />,
  },
  {
    reason: "Community Impact",
    desc: "Contribute to meaningful projects that have a positive impact on the community, allowing you to give back and make a difference through code.",
    icon: <FiHeart className="w-5 h-5 text-[#1D63ED]" />,
  },
  {
    reason: "Guidance and Support",
    desc: "Receive mentorship from experienced developers who can guide you in navigating the world of coding, technology trends, and career choices.",
    icon: <FiCompass className="w-5 h-5 text-[#1D63ED]" />,
  },
  {
    reason: "Professional Growth",
    desc: "Engage in valuable discussions, share insights, and learn from the experiences of accomplished professionals during alumni talks and expert sessions.",
    icon: <FiTrendingUp className="w-5 h-5 text-[#1D63ED]" />,
  },
  {
    reason: "Personal Development",
    desc: "Beyond technical skills, Code For Community fosters personal growth by promoting teamwork, leadership, communication, and time management.",
    icon: <FiAward className="w-5 h-5 text-[#1D63ED]" />,
  },
];

function WhyJoin() {
  return (
    <SectionBackdrop className="w-full py-16 sm:py-20">
      <SectionHeader
        eyebrow="Why Join CFC"
        titlePrefix="Why Join"
        titleAccent="Code For Community?"
        subtitle="Discover the perks of learning, building, and growing with our campus tech family"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reasons.map((item) => (
          <div
            key={item.reason}
            className="bg-white rounded-2xl border border-blue-100/80 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col gap-3"
          >
            <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
              {item.icon}
            </div>
            <h3 className="text-lg font-extrabold text-[#0A1A3C]">
              {item.reason}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </SectionBackdrop>
  );
}

export default WhyJoin;
