"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

// ─── Inverted Curve ───────────────────────────────────────────────────────────

export const InvertedCurve = ({
  className,
  fill,
}: {
  className?: string;
  fill?: string;
}) => (
  <svg
    className={`absolute w-[30px] h-[30px] z-10 ${className}`}
    viewBox="0 0 30 30"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M30 0L30 30L29.9863 30C29.9192 18.8984 29.4531 12.7483 26.1807 8.24414C24.9471 6.54625 23.4538 5.05293 21.7559 3.81933C17.2517 0.54692 11.1016 0.0798578 0 0.0126953L0 0L30 0Z"
      fill={fill || "#fff"}
    />
  </svg>
);

// ─── Data ─────────────────────────────────────────────────────────────────────

// Avatar positions mirror the Webflow scattered layout
// Each is absolutely positioned inside the team card
const AVATARS: { src: string; cls: string }[] = [
  {
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80&auto=format&fit=crop&crop=face",
    cls: "w-[68px] h-[68px] top-[8%] right-[20%]",
  },
  {
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80&auto=format&fit=crop&crop=face",
    cls: "w-[58px] h-[58px] top-[5%] right-[2%]",
  },
  {
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=80&auto=format&fit=crop&crop=face",
    cls: "w-[76px] h-[76px] top-[30%] right-[8%]",
  },
  {
    src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&q=80&auto=format&fit=crop&crop=face",
    cls: "w-[72px] h-[72px] bottom-[22%] left-[6%]",
  },
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80&auto=format&fit=crop&crop=face",
    cls: "w-[80px] h-[80px] bottom-[14%] left-[30%]",
  },
  {
    src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80&auto=format&fit=crop&crop=face",
    cls: "w-[64px] h-[64px] bottom-[22%] right-[2%]",
  },
  {
    src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80&auto=format&fit=crop&crop=face",
    cls: "w-[66px] h-[66px] bottom-[4%] left-[54%]",
  },
];


// ─── Component ────────────────────────────────────────────────────────────────

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-white my-8 mx-auto px-2 ">
      {/* ── Heading ── */}
      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="text-center text-[clamp(32px,5vw,54px)] tracking-[-0.025em] text-[#111] mb-10"
      >
        Why choose us
      </motion.h2>

      {/*
        ═══════════════════════════════════════════════════════════════
        OUTER GRID
        lg: two columns  →  [left-2-col-block]  [right-tall-col]
        ═══════════════════════════════════════════════════════════════
      */}
      <div
        className="
          grid max-w-[1100px] mx-auto gap-4
          grid-cols-1
          lg:grid-cols-[1fr_clamp(300px,34%,400px)]
          lg:items-stretch
        "
      >
        {/*
          ═══════════════════════════════════════
          LEFT BLOCK  (grid-why-choose-left)
          Two rows:
            top-row  → tile-01 | tile-02
            bot-row  → tile-03 | tile-04
          ═══════════════════════════════════════
        */}
        <div className="grid gap-4 grid-cols-1">
          <div className="grid  gap-4 grid-cols-1 md:grid-cols-2">
            {/* ── TILE 01 — Quality materials ── */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.975 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.52, ease: "easeOut" }}
              className="
              bg-[#f2f2f0] rounded-[22px] md:p-9 p-6
              flex flex-col justify-between
              min-h-[clamp(160px,20vw,300px)] 
            "
            >
              {/* Icon cluster: thumbs-up + stars */}
              <div className="flex items-end gap-1.5 text-[#e07a30]">
                {/* Thumb */}
                <svg xmlns="http://www.w3.org/2000/svg"  aria-hidden="true" role="img" className="iconify iconify--ic" width="50px" height="50px" preserveAspectRatio="xMidYMid meet" viewBox="0 0 24 24"><path fill="currentColor" d="M9 21h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2c0-1.1-.9-2-2-2h-6.31l.95-4.57l.03-.32c0-.41-.17-.79-.44-1.06L14.17 1L7.58 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2M9 9l4.34-4.34L12 10h9v2l-3 7H9zM1 9h4v12H1z"></path></svg>
                {/* Stars stacked: 2 on top, 1 below */}
                <div className="flex items-center flex-col gap-[3px] mb-[3px]">
                   <svg xmlns="http://www.w3.org/2000/svg"  aria-hidden="true" role="img" className="iconify iconify--ic" width="20px" height="20px" preserveAspectRatio="xMidYMid meet" viewBox="0 0 24 24"><path fill="currentColor" d="m22 9.24l-7.19-.62L12 2L9.19 8.63L2 9.24l5.46 4.73L5.82 21L12 17.27L18.18 21l-1.63-7.03zM12 15.4l-3.76 2.27l1-4.28l-3.32-2.88l4.38-.38L12 6.1l1.71 4.04l4.38.38l-3.32 2.88l1 4.28z"></path></svg>
                  <div className="flex gap-[3px]">
                    {[0, 1].map((k) => (
                   <svg key={k} xmlns="http://www.w3.org/2000/svg"  aria-hidden="true" role="img" className="iconify iconify--ic" width="20px" height="20px" preserveAspectRatio="xMidYMid meet" viewBox="0 0 24 24"><path fill="currentColor" d="m22 9.24l-7.19-.62L12 2L9.19 8.63L2 9.24l5.46 4.73L5.82 21L12 17.27L18.18 21l-1.63-7.03zM12 15.4l-3.76 2.27l1-4.28l-3.32-2.88l4.38-.38L12 6.1l1.71 4.04l4.38.38l-3.32 2.88l1 4.28z"></path></svg>
                    ))}
                  </div>
                  
                </div>
              </div>

              <h3 className="text-xl  leading-[1.25] tracking-tight mt-auto">
                Built with quality
                <br />
                materials
              </h3>
            </motion.div>

            {/* ── TILE 02 — Team + floating avatars ── */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.975 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.52, ease: "easeOut", delay: 0.05 }}
              className="relative rounded-[22px] overflow-hidden 
              min-h-[clamp(260px,20vw,300px)] h-full"
            >
              {/* BG photo */}
              <Image
                src={"https://images.unsplash.com/photo-1775217945500-dc7208bd83bb?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
                alt="Team background"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />

              {/* Counter text — top-left, above avatars */}
              <div className="relative z-[2] p-7.5">
                <p className="text-[13px] font-semibold text-white/75 tracking-wide leading-none mb-1">
                  Experienced Certified team
                </p>
                <p className="text-[46px] font-semibold text-white leading-none tracking-tight">
                  25+
                </p>
              </div>

              {/* Floating avatar bubbles */}
              {AVATARS.map((av, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.55 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    delay: 0.3 + i * 0.07,
                    duration: 0.42,
                    ease: "easeOut",
                  }}
                  className={`absolute ${av.cls} rounded-full border-[2.5px] border-white overflow-hidden z-[3]`}
                >
                  <Image
                    src={av.src}
                    alt={`Team member ${i + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover size-[clamp(48px,10vw,80px)]"
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
          <div className="grid md:grid-cols-5 grid-cols-1 gap-4">
            {/* ── TILE 03 — Dark stats ── */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.975 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.52, ease: "easeOut" }}
              className="
              bg-[#111] rounded-[22px] md:p-9 px-8 py-8 
              flex flex-col justify-between
              min-h-[250px] sm:min-h-[360px] col-span-3
            "
            >
              <div>
                <p className="text-[50px]  text-white leading-none tracking-tight">
                  1,200+
                </p>
                <p className=" font-medium text-white  mt-1.5">
                  roofs installed
                </p>
              </div>
              <p className="text-[14px] font-semibold text-white/70 leading-snug">
                Residential and commercial projects
                <br />
                delivered with consistent quality.
              </p>
            </motion.div>

            {/* ── TILE 04 — Testimonial ── */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.975 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.52, ease: "easeOut", delay: 0.05 }}
              className="
              bg-[#f2f2f0] rounded-[22px] p-6
              flex flex-col justify-between
              min-h-[250px] sm:min-h-[260px] col-span-2
            "
            >
              {/* Quote circle */}
              <div className="w-10 h-10 rounded-full bg-[#e07a30] flex items-center justify-center mb-2 shrink-0">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="white"
                  aria-hidden
                >
                  <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
                  <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
                </svg>
              </div>

              <p className="text-[15px] leading-relaxed text-[#333] flex-1 mt-1">
                Professional team with clear communication throughout.
              </p>

              <div className="mt-4 pt-4 border-t border-[#e0e0e0]">
                <p className="text-[14px] font-bold text-[#111]">
                  Michael Carter
                </p>
                <p className="text-[12px] text-[#888] mt-0.5 mb-3">
                  — Residential client
                </p>
                <div className="flex items-center gap-2">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="#e07a30"
                    aria-hidden
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  <span className="text-[15px] font-bold text-[#111]">4.9</span>
                  <span className="text-[12px] text-[#888]">
                    From verified clients
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        {/* ── END LEFT BLOCK ── */}

        {/*
          ═══════════════════════════════════════
          RIGHT BLOCK  (why-choose-right)
          Full-height tall inspector photo
          + CTA card pinned bottom-right with
            InvertedCurve notches
          ═══════════════════════════════════════
        */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.975 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.52, ease: "easeOut", delay: 0.08 }}
          className="relative rounded-[22px] overflow-hidden min-h-[480px] lg:min-h-0"
        >
          {/* Inspector photo */}
          <Image
            src={"https://images.unsplash.com/photo-1722619734320-9daad59bac19?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
            alt="Professional roofing inspector with clipboard"
            fill
            sizes="(max-width: 1024px) 100vw, 400px"
            className="object-cover object-top"
            priority
          />

          {/*
            CTA card — pinned bottom-right
            InvertedCurve usage:
              • Curve A  →  sits just ABOVE the card, flush with right edge
                            carves a concave notch at card's top-right corner
              • Curve B  →  sits at card top, just LEFT of the card
                            carves a concave notch at card's top-left corner
                            (flipped horizontally via scaleX(-1))
          */}
          <div className="absolute bottom-0 rounded-tr-[24px] left-0 z-10 bg-white pt-4 pr-4">
            {/* Curve A — top-right notch */}
            <InvertedCurve className="-bottom-0 -right-[30px] rotate-180" fill="#fff" />

            {/* Curve B — top-left notch (mirror) */}
            <InvertedCurve
              className="-top-[29px] left-0 rotate-270 scale-x-[-1]"
              fill="#fff"
            />

            {/* CTA card body */}
            <div
              className="rounded-[22px] py-10 px-4 w-[220px]  object-cover bg-center text-center relative "
            >
                <div className="absolute inset-0  rounded-[22px] z-10 bg-[url('https://images.unsplash.com/photo-1673645652800-1abf606a2772?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] object-cover bg-center " />
              <h3 className="text-[19px] font-bold text-white  leading-snug mb-5 z-20 relative">
                Need roofing
                <br />
                support?
              </h3>
              <Link
                href="#contact"
                className="group inline-flex items-center gap-2.5 text-[13px] relative font-semibold z-20 text-white"
              >
                <span>Contact us</span>
                <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/35 transition-colors duration-200">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </motion.div>
        {/* ── END RIGHT BLOCK ── */}
      </div>
    </section>
  );
}
