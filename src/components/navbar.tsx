"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

// Icons
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <nav className="relative z-20 w-full border-b border-[#2d2d2de9]">
      <div className="flex items-center justify-between px-4 py-4 md:px-8 lg:px-20 xl:px-20">
        <div className="flex items-center text-white font-medium text-nav lg:ml-8">
          <Link href="/" aria-label="Home" className="mr-2">
            <Image
              src="/favicon.ico"
              alt="Koala logo"
              width={32}
              height={32}
              className="transition duration-200 hover:scale-110"
              unoptimized
            />
          </Link>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center">
            <Link
              href="/school"
              className="px-2 py-1 hover:text-green-light transition delay-100"
            >
              School
            </Link>

            {/* <Link
              href="/about"
              className="px-2 py-1 hover:text-green-light transition delay-100"
            >
              About
            </Link> */}

            <Link
              href="/projects"
              className="px-2 py-1 hover:text-green-light transition delay-100"
            >
              Projects
            </Link>
          </div>
        </div>

        {/* Desktop social icons */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            href="https://github.com/angele34"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-white hover:text-green-light transition delay-100"
          >
            <FaGithub size={25} />
          </a>

          <a
            href="https://www.linkedin.com/in/angel-arwen-e-3a1b68246/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-white hover:text-green-light transition delay-100"
          >
            <FaLinkedin size={25} />
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="text-white hover:text-green-light transition delay-100"
          >
            {isOpen ? <RxCross2 size={30} /> : <RxHamburgerMenu size={30} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {isOpen && (
        <div className="flex flex-col items-center justify-center w-full py-8 text-white text-p-xl md:hidden">
          <Link
            href="/school"
            onClick={() => setIsOpen(false)}
            className="py-1 hover:text-green-light transition delay-100"
          >
            School
          </Link>

          <Link
            href="/about"
            onClick={() => setIsOpen(false)}
            className="py-1 hover:text-green-light transition delay-100"
          >
            About
          </Link>

          <Link
            href="/projects"
            onClick={() => setIsOpen(false)}
            className="py-1 hover:text-green-light transition delay-100"
          >
            Projects
          </Link>

          <div className="flex mt-4 space-x-4">
            <a
              href="https://github.com/angele34"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-white hover:text-green-light transition delay-100"
            >
              <FaGithub size={25} />
            </a>

            <a
              href="https://www.linkedin.com/in/angel-arwen-e-3a1b68246/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-white hover:text-green-light transition delay-100"
            >
              <FaLinkedin size={25} />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}