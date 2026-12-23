"use client";

import { motion, useReducedMotion } from "framer-motion";
import Navigation from "@/components/navbar";
import Footer from "@/components/footer";
import GrainOverlay from "@/components/grain-overlay";
import ProjectCard from "@/components/project-card";
import { projects } from "@/data/projects";

export default function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <GrainOverlay />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.5 }}
        className="relative z-10 flex grow flex-col"
      >
        <Navigation />

        <main
          className="
            relative
            w-full
            flex-grow
            px-6
            sm:px-[8%]
            pt-12
            md:pt-16
            lg:pt-20
            pb-12
          "
        >
          <div className="w-full max-w-[960px] 2xl:max-w-[1152px] mx-auto">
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
                mb-10 md:mb-14
              "
            >
              Projects.
            </h1>

            {/* Description */}
            {/* <p className="max-w-4xl
              text-content
              font-sans_serif
              font-normal
              text-[clamp(1rem,1.5vw,1.15rem)]
              leading-relaxed
              tracking-wider
              mb-12"
              >
              
              </p> */}

            {/* Project Cards */}
            <div
              className="
                grid
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-3
                gap-x-4
                gap-y-6
                md:gap-y-8
              "
            >
              {projects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        </main>

        <Footer />
      </motion.div>
    </div>
  );
}