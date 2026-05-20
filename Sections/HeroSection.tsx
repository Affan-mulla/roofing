"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import CTAButton from "@/Components/CTAButton";
import Navbar from "@/Components/NavLinks";
import { InvertedCurve } from "@/Components/InvertatedCurve";

const IMAGES = ["/r1.jpg", "/r2.jpg", "/r3.jpg"];

const SERVICES = ["Installation", "Repairs", "Results"];



export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="w-full relative  min-h-screen  flex flex-col bg-white">
      {/* --- HEADER --- */}
      <header className=" w-full absolute flex justify-center z-30 top-4 md:top-0 px-4">
        <div className="w-full max-w-5xl bg-white h-14 rounded-sm md:rounded-b-lg md:rounded-t-none flex items-center justify-between md:px-10 px-6 relative">
          <div className="text-[22px] font-bold tracking-tight flex items-center">
            <Image
              src="/rooflogo.png"
              alt="Roofline Logo"
              width={42}
              height={42}
              className="rounded bg-white"
            />
            Roofline<span className="text-[10px] align-top ml-0.5">TM</span>
          </div>

          <Navbar />
          <CTAButton label="Free inspection" className="hidden lg:block" />

          
          {/* Top Notch Curves */}
          <InvertedCurve className="top-0 lg:block hidden -left-7.25" />
          <InvertedCurve className="top-0 -right-7.5 lg:block hidden rotate-270" />
        </div>
      </header>

      {/* --- HERO CONTENT --- */}
      <section className="relative bg-[url('/linebg.jpg')] md:py-32 pt-26 min-h-screen px-6 md:px-32 overflow-hidden rounded-2xl">
        <div className=" mx-auto grid grid-cols-1 lg:grid-cols-2 md:gap-16 gap-8 items-center md:px-22 md:py-12 ">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            className="text-white space-y-8 md:my-16 "
          >
            <h1 className="text-[42px] md:text-[80px] font-bold leading-none tracking-tight">
              Roofing built to last
            </h1>
            <p className="text-md md:text-[20px] text-white/90 max-w-lg font-medium leading-relaxed">
              Complete roofing solutions focused on durability, safety, and
              long-term protection.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <CTAButton label="View our services" />
            </div>
            <div className="bg-white/15 backdrop-blur-md border hidden  border-white/20 md:w-xs w-full px-6 py-4 rounded-sm md:flex items-center gap-4 mt-8">
              <div className="text-[13px] font-semibold space-y-7 text-white/80">
                <p>15+ years of roofing experience</p>
                <div className="text-[20px] font-bold text-white flex items-center gap-2 mt-1">
                  <span className="p-1.5 bg-white/20 rounded-full">📞</span>
                  +1 (555) 247-8901
                </div>
              </div>
            </div>
          </motion.div>

          {/* Carousel Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            className="relative z-10 mb-4 md:mb-0"
          >
            <div className="relative aspect-7/8 w-full rounded-[40px] overflow-hidden shadow-2xl bg-black">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={IMAGES[index]}
                    alt="Roofing project"
                    fill
                    className="object-cover"
                    priority
                  />
                </motion.div>
              </AnimatePresence>

              {/* Progress Labels */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[90%] flex gap-6">
                {SERVICES.map((label, i) => (
                  <div
                    key={label}
                    className="flex-1 cursor-pointer"
                    onClick={() => setIndex(i)}
                  >
                    <div className="h-1 bg-white/30 rounded-full overflow-hidden mb-3">
                      <motion.div
                        className="h-full bg-white"
                        animate={{ width: index === i ? "100%" : "0%" }}
                        transition={{
                          duration: index === i ? 5 : 0.2,
                          ease: "linear",
                        }}
                      />
                    </div>
                    <span
                      className={`text-[12px] font-bold tracking-wider uppercase transition-colors ${index === i ? "text-white" : "text-white/40"}`}
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- STATS FOOTER --- */}
      <footer className="relative bg-white hidden md:block ">
        {/* Bottom Notch Curves */}
        <div className="absolute -top-20 z-10 left-1/2 -translate-x-1/2 w-[94%] max-w-5xl h-20 bg-white rounded-t-lg">
          <InvertedCurve className="bottom-0 -left-7.25 rotate-90  " />
          <InvertedCurve className="bottom-0 -right-7.5 rotate-270 scale-x-[-1]" />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            className="max-w-4xl mx-auto px-6 z-20 flex flex-col md:flex-row justify-between  gap-12 py-4 items-center"
          >
            <p className="text-[20px] font-medium text-gray-700 max-w-sm leading-tight">
              A proven track record shaped by experience, quality, and
              craftsmanship.
            </p>

            <div className="flex gap-20">
              <div className="text-center md:text-left">
                <h3 className="text-xl font-bold text-gray-900">
                  1,200<span className="text-brand-orange ml-1">+</span>
                </h3>
                <p className="text-lg font-medium text-gray-500 mt-1">
                  Roofs installed
                </p>
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-xl font-bold text-gray-900">
                  100<span className="text-brand-orange ml-1">%</span>
                </h3>
                <p className="text-lg font-medium text-gray-500 mt-1">
                  Quality focus
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </footer>
    </main>
  );
}
