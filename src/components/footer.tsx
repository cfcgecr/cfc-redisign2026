"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import cfcImg from "../assets/cfc_full_logo.svg";
import { RiTwitterXLine } from "react-icons/ri";
import { AiFillLinkedin, AiFillInstagram, AiFillMail } from "react-icons/ai";
import { FiSend, FiMapPin } from "react-icons/fi";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const quickLinks = [
  { name: "About Us", href: "/#about" },
  { name: "Events", href: "/events" },
  { name: "Our Team", href: "/team" },
  { name: "Mentors", href: "/mentors" },
  { name: "Achievements", href: "/achievements" },
  { name: "Gallery", href: "/gallery" },
];

function Footer() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent successfully!", {
      hideProgressBar: true,
      autoClose: 2500,
    });
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="relative overflow-hidden bg-[#0A1A3C] text-white pt-16 pb-8">
      <ToastContainer position="bottom-right" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-blue-600/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 w-80 h-80 rounded-full bg-cyan-500/15 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand & Socials */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center justify-center bg-white rounded-xl px-3 py-2"
            >
              <Image
                className="h-9 w-auto object-contain"
                src={cfcImg}
                alt="Code For Community"
              />
            </Link>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-sm">
              Unlocking Possibilities Through Code: Join Code For Community at
              CGIT Raipur and grow with passionate developers.
            </p>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-blue-200">
              <FiMapPin className="w-4 h-4 text-[#00B4D8] shrink-0" />
              <span>Chhattisgarh Institute of Technology, Raipur</span>
            </div>
            <div className="flex items-center gap-3 pt-1">
              <Link
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.instagram.com/codeforcommunity/"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#1D63ED] flex items-center justify-center transition-colors"
              >
                <AiFillInstagram size={20} />
              </Link>
              <Link
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.linkedin.com/company/codeforcomm/"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#1D63ED] flex items-center justify-center transition-colors"
              >
                <AiFillLinkedin size={20} />
              </Link>
              <Link
                target="_blank"
                rel="noopener noreferrer"
                href="https://twitter.com/cfc_gecr"
                aria-label="X / Twitter"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#1D63ED] flex items-center justify-center transition-colors"
              >
                <RiTwitterXLine size={18} />
              </Link>
              <Link
                target="_blank"
                rel="noopener noreferrer"
                href="mailto:codeforcommunity@gecraipur.ac.in"
                aria-label="Email"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#1D63ED] flex items-center justify-center transition-colors"
              >
                <AiFillMail size={20} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#00B4D8] mb-4">
              Explore
            </h3>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Reach out form */}
          <div className="lg:col-span-5">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6 backdrop-blur-sm">
              <h2 className="text-lg font-bold text-white mb-1">
                Reach out to us
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mb-4">
                Have questions, collaborations, or ideas? Drop us a message.
              </p>
              <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="py-2.5 px-3.5 rounded-xl bg-white/95 text-[#0A1A3C] text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
                    required
                    placeholder="Your Name"
                    type="text"
                  />
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="py-2.5 px-3.5 rounded-xl bg-white/95 text-[#0A1A3C] text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
                    required
                    placeholder="example@gmail.com"
                    type="email"
                  />
                </div>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  placeholder="Your Message..."
                  className="rounded-xl bg-white/95 text-[#0A1A3C] text-sm p-3.5 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#00B4D8]"
                  rows={3}
                />
                <button
                  type="submit"
                  className="cfc-btn-blue px-6 py-2.5 rounded-full text-sm font-bold inline-flex items-center justify-center gap-2 w-full sm:w-fit"
                >
                  <span>Send Message</span>
                  <FiSend className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} Code For Community. All rights
            reserved.
          </p>
          <p>Built by Code For Community • CGIT Raipur</p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
