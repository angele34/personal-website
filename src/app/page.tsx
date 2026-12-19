"use client";

import React from "react";
import { motion } from "framer-motion";

// Components
import Navigation from "@/components/navbar";
import Hero from "@/components/hero";
import Footer from "@/components/footer";
import GrainOverlay from "@/components/grain-overlay";

export default function App() {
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

        <main className="relative z-10 flex flex-grow items-center">
          <Hero />
        </main>

        <Footer />
      </motion.div>
    </div>
  );
}