"use client";
import Image from "next/image";
import mrKhan from "../assets/faculties-images/mrkhan_s1.jpg";
import rhTalv from "../assets/faculties-images/rh_talv_s.jpg";
import raviKum from "../assets/faculties-images/ravi_kum_s.jpg";
import manjeetS from "../assets/faculties-images/manjeet_s.jpg";
import { SectionBackdrop, SectionHeader } from "./PageShell";

const msgFromFaculties = [
  {
    name: "Dr. M. R. Khan",
    position: "Principal",
    imgSrc: mrKhan,
    message:
      "We're excited to share in this virtual space the expertise and achievements that Code For Community offers. Our commitment is to nurture the tech talents within you, helping you find out your potential. We provide you a gateway to a world of possibilities where you can learn, explore and collaborate.",
  },
  {
    name: "Prof. R. H. Talwekar",
    position: "HOD CSE & ET&T",
    imgSrc: rhTalv,
    message:
      "We at Code For Community aim at bringing together students who fly high in the sky of opportunities along with collaboratively working on various events and sharing the knowledge among peers. It's a community where we all actively engage and learn together.",
  },
  {
    name: "Prof. Ravi Kumar",
    position: "Assistant Professor",
    imgSrc: raviKum,
    message:
      "We are here to inspire young minds to be the driving force in the field of coding. Code For Community is a platform to facilitate discussion, learning and interest in the field of coding, organize tech and non-tech events, and build up peers for the upcoming challenges.",
  },
  {
    name: "Prof. Manjeet Sonwani",
    position: "Assistant Professor",
    imgSrc: manjeetS,
    message:
      "Our objective at Code For Community is to establish a coding background culture to encourage students to explore incredible projects, events and build their skills. This community is a testament to the power of innovation and technology in the hands of students.",
  },
];

export default function MessageFaculty() {
  return (
    <SectionBackdrop className="w-full py-16 sm:py-20">
      <SectionHeader
        eyebrow="Words of Support"
        titlePrefix="Messages from"
        titleAccent="Faculties"
        subtitle="Guidance and encouragement from our faculty leadership at CGIT Raipur"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {msgFromFaculties.map((faculty) => (
          <article
            key={faculty.name}
            className="bg-white rounded-2xl border border-blue-100/80 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col items-center text-center"
          >
            <div className="relative w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-[#1D63ED] to-[#00B4D8] mb-4 shrink-0">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-white">
                <Image
                  className="object-cover"
                  src={faculty.imgSrc}
                  alt={faculty.name}
                  fill
                  sizes="96px"
                />
              </div>
            </div>

            <h3 className="text-base sm:text-lg font-extrabold text-[#0A1A3C]">
              {faculty.name}
            </h3>
            <span className="mt-1.5 inline-block px-3 py-1 rounded-full bg-blue-50 text-[#1D63ED] text-xs font-bold uppercase tracking-wide">
              {faculty.position}
            </span>

            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              &ldquo;{faculty.message}&rdquo;
            </p>
          </article>
        ))}
      </div>
    </SectionBackdrop>
  );
}
