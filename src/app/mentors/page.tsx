"use client";
import React from "react";
import OurTeamCard from "../team/components/ourTeamCard";
import { SectionBackdrop, SectionHeader } from "@/components/PageShell";
import AnimatedCard from "@/components/animtedCard";
import mrKhan from "../../assets/faculties-images/mrkhan_s1.jpg";
import rhTalv from "../../assets/faculties-images/rh_talv_s.jpg";
import manjit from "../../assets/faculties-images/manjeet_s.jpg";
import raviKum from "../../assets/faculties-images/ravi_kum_s.jpg";
import atul from "../../assets/faculties-images/atul.jpeg";
import avinash from "../../assets/faculties-images/avinash.jpeg";
import rahul from "../../assets/faculties-images/rahul.png";
import abhinav from "../../assets/faculties-images/abhinav.png";
import prince from "../../assets/faculties-images/prince.png";
import nitish from "../../assets/faculties-images/nitish.png";
import asad from "../../assets/faculties-images/asad.png";
import piyush from "../../assets/faculties-images/piyush.png";
import yogesh from "@/assets/executives-images/old/yogesh.jpg";
import subhi from "@/assets/executives-images/old/subhi_sahu.jpg";
import saurabh from "@/assets/executives-images/old/saurabh.jpg";
import rishita from "@/assets/executives-images/old/rishita.jpg";
import nidhi from "@/assets/executives-images/old/nidhi.jpg";
import jasmine from "@/assets/executives-images/old/jasmine.jpg";
import yash from "@/assets/executives-images/old/yash.png";
import chandan from "@/assets/executives-images/old/chandan.png";
import ankit from "@/assets/executives-images/old/ankit(1).jpg";
import akansh from "@/assets/executives-images/old/Akansh_Patel.jpg";
import aaditya from "@/assets/executives-images/old/Aditya_Sharma.jpg";
import shashway from "@/assets/executives-images/old/Shashwat.jpeg";
import nupur from "@/assets/executives-images/old/Nupur.jpg";
import ayushi from "@/assets/executives-images/old/ayushi.jpg";
import namrata from "@/assets/executives-images/old/namrata.png";
import devesh from "@/assets/executives-images/old/devesh.png";
import bhagya from "@/assets/executives-images/old/Bhagyalaxmi.jpeg";
import deepika from "@/assets/executives-images/old/deepika.png";
import lalini from "@/assets/executives-images/old/lalini.png";
import vyapak from "@/assets/executives-images/old/vyapak.png";

const facultyMembers = [
  {
    name: "Prof. Dr. M. R. Khan",
    role: "Principal",
    institution: "CGIT Raipur",
    imgSrc: mrKhan,
  },
  {
    name: "Prof. Dr. R.H Talwaker",
    role: "HOD CSE & ET&T",
    institution: "CGIT Raipur",
    imgSrc: rhTalv,
  },
  {
    name: "Mr Ravi Kumar",
    role: "Asst. Prof. & Faculty Incharge",
    institution: "CGIT Raipur",
    imgSrc: raviKum,
  },
  {
    name: "Mr Manjit Sonwani",
    role: "Asst. Prof.",
    institution: "CGIT Raipur",
    imgSrc: manjit,
  },
];

const founders = [
  {
    name: "Avinash Vishwakarma",
    work: "Founder • SDE GeoIQ",
    imgSrc: avinash,
    linkedin: "https://www.linkedin.com/in/avinash-vishwakarma-883026165/",
  },
  {
    name: "Atul Yadav",
    work: "Founder • SDE WireWheel",
    imgSrc: atul,
    linkedin: "https://www.linkedin.com/in/avikki/",
  },
  {
    name: "Rahul S Chauhan",
    work: "Founder • SDE Voosh",
    imgSrc: rahul,
    linkedin: "https://www.linkedin.com/in/rahul-s-chauhan-005223199/",
  },
  {
    name: "Asad Ali",
    work: "Founder • M-Tech IISc Bangalore",
    imgSrc: asad,
    linkedin: "https://www.linkedin.com/in/asad-ali-64138a176/",
  },
  {
    name: "Piyush Verma",
    work: "Founder • Ex-Intelligence Bureau, MHA",
    imgSrc: piyush,
    linkedin: "https://www.linkedin.com/in/piyush-verma-aviatorpiyush/",
  },
  {
    name: "Yogesh Kumar Sahu",
    work: "Founder • M-Tech IISc Bangalore",
    imgSrc: yogesh,
    linkedin: "https://www.linkedin.com/in/yogeshksahu1703/",
    instagram: "https://www.instagram.com/yogesh_ks_17/",
  },
  {
    name: "Abhinav Sharma",
    work: "Founder • Associate Software Engineer @Fincons",
    imgSrc: abhinav,
    linkedin: "https://www.linkedin.com/in/abhinav-sharma02/",
    instagram: "https://www.instagram.com/abhi9_sharma/",
  },
  {
    name: "Nitish Kushwaha",
    work: "Founder • SDE @Kwikpic",
    imgSrc: nitish,
    linkedin: "https://www.linkedin.com/in/nitish-kk/",
  },
];

const guidingMentors = [
  {
    name: "Deepika Mahendra",
    work: "MES || Apriso Developer at Havells India Ltd",
    imgSrc: deepika,
    linkedin: "https://www.linkedin.com/in/deepika-mahendra-a052741a1/",
  },
  {
    name: "Devesh Swarnkar",
    work: "Full Stack Intern KodNest",
    imgSrc: devesh,
    linkedin: "https://www.linkedin.com/in/devesh-swarnkar/",
  },
  {
    name: "Yash Joglekar",
    work: "PGP in AI and DS at Jio Institute 24-25",
    imgSrc: yash,
    linkedin: "",
  },
  {
    name: "Chandan Soni",
    work: "NextJs Developer @Amicus Technology",
    imgSrc: chandan,
    linkedin: "https://www.linkedin.com/in/chandan-soni314/",
  },
  {
    name: "Namrata Pandey",
    work: "Intern DRDO (DRDL)",
    linkedin: "https://www.linkedin.com/in/namrata-pandey-8843861a4/",
    imgSrc: namrata,
  },
  {
    name: "Lalini Sahu",
    work: "Jr. React Native Developer (Focus Media)",
    imgSrc: lalini,
    linkedin: "https://www.linkedin.com/in/lalini-sahu-18ab62238/",
  },
  {
    name: "Prince Kushwaha",
    work: "Trainee @PW (Physics Wallah)",
    imgSrc: prince,
    linkedin: "https://www.linkedin.com/in/prince-kushwaha-1838a2180/",
  },
  {
    name: "Ayushi Thakur",
    work: "Alumni Mentor",
    imgSrc: ayushi,
    linkedin: "https://www.linkedin.com/in/ayushi-thakur-6a05a3201/",
  },
  {
    name: "Nupur Mishra",
    work: "Alumni Mentor",
    imgSrc: nupur,
    linkedin: "https://www.linkedin.com/in/nupumishra/",
  },
  {
    name: "Shashwat",
    work: "Alumni Mentor",
    imgSrc: shashway,
    linkedin: "https://www.linkedin.com/in/shashwat-dhurandhar-505187214/",
  },
  {
    name: "Bhagyalaxmi A.",
    work: "Alumni Mentor",
    imgSrc: bhagya,
    linkedin: "https://www.linkedin.com/in/allelbhagya/",
  },
  {
    name: "Aditya Sharma",
    work: "Alumni Mentor",
    imgSrc: aaditya,
    linkedin: "https://www.linkedin.com/in/aditya-sharma-29aa39222/",
  },
  {
    name: "Shubhi Sahu",
    work: "Alumni Mentor",
    imgSrc: subhi,
    linkedin: "https://www.linkedin.com/in/shubhi-sahu/",
  },
  {
    name: "Saurabh Sahu",
    work: "Alumni Mentor",
    imgSrc: saurabh,
    linkedin: "https://www.linkedin.com/in/sourabh-sahu-9055041b4/",
  },
  {
    name: "Vyapak Tiwari",
    imgSrc: vyapak,
    linkedin: "https://www.linkedin.com/in/vyapak/",
    work: "Talent Acquisition Keka HR",
  },
  {
    name: "Rishita",
    work: "Alumni Mentor",
    imgSrc: rishita,
    linkedin: "https://www.linkedin.com/in/rishita-ghosh-799645204/",
  },
  {
    name: "Nidhi",
    work: "Alumni Mentor",
    imgSrc: nidhi,
    linkedin: "https://www.linkedin.com/in/rishita-ghosh-799645204/",
  },
  {
    name: "Jasmine",
    work: "Alumni Mentor",
    imgSrc: jasmine,
    linkedin: "https://www.linkedin.com/in/jasmine-kispotta-5411bb223/",
  },
  {
    name: "Ankit Chandrakar",
    work: "Alumni Mentor",
    imgSrc: ankit,
    linkedin: "https://www.linkedin.com/in/ankit-chandrakar-001akki/",
  },
  {
    name: "Akansh Patel",
    work: "Alumni Mentor",
    imgSrc: akansh,
    linkedin: "https://www.linkedin.com/in/akansh-patel-9b9239219/",
  },
];

function MentorIllustration() {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-16 h-16 lg:w-20 lg:h-20 drop-shadow-md"
      aria-hidden="true"
    >
      <circle cx="38" cy="36" r="12" fill="#60A5FA" />
      <path d="M18 70C18 57 27 49 38 49C49 49 58 57 58 70" fill="#93C5FD" />
      <circle cx="68" cy="46" r="8" fill="#2563EB" />
      <path d="M56 72C56 63 61 57 68 57C75 57 80 63 80 72" fill="#3B82F6" />
      <path
        d="M68 18L70.5 23.5L76.5 24.3L72 28.5L73.2 34.5L68 31.6L62.8 34.5L64 28.5L59.5 24.3L65.5 23.5L68 18Z"
        fill="#1D63ED"
      />
    </svg>
  );
}

function Mentors() {
  return (
    <main className="w-full">
      {/* Guiding Mentors (Faculty) */}
      <SectionBackdrop className="py-12 sm:py-16">
        <SectionHeader
          eyebrow="Our Guidance"
          titlePrefix="Guiding"
          titleAccent="Mentors"
          subtitle="Learn from experienced professionals and industry experts"
          handwrittenLines={["Learn • Grow • Succeed"]}
          rightDecoration={<MentorIllustration />}
        />

        <div className="grid select-none gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {facultyMembers.map((member, index) => (
            <AnimatedCard key={member.name} index={index}>
              <OurTeamCard
                name={member.name}
                work={member.role}
                institution={member.institution}
                img={member.imgSrc}
              />
            </AnimatedCard>
          ))}
        </div>
      </SectionBackdrop>

      {/* Founders */}
      <SectionBackdrop className="py-12 sm:py-16">
        <SectionHeader
          eyebrow="Our Founders"
          titleAccent="Founders"
          subtitle="The visionaries behind Code For Community"
        />

        <div className="grid select-none gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {founders.map((founder, index) => (
            <AnimatedCard key={founder.name} index={index}>
              <OurTeamCard
                name={founder.name}
                work={founder.work}
                img={founder.imgSrc}
                linkedin={founder.linkedin}
                insta={founder.instagram}
              />
            </AnimatedCard>
          ))}
        </div>
      </SectionBackdrop>

      {/* Alumni & Past Members */}
      <SectionBackdrop className="py-12 sm:py-16">
        <SectionHeader
          eyebrow="Alumni Network"
          titlePrefix="Our Alumni &"
          titleAccent="Past Members"
          subtitle="Seniors and alumni guiding the next wave of developers at CGIT Raipur"
        />

        <div className="grid select-none gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {guidingMentors.map((mentor, index) => (
            <AnimatedCard key={mentor.name} index={index}>
              <OurTeamCard
                name={mentor.name}
                work={mentor.work}
                img={mentor.imgSrc}
                linkedin={mentor.linkedin}
              />
            </AnimatedCard>
          ))}
        </div>
      </SectionBackdrop>
    </main>
  );
}

export default Mentors;
