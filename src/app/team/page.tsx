"use client";
import React from "react";
import OurTeamCard from "./components/ourTeamCard";
import { SectionBackdrop, SectionHeader } from "@/components/PageShell";
import AnimatedCard from "@/components/animtedCard";
import yog from "@/assets/executives-images/new/yograj.jpg";
import ayush from "@/assets/executives-images/new/ayush.jpg";
import sarvagya from "@/assets/executives-images/new/sarvagya.jpg";
import mayank from "@/assets/executives-images/new/mayank_img.jpg";
import uttam from "@/assets/executives-images/new/utt.jpg";
import rohan from "@/assets/executives-images/new/rohan.png";
import megha from "@/assets/executives-images/new/megha.jpg";
import nitin from "@/assets/executives-images/new/nitin.jpg";
import dhanraj from "@/assets/executives-images/new/dhanraj.jpg";
import shivam from "@/assets/executives-images/new/shivam.jpg";
import yogesh from "@/assets/executives-images/new/Yogesh_Tandan.jpg";
import mousumi from "@/assets/executives-images/new/mousumi .jpeg";
import rishabh from "@/assets/executives-images/new/rishabh.png";
import parthesh from "@/assets/executives-images/new/parthesh.jpeg";
import suruchi from "@/assets/executives-images/new/suruchi.jpg";
import dev from "@/assets/executives-images/new/dev.jpg";
import dalima from "@/assets/executives-images/new/dalima.png";
import kuldeep from "@/assets/executives-images/new/kuldeep.png";
import tulsi from "@/assets/executives-images/new/tulsi.png";

const team = [
  {
    name: "Yograj Rajput",
    position: "President",
    image: yog,
    linkedin: "https://www.linkedin.com/in/yograj-rajput-205316229/",
  },
  {
    name: "Sarvagya Singh",
    position: "Secretary",
    image: sarvagya,
    linkedin: "https://www.linkedin.com/in/sarvagya-singh-143252229/",
  },
  {
    name: "Suruchi Pandey",
    position: "Training and People head",
    image: suruchi,
    linkedin: "https://www.linkedin.com/in/suruchi-pandey-525a131a5/",
  },
  {
    name: "Yogesh Tandan",
    position: "Chief Technical Executive",
    image: yogesh,
    linkedin: "https://www.linkedin.com/in/yogesh-tandan/",
  },
  {
    name: "Parthesh Khandelwal",
    position: "Vice President / Chief Finance Executive",
    image: parthesh,
    linkedin: "https://www.linkedin.com/in/parthesh-khandelwal-a2429a284/",
  },
  {
    name: "Mousami Das",
    position: "Operations Head",
    image: mousumi,
    linkedin: "https://www.linkedin.com/in/mousumi-das-76634722b/",
  },
  {
    name: "Rohan Chandrakar",
    position: "Event Lead",
    image: rohan,
    linkedin: "https://www.linkedin.com/in/rohan-chandrakar-ba6691201/",
  },
  {
    name: "Mayank Agrawal",
    position: "Media Lead",
    image: mayank,
    linkedin: "https://www.linkedin.com/in/mayank-agrawal-414541228/",
  },
  {
    name: "Uttam Kumar Sahu",
    position: "Graphics Lead",
    image: uttam,
  },
  {
    name: "Aayush Sahu",
    position: "Operations Co-lead",
    image: ayush,
    linkedin: "https://www.linkedin.com/in/aayush-sahu-507036228/",
  },
  {
    name: "Dev Sahu",
    position: "Deputy Secretary",
    image: dev,
    linkedin: "https://www.linkedin.com/in/dev-sahu-8244541b5/",
  },
  {
    name: "Shivam Kumar Dewangan",
    image: shivam,
    position: "Deputy Technical Executive",
    linkedin: "https://www.linkedin.com/in/dshivam698/",
  },
  {
    name: "Rishabh Banchhor",
    position: "Event Co-lead",
    image: rishabh,
    linkedin: "https://www.linkedin.com/in/rishabh-banchhor-092608282/",
  },
  {
    name: "Megha Pandit",
    position: "Media Co-lead",
    image: megha,
    linkedin: "https://www.linkedin.com/in/megha-pandit-446313211/",
  },
  {
    name: "Dhanraj Sahu",
    position: "Graphics Co-lead",
    image: dhanraj,
    linkedin: "https://www.linkedin.com/in/dhanraj-sahu-09333824a/",
  },
  {
    name: "Nitin Dewangan",
    position: "Alumni Relations Lead",
    image: nitin,
    linkedin: "https://www.linkedin.com/in/nitindew/",
  },
  {
    name: "Dalima Sahu",
    position: "Android Lead",
    image: dalima,
    linkedin: "https://www.linkedin.com/in/dalima-sahu",
  },
  {
    name: "Kuldeep Paikara",
    position: "Media Team",
    linkedin: "https://www.linkedin.com/in/kuldeep-paikara-3957811b9",
    image: kuldeep,
  },
  {
    name: "Tulsi Ram Gavde",
    position: "Media Team",
    linkedin: "https://www.linkedin.com/in/tulsi-ram-gavde-4188a220b",
    image: tulsi,
  },
];

function TeamIllustration() {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-16 h-16 lg:w-20 lg:h-20 drop-shadow-md"
      aria-hidden="true"
    >
      <ellipse
        cx="48"
        cy="64"
        rx="34"
        ry="12"
        stroke="#60A5FA"
        strokeWidth="2.5"
      />
      <circle cx="48" cy="30" r="10" fill="#2563EB" />
      <path d="M32 62C32 51 39 44 48 44C57 44 64 51 64 62" fill="#3B82F6" />
      <circle cx="26" cy="38" r="7" fill="#60A5FA" />
      <path d="M14 62C14 54 19 49 26 49C30 49 33 51 35 54" fill="#93C5FD" />
      <circle cx="70" cy="38" r="7" fill="#60A5FA" />
      <path d="M82 62C82 54 77 49 70 49C66 49 63 51 61 54" fill="#93C5FD" />
    </svg>
  );
}

function OurTeam() {
  return (
    <main className="w-full">
      <SectionBackdrop className="py-12 sm:py-16">
        <SectionHeader
          eyebrow="Our Team"
          titlePrefix="Our"
          titleAccent="Team"
          subtitle="Meet the passionate people behind Code For Community"
          handwrittenLines={["Together We Code", "Together We Grow"]}
          rightDecoration={<TeamIllustration />}
        />

        <div className="grid select-none gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {team.map((member, index) => (
            <AnimatedCard key={member.name} index={index}>
              <OurTeamCard
                name={member.name}
                work={member.position}
                img={member.image}
                linkedin={member.linkedin}
                priority={index < 4}
              />
            </AnimatedCard>
          ))}
        </div>
      </SectionBackdrop>
    </main>
  );
}

export default OurTeam;
