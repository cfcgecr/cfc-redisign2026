"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FiArrowRight, FiMenu, FiX } from "react-icons/fi";
import cfcIcon from "../assets/cfc.svg";

const navLinks = [
  { name: "About", link: "/#about", match: "about" },
  { name: "Achievements", link: "/achievements", match: "achievements" },
  { name: "Events", link: "/events", match: "events" },
  { name: "Services", link: "/#service", match: "services" },
  { name: "Mentors", link: "/mentors", match: "mentors" },
  { name: "Our Team", link: "/team", match: "team" },
  { name: "Gallery", link: "/gallery", match: "gallery" },
];

const PREFETCH_ROUTES = [
  "/",
  "/achievements",
  "/events",
  "/mentors",
  "/team",
  "/gallery",
];

const JOIN_FORM_URL = "https://forms.gle/SBVYqAh1xvda9UnL7";

function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pendingMatch, setPendingMatch] = useState(null);
  const pathname = usePathname();
  const router = useRouter();
  const currentSegment = pathname.split("/")[1] || "";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setPendingMatch(null);
  }, [pathname]);

  // Pre-warm all header routes in the background so clicks open faster
  useEffect(() => {
    const timer = setTimeout(() => {
      PREFETCH_ROUTES.forEach((route) => {
        router.prefetch(route);
      });
    }, 300);
    return () => clearTimeout(timer);
  }, [router]);

  const handleNavClick = (item) => {
    if (!item.link.startsWith("/#")) {
      setPendingMatch(item.match);
    }
    setIsMenuOpen(false);
  };

  return (
    <nav
      className={`w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/92 backdrop-blur-md shadow-[0_8px_30px_rgba(10,26,60,0.08)] border-b border-blue-100/80"
          : "bg-white/75 backdrop-blur-md border-b border-blue-100/50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-16 sm:h-[72px]">
          {/* Brand Logo */}
          <Link
            href="/"
            prefetch={true}
            className="group flex items-center gap-2.5 shrink-0 rounded-xl py-1 focus:outline-none"
            aria-label="Code For Community Home"
          >
            <Image
              src={cfcIcon}
              alt=""
              className="cfc-logo-spin h-9 w-9 sm:h-10 sm:w-10 object-contain shrink-0"
              priority
            />
            <span className="flex flex-col text-left leading-[1.08] font-extrabold tracking-tight text-[#0046A6] text-[13px] sm:text-sm">
              <span>CODE FOR</span>
              <span>COMMUNITY</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((item) => {
              const isActive =
                pendingMatch === item.match ||
                (currentSegment !== "" && currentSegment === item.match);
              return (
                <li key={item.name}>
                  <Link
                    href={item.link}
                    prefetch={true}
                    onMouseEnter={() => router.prefetch(item.link.split("#")[0] || "/")}
                    onClick={() => handleNavClick(item)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all duration-150 ${
                      isActive
                        ? "bg-blue-100/90 text-[#1D63ED]"
                        : "text-[#0A1A3C]/85 hover:text-[#1D63ED] hover:bg-blue-50/70"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href={JOIN_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 cfc-btn-blue px-5 py-2.5 rounded-full text-sm font-bold shadow-pill"
            >
              <span>Join Now</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-blue-50 text-[#0A1A3C] hover:bg-blue-100 transition-colors"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <FiX className="w-5 h-5" />
              ) : (
                <FiMenu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-lg border-t border-blue-100 shadow-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1.5">
            {navLinks.map((item) => {
              const isActive =
                pendingMatch === item.match ||
                (currentSegment !== "" && currentSegment === item.match);
              return (
                <Link
                  key={item.name}
                  href={item.link}
                  prefetch={true}
                  onClick={() => handleNavClick(item)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-blue-50 text-[#1D63ED]"
                      : "text-[#0A1A3C] hover:bg-slate-50 hover:text-[#1D63ED]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <Link
              href={JOIN_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 cfc-btn-blue px-5 py-3 rounded-full text-sm font-bold shadow-pill sm:hidden"
            >
              <span>Join Now</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Nav;
