import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <footer className="w-full mt-auto border-t border-[#2d2d2de9]">
      <div className="max-w-7xl mx-auto px-6 py-6 md:px-8 lg:px-12">
        <p
          className="
            font-inter
            tracking-wider
            text-content
            text-[clamp(0.75rem,0.6rem+0.4vw,1rem)]
            text-center
            leading-relaxed
          "
        >
          <span className="text-green-light">
            © 2026 Angel Arwen E. Reyes.
          </span>{" "}
          All rights reserved. This site is built with{" "}
          <Link
            href="https://nextjs.org/"
            className="transition hover:text-green-light hover:opacity-90"
            target="_blank"
            rel="noopener noreferrer"
          >
            Next.js
          </Link>{" "}
          and{" "}
          <Link
            href="https://tailwindcss.com/"
            className="transition hover:text-green-light hover:opacity-90"
            target="_blank"
            rel="noopener noreferrer"
          >
            Tailwind CSS
          </Link>
          , designed on{" "}
          <Link
            href="https://www.framer.com/"
            className="transition hover:text-green-light hover:opacity-90"
            target="_blank"
            rel="noopener noreferrer"
          >
            Framer
          </Link>
          .
        </p>
      </div>
    </footer>
  );
}