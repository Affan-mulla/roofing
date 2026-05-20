"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "John Doe",
    role: "Homeowner",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
    quote:
      "I couldn't be happier with the roofing service. From the first consultation to the final inspection, the team was professional, efficient, and detail-oriented. My roof looks fantastic and I feel confident knowing it will last for years. Their craftsmanship and attention to detail truly exceeded my expectations.",
  },
  {
    id: 2,
    name: "Maria Adoe",
    role: "Homeowner",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
    quote:
      "The crew did an amazing job replacing our aging roof. They worked quickly without compromising quality and kept everything clean and organized. I appreciated their clear communication throughout the project. The new roof not only improves the look of our building but also provides reliable protection against harsh weather.",
  },
  {
    id: 3,
    name: "Samantha L.",
    role: "Real Estate Investor",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face",
    quote:
      "Working with this team across multiple investment properties has been an absolute pleasure. They consistently deliver on time, within budget, and the quality is unmatched. I trust them completely with every roofing project — they've become my go-to contractors.",
  },
  {
    id: 4,
    name: "Angel Loe",
    role: "Homeowner",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop&crop=face",
    quote:
      "From minor repairs to a full roof replacement, this team handled everything flawlessly. Their knowledge and expertise gave me peace of mind, and they explained each step clearly. The finished roof is durable, beautiful, and built to withstand time. I highly recommend their services to anyone looking for quality roofing work.",
  },
];

/* Cursive-style signature using a Google Font loaded via @import */
function Signature({ name } : { name: string }) {
  return (
    <span
      style={{
        fontFamily: "'Dancing Script', cursive",
        fontSize: "1.35rem",
        color: "#1a1a1a",
        lineHeight: 1,
      }}
    >
      {name}
    </span>
  );
}

function TestimonialCard({ t } : { t: typeof testimonials[0] }) {
  return (
    <div
      className="
        shrink-0 flex flex-col justify-between
        bg-neutral-200 rounded-2xl p-6 sm:p-8
        w-[78vw] sm:w-[55vw] md:w-[40vw] lg:w-auto
        h-full
      "
    >
      {/* Avatar */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 ring-2 ring-white">
          <Image
            src={t.avatar}
            alt={t.name}
            width={48}
            height={48}
            className="object-cover w-full h-full"
          />
        </div>
      </div>

      {/* Quote */}
      <p className="text-[#333] text-sm sm:text-[0.9rem] leading-relaxed flex-1 mb-4">
        &ldquo;{t.quote}&rdquo;
      </p>

      {/* Signature + role */}
      <div className="border-t border-neutral-300 pt-4 flex flex-col gap-0.5">
        <Signature name={t.name} />
        <span className="text-xs text-[#888] mt-1 tracking-wide">{t.role}</span>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const scrollRef = useRef(null);

  return (
    <>
      {/* Load Dancing Script font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600&display=swap');
      `}</style>

      <section className="w-full py-16 sm:py-20 lg:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            className="mb-10 sm:mb-14"
          >
            <p className="text-xs tracking-[0.18em] uppercase text-[#888] mb-4">
              Testimonials
            </p>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl  text-[#111] leading-tight max-w-3xl"
            >
              Clients share stories of trust —{" "}
              <span className="text-[#555]">
                craftsmanship, reliability, and roofs that protect homes.
              </span>
            </h2>
          </motion.div>

          {/* ── MOBILE: horizontal scroll ── */}
          <div
            ref={scrollRef}
            className="
              lg:hidden
              flex gap-4 overflow-x-auto pb-6
              snap-x snap-mandatory
              scrollbar-hide
              -mx-5 px-5
              sm:-mx-8 sm:px-8
            "
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="snap-start"
              >
                <TestimonialCard t={t} />
              </motion.div>
            ))}
            {/* End spacer */}
            <div className="shrink-0 w-1" />
          </div>

          {/* ── DESKTOP: 4-col grid ── */}
          <div className="hidden lg:grid grid-cols-4 gap-5">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <TestimonialCard t={t} />
              </motion.div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}