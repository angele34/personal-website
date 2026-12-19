"use client";

import React from "react";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section className="relative w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
      {/* Gradient Circle */}
      <div
        aria-hidden="true"
        className="
          absolute
          top-1/2
          left-[65%]
          -translate-x-1/2
          -translate-y-1/2
          w-[min(80vw,30rem)]
          aspect-square
          bg-gradient-radial
          from-[#91aa5f]/30
          to-[#121010]/30
          blur-[100px]
          opacity-80
          rounded-full
          pointer-events-none
          z-0
        "
      />

      {/* Content */}
      <div className="relative z-10 max-w-3xl py-[clamp(4rem,15vh,12rem)]">
        {/* Animated Heading */}
        <h1
          className="
            text-white
            text-opacity-90
            font-helvetica
            font-semibold
            tracking-widest
            text-[clamp(2rem,5vw,3.5rem)]
            leading-tight
            break-words
            mb-6 md:mb-8
          "
        >
          <TypeAnimation
            sequence={[
              "Angel Arwen E. Reyes",
              1500,
              "Angel Arwen",
              2000,
              "Angel Arwen E. Reyes.",
            ]}
            wrapper="span"
            cursor={true}
            repeat={0}
          />
        </h1>

        {/* Introduction */}
        <div
          className="
            max-w-2xl
            text-content
            font-sans_serif
            font-normal
            text-[clamp(1rem,1.3vw,1.25rem)]
            leading-relaxed
            tracking-wider
            space-y-4 md:space-y-6
          "
        >
          <p>
            Hi! I&apos;m Arwen, a student at DLSU majoring in Computer
            Science and a research student at the Center of Language
            Technologies (CeLT).
          </p>

          <p>
            You can read more about what I&apos;m currently involved with
            in the School section, or connect with me on LinkedIn.
          </p>
        </div>
      </div>
    </section>
  );
}