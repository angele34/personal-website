"use client";

import React from "react";
import { motion } from "framer-motion";

import Navigation from "@/components/navbar";
import Footer from "@/components/footer";
import GrainOverlay from "@/components/grain-overlay";
import CourseCard from "@/components/course-card";
import OrgList from "@/components/org-list";

import { courseHistory, campusOrgs, outsideOrgs } from "@/data/courses";

export default function School() {
  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col">
      <GrainOverlay />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="relative z-10 flex flex-col flex-grow"
      >
        <Navigation />

        <main
          className="
            relative
            w-full
            max-w-[1600px]
            mx-auto
            flex-grow
            px-6
            sm:px-[8%]
            lg:px-[15%]
            pt-12
            md:pt-16
            lg:pt-20
            pb-8
          "
        >
          {/* Title */}
          <h1
            className="
              text-green-light
              font-helvetica
              font-semibold
              tracking-widest
              text-opacity-90
              text-[clamp(2.5rem,5vw,4rem)]
              leading-tight
              mb-6 md:mb-8
            "
          >
            School.
          </h1>

          {/* Description */}
          <p
            className="
              max-w-4xl
              text-content
              font-sans_serif
              font-normal
              text-[clamp(1rem,1.5vw,1.15rem)]
              leading-relaxed
              tracking-wider
              mb-12
            "
          >
            I&apos;m currently a third-year Computer Science student at De La
            Salle University, majoring in{" "}
            <span className="font-semibold">Software Technology</span> and
            minoring in{" "}
            <span className="font-semibold">Cybersecurity</span>. You can
            read about the relevant courses I&apos;m taking and what things
            I&apos;m currently involved in on campus here.
          </p>

          {/* Course Cards */}
          <div className="space-y-12 text-content-dark">
            {courseHistory.map((yearBlock) => (
              <section key={yearBlock.year}>
                <h2
                  className="
                    text-white
                    font-normal
                    tracking-widest
                    text-[clamp(1.4rem,2.5vw,1.9rem)]
                    underline
                    decoration-[#A3C269]
                    underline-offset-4
                    mb-6
                  "
                >
                  {yearBlock.year}
                </h2>

                <div className="space-y-2 text-center">
                  {yearBlock.groups.map((group, groupIndex) => (
                    <div
                      key={groupIndex}
                      className={`
                        grid
                        grid-cols-1
                        sm:grid-cols-2
                        gap-2
                        ${
                          group.length === 3
                            ? "lg:grid-cols-3"
                            : "lg:grid-cols-4"
                        }
                      `}
                    >
                      {group.map((course) => (
                        <CourseCard
                          key={course.code}
                          {...course}
                          variant={
                            groupIndex % 2 === 0 ? "accent" : "green"
                          }
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Organizations */}
          <div
            className="
              text-content
              text-left
              mt-16
              space-y-8
              text-[clamp(0.95rem,1.2vw,1.1rem)]
              leading-relaxed
            "
          >
            <OrgList
              title="Orgs/Clubs in Campus:"
              orgs={campusOrgs}
            />

            <OrgList
              title="Orgs outside campus:"
              orgs={outsideOrgs}
            />
          </div>
        </main>

        <Footer />
      </motion.div>
    </div>
  );
}