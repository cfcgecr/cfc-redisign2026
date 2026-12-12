"use client";

import React, { useState } from "react";
import { RiAccountCircleFill } from "react-icons/ri";
import Button from "../utils/nav_button";
import Image from "next/image";
import cfcImg from "../assets/cfc_full_logo.svg";
import "../styles/navbar.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const selectedPath = pathname.split("/")[1];
  console.log(selectedPath);

  const handleClick = () => {
    setOpen((open) => !open);
  };
  return (
    <nav className="flex items-center justify-between px-4 sm:px-12 py-2 bg-secondary-blue text-white">
      <Link
        href="/"
        className="w-32 h-12 flex justify-center items-center min-w-32 bg-white rounded-xl "
      >
        <Image className="h-auto w-32 " src={cfcImg} alt="cfc_logo" />
      </Link>
      <div className="flex items-center  ">
        <div className="hidden md:flex">
          <ul className="flex lg:space-x-8 md:space-x-2">
            {navLinks.map((link, i) => {
              return (
                <li key={i}>
                  <Link
                    href={link.link}
                    className={`nav-btn ${
                      selectedPath == link.name.toLowerCase() ? "active" : ""
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="signup md:flex space-x-3 min-w-fit items-center hidden">
        <Link href={"https://forms.gle/SBVYqAh1xvda9UnL7"}>
          <Button>Join Now</Button>
        </Link>
      </div>
      <div className="md:hidden">
        <button
          id="nav-icon"
          className={`${open ? "open" : ""}`}
          onClick={handleClick}
        >
          <span className="bg-white"></span>
          <span className="bg-white"></span>
          <span className="bg-white"></span>
        </button>
        <ul
          id="navbarLinks"
          className={` ${
            open ? "" : "hidden"
          } absolute top-[12px] left-0 w-full z-10 bg-secondary-blue mt-12 py-2 px-4 text-center`}
        >
          {navLinks.map((link, i) => {
            return (
              <li key={i}>
                <Link
                  onClick={() => setOpen(false)}
                  href={link.link}
                  className={`nav-btn block text-white text-base font-bold hover:text-primary-green py-2`}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}

          <div className="signup flex space-x-4 items-center justify-center">
            <RiAccountCircleFill className="text-4xl" />
            <Link href={"https://forms.gle/SBVYqAh1xvda9UnL7"}>
              <Button>Join Now</Button>
            </Link>
          </div>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;

const navLinks = [
  {
    name: "About",
    link: "/#about",
  },
  {
    name: "Events",
    link: "/events",
  },
  {
    name: "Services",
    link: "/#service",
  },
  {
    name: "Mentors",
    link: "/mentors",
  },
];
