"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useCallback } from "react";
import { motion, useAnimationFrame, useMotionValue, wrap } from "framer-motion";

// ─── Data ─────────────────────────────────────────────────────────────────────

const PROJECTS = [
  {
    title: "Gutter installation for suburban home",
    category: "Residential Roofing",
    image:
      "https://images.unsplash.com/photo-1524568292009-5c8f3fe5dcc7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    href: "#",
  },
  {
    title: "Residential roof replacement",
    category: "Roofing Services",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&auto=format&fit=crop",
    href: "#",
  },
  {
    title: "Commercial flat roof installation",
    category: "Commercial Roofing",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&auto=format&fit=crop",
    href: "#",
  },
  {
    title: "Tile roof repair & restoration",
    category: "Roof Repair",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80&auto=format&fit=crop",
    href: "#",
  },
  {
    title: "Metal roofing for modern home",
    category: "Metal Roofing",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80&auto=format&fit=crop",
    href: "#",
  },
];

const PARTNERS = [
  { name: "Nextmove",  icon: "✦" },
  { name: "U-Turn",   icon: "↺" },
  { name: "Product.", icon: "◎" },
  { name: "luminous", icon: "◈" },
  { name: "ProNature",icon: "❧" },
];

// ─── Marquee ──────────────────────────────────────────────────────────────────

function MarqueeStrip() {
  const x = useMotionValue(0);
  // Duplicate 4× so there's always enough content to fill any screen width
  const items = [...PARTNERS, ...PARTNERS, ...PARTNERS, ...PARTNERS];
  // 5 items × ~130px each = 650px per set → wrap at -650
  const WRAP_AT = -650;

  useAnimationFrame(() => {
    x.set(wrap(WRAP_AT, 0, x.get() - 0.55));
  });

  return (
    <div className="w-full bg-white rounded-sm overflow-hidden py-4 px-6">
      <div className="flex items-center sm:gap-6 gap-2 overflow-hidden sm:flex-row flex-col">
        {/* Static label */}
        <span className="text-[13px] font-semibold text-[#888] whitespace-nowrap shrink-0">
          Trusted partners
        </span>
        <div className="sm:w-px sm:h-5 h-px w-full bg-[#e0e0e0] shrink-0" />

        {/* Scrolling track */}
        <div className="overflow-hidden flex-1">
          <motion.div
            style={{ x }}
            className="flex items-center gap-12 whitespace-nowrap will-change-transform"
          >
            {items.map((p, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#444] select-none"
              >
                <span className="text-[#aaa] text-[12px]">{p.icon}</span>
                {p.name}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// ─── Arrow Button ─────────────────────────────────────────────────────────────

function ArrowBtn({
  dir,
  onClick,
  disabled,
}: {
  dir: "left" | "right";
  onClick: () => void;
  disabled: boolean;
}) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.08 } : {}}
      whileTap={!disabled ? { scale: 0.92 } : {}}
      aria-label={dir === "left" ? "Previous project" : "Next project"}
      className={`
        w-10 h-10 rounded-full border flex items-center justify-center
        transition-colors duration-150 outline-none
        ${disabled
          ? "border-white/10 text-white/20 cursor-not-allowed"
          : "border-white/25 text-white hover:bg-white/10 cursor-pointer"
        }
      `}
    >
      <svg
        width="16" height="16" viewBox="0 0 24 24"
        fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        aria-hidden
        style={{ transform: dir === "left" ? "rotate(180deg)" : undefined }}
      >
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </svg>
    </motion.button>
  );
}

// ─── Project Card ─────────────────────────────────────────────────────────────

function ProjectCard({
  project,
  index,
  isVisible,
  className = "",
}: {
  project: (typeof PROJECTS)[0];
  index: number;
  isVisible: boolean;
  className?: string;
}) {
  return (
    <motion.div
      // Animate in when it enters the visible window
      initial={{ opacity: 0, y: 18 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 0 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1], delay: index * 0.06 }}
      className={`shrink-0 w-full flex flex-col gap-3 ${className}`}
      whileHover="hover"
    >
      <Link href={project.href} className="block group relative">
        {/* Image */}
        <div className="relative w-full aspect-4/3 rounded-[18px] overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            draggable={false}
            sizes="(max-width: 767px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03] pointer-events-none"
          />

          {/* Arrow badge — always visible, lifts on hover */}
          <motion.div
            variants={{ hover: { scale: 1.12, backgroundColor: "rgba(255,255,255,0.25)" } }}
            className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-black/55 backdrop-blur-sm border border-white/20 flex items-center justify-center"
          >
            <svg
              width="14" height="14" viewBox="0 0 24 24"
              fill="none" stroke="white"
              strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              aria-hidden
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </motion.div>
        </div>

        {/* Text */}
        <div className="mt-3">
          <h3 className="text-xl text-white leading-snug tracking-tight group-hover:text-white/80 transition-colors">
            {project.title}
          </h3>
          <p className="text-sm font-semibold text-white/60 mt-1">
            {project.category}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function RecentProjects() {
  // Index of the FIRST visible card (we show 2 at a time)
  const [startIdx, setStartIdx] = useState(0);
  const VISIBLE = 2;

  const canPrev = startIdx > 0;
  const canNext = startIdx + VISIBLE < PROJECTS.length;

  // ── Arrow navigation ──
  const navigate = useCallback(
    (dir: "prev" | "next") => {
      setStartIdx((prev) => {
        const next = dir === "next"
          ? Math.min(prev + 1, PROJECTS.length - VISIBLE)
          : Math.max(prev - 1, 0);
        return next;
      });
    },
    []
  );

  // ── Touch-only drag (mobile) ──
  const touchStartX = useRef(0);
  const SWIPE_THRESHOLD = 50; // px

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) < SWIPE_THRESHOLD) return;
    if (delta > 0 && canNext) navigate("next");
    if (delta < 0 && canPrev) navigate("prev");
  };

  const visibleProjects = PROJECTS.slice(startIdx, startIdx + VISIBLE);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      className="w-full bg-black rounded-2xl px-4 sm:px-8 lg:px-20 pt-14 pb-10  flex flex-col gap-4"
    >

      {/* ── Header ── */}
      <div className="flex items-start justify-between gap-4">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="text-[clamp(26px,4.5vw,50px)] text-white tracking-tight leading-[1.08]"
        >
          Recent roofing
          <br />
          projects
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ delay: 0.18 }}
          className="flex items-center gap-2 pt-1 shrink-0"
        >
          <ArrowBtn dir="left"  onClick={() => navigate("prev")} disabled={!canPrev} />
          <ArrowBtn dir="right" onClick={() => navigate("next")} disabled={!canNext} />
        </motion.div>
      </div>

      {/*
        ── Cards grid ──
        Mobile:  one full-width card at a time, touch-swipe to navigate
        Desktop: 2 columns side-by-side
      */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 touch-pan-y mb-5"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {visibleProjects.map((project, i) => (
          <ProjectCard
            key={`${startIdx}-${i}`}
            project={project}
            index={i}
            isVisible
            className={i === 1 ? "hidden md:flex" : ""}
          />
        ))}
      </motion.div>

      {/* ── Dot indicators ── */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        className="flex items-center justify-center gap-2 mb-4"
      >
        {Array.from({ length: PROJECTS.length - VISIBLE + 1 }).map((_, i) => (
          <button
            key={i}
            onClick={() => setStartIdx(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`
              rounded-full transition-all duration-250 outline-none
              ${i === startIdx
                ? "w-6 h-1.75 bg-white"
                : "w-1.75 h-1.75 bg-white/25 hover:bg-white/45"
              }
            `}
          />
        ))}
      </motion.div>

      {/* ── Marquee strip ── */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <MarqueeStrip />
      </motion.div>
    </motion.section>
  );
}