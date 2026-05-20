"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Step {
  id: string;
  title: string;
  description: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const STEPS: Step[] = [
  {
    id: "01",
    title: "Roof inspection",
    description:
      "We inspect the finished roof to ensure quality and long-term performance.",
  },
  {
    id: "02",
    title: "Clear guidance",
    description:
      "We walk you through every decision — materials, timelines, and costs — so you're never left guessing.",
  },
  {
    id: "03",
    title: "Professional installation",
    description:
      "Our certified crew installs with precision, following manufacturer specs and local building codes.",
  },
  {
    id: "04",
    title: "Final quality check",
    description:
      "A senior inspector reviews every inch before we consider the job done.",
  },
  {
    id: "05",
    title: "Project completion",
    description:
      "We hand over full documentation, warranties, and a clean site — ready for you to enjoy.",
  },
];

// ─── Sub-components ────────────────────────────────────────────────────────────

function GridIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <rect width="6" height="6" rx="1" fill="currentColor" />
      <rect x="8" width="6" height="6" rx="1" fill="currentColor" />
      <rect y="8" width="6" height="6" rx="1" fill="currentColor" />
      <rect x="8" y="8" width="6" height="6" rx="1" fill="currentColor" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.61 12 19.79 19.79 0 0 1 1.53 3.47 2 2 0 0 1 3.5 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.91A16 16 0 0 0 15.09 16l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 11 11"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
    >
      <line x1="5.5" y1="1" x2="5.5" y2="10" />
      <line x1="1" y1="5.5" x2="10" y2="5.5" />
    </svg>
  );
}

// ─── Step accordion item ───────────────────────────────────────────────────────

interface StepItemProps {
  step: Step;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

function StepItem({ step, isOpen, onToggle, index }: StepItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.05 }}
      layout
      onClick={onToggle}
      className={`
        rounded-2xl border cursor-pointer overflow-hidden select-none
        transition-colors duration-200 max-w-[350px] w-full
        ${isOpen ? "bg-[#ececea] border-transparent" : "bg-neutral-100 border-[#ddd] hover:border-[#bbb]"}
      `}
      whileHover={{ scale: 1.008 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-[18px] py-6">
        <div className="flex items-center gap-[14px]">
          <span className="text-lg font-bold tracking-wide text-[#e07a30] min-w-[22px]">
            {step.id}
          </span>
          <span className="text-lg font-semibold text-[#111] tracking-tight">
            {step.title}
          </span>
        </div>

        {/* +/× icon */}
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.22, ease: "easeInOut" }}
          className="w-7 h-7 rounded-full border border-[#bbb] flex items-center justify-center shrink-0 text-[#555]"
        >
          <PlusIcon />
        </motion.div>
      </div>

      {/* Description */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <p className="text-[13.5px] leading-relaxed text-[#555] px-[18px] pb-[18px] pl-[54px]">
              {step.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────

export default function RoofingProcess() {
  const [openStep, setOpenStep] = useState<string>("01");

  const handleToggle = (id: string) =>
    setOpenStep((prev) => (prev === id ? "" : id));

  return (
    <section className=" flex items-center w-full mx-auto justify-center  px-2 my-12">
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-10 max-w-6xl mx-auto w-full items-start">
        {/* ── LEFT ── */}
        <div className="flex flex-col gap-8 justify-between h-full">
          <div className="flex flex-col gap-6">
            {/* Label */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="flex items-center gap-2 text-[#111]"
            >
              <GridIcon />
              <span className="text-[11px] font-semibold tracking-[0.12em] uppercase">
                Our Process
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: "easeOut", delay: 0.05 }}
              className="text-[clamp(38px,5vw,58px)]  leading-[1.04] tracking-[-0.02em] text-[#111] m-0"
            >
              Roofing
              <br />
              made simple
            </motion.h1>
          </div>

          {/* Testimonial card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: "easeOut", delay: 0.1 }}
            className="bg-[#ececea] rounded-[18px] p-6 max-w-[350px]"
          >
            {/* Phone row */}
            <div className="flex items-center gap-3 pb-8 border-b border-[#ddd]">
              <div className="w-11 h-11 rounded-full bg-[#111] flex items-center justify-center shrink-0">
                <PhoneIcon />
              </div>
              <span className="text-xl font-semibold text-[#111]">
                +1 (555) 247-8901
              </span>
            </div>

            <p className="text-[13.5px] leading-relaxed text-[#444] my-3 pt-6">
              A professional experience from start to finish. The team worked
              efficiently and delivered high-quality results.
            </p>
            <p className="text-[13px] font-medium text-[#888]">
              — Michael Carter
            </p>
          </motion.div>
        </div>

        {/* ── CENTER — IMAGE ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.05 }}
          className="relative w-[clamp(300px,26vw,340px)] aspect-3/4 rounded-lg overflow-hidden  mx-auto lg:mx-0 shrink-0"
        >
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black/20 z-10 rounded-[20px]" />

          <Image
            src={
              "https://images.unsplash.com/photo-1608806667067-66ebd8b169e8?q=80&w=730&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            }
            alt="Professional roofer installing shingles on a residential home"
            fill
            sizes="(max-width: 768px) 90vw, 340px"
            className="object-cover"
            priority
          />
        </motion.div>

        {/* ── RIGHT — ACCORDION ── */}
        <div className="flex flex-col gap-2.5 pt-1">
          {STEPS.map((step, i) => (
            <StepItem
              key={step.id}
              step={step}
              isOpen={openStep === step.id}
              onToggle={() => handleToggle(step.id)}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
