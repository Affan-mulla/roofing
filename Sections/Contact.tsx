"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// ─── Types ────────────────────────────────────────────────────────────────────

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  serviceType: string;
  message: string;
}

// ─── Input component ──────────────────────────────────────────────────────────

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[14px] font-semibold text-[#111] tracking-tight">
        {label}
        {required && <span className="text-[#111]">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputCls =
  "w-full rounded-[12px] border border-[#e4e4e4] bg-[#f8f7f5] px-4 py-3 text-[14px] text-[#111] placeholder:text-[#aaa] outline-none focus:border-[#b89a7a] focus:ring-2 focus:ring-[#b89a7a]/15 transition-all duration-150";

// ─── Main Component ───────────────────────────────────────────────────────────

export default function ScheduleService() {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    phone: "",
    email: "",
    serviceType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="w-full bg-white my-4 ">
      <div className="w-full bg-[url('https://cdn.prod.website-files.com/697c617ea13e67752def5e1c/6981b39241c3d76487ab3462_efd1e9c4c387bf0f5db6cb7c03441cd5_bg%20image-3.webp')] mx-auto rounded-2xl">

        {/*
          ══════════════════════════════════════════════
          OUTER LAYOUT
          lg: heading top-left | form top-right (overlapping)
              image bottom-left (overlaps form)
          ══════════════════════════════════════════════
          We use CSS grid with explicit rows/cols + z-index
          to reproduce the overlap effect from the design.
        */}
        <div
          className="
            grid gap-0 px-4 py-10 md:px-8
            grid-cols-1
            lg:grid-cols-[1fr_1fr]
            lg:grid-rows-[auto_1fr]
          "
        >

          {/* ── Heading — top left ── */}
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.52, ease: "easeOut", delay: 0 }}
            className="
              text-[clamp(32px,5vw,56px)] font-semibold tracking-tight
              leading-[1.06] text-white
              pb-6
              lg:pr-10 lg:pb-8
              col-start-1 row-start-1 self-end
            "
          >
            Schedule a<br />roofing service
          </motion.h2>

          {/*
            ── Form card — top right, bleeds down ──
            On lg it spans both rows (row 1–2) on col 2,
            and visually overlaps the image below on col 1.
          */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.52, ease: "easeOut", delay: 0.08 }}
            className="
              bg-white border border-[#e8e2d9] rounded-[22px] px-4 py-6 sm:px-10 sm:py-10
              shadow-[0_4px_40px_rgba(0,0,0,0.07)]
              col-start-1 row-start-2
              lg:col-start-2 lg:row-start-1 lg:row-span-2
              lg:ml-4 z-10
            "
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full gap-4 py-16 text-center">
                <div className="w-14 h-14 rounded-full bg-[#f0ece6] flex items-center justify-center">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#b89a7a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="text-[20px] font-bold text-[#111]">Request submitted!</h3>
                <p className="text-[14px] text-[#888] max-w-70">
                  We&apos;ll reach out within 24 hours to confirm your appointment.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-[13px] font-semibold text-[#b89a7a] hover:underline"
                >
                  Submit another request →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                {/* Row 1: Full name + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Full name" required>
                    <input
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={update}
                      placeholder="John Carter"
                      required
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Phone number">
                    <input
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={update}
                      placeholder="(555) 247-8901"
                      className={inputCls}
                    />
                  </Field>
                </div>

                {/* Row 2: Email + Service type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Email address" required>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={update}
                      placeholder="john@example.com"
                      required
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Service type">
                    <select
                      name="serviceType"
                      value={form.serviceType}
                      onChange={update}
                      className={`${inputCls} appearance-none cursor-pointer`}
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 14px center",
                        paddingRight: "38px",
                      }}
                    >
                      <option value="" disabled>Select a service</option>
                      <option value="inspection">Roof Inspection</option>
                      <option value="installation">New Installation</option>
                      <option value="repair">Roof Repair</option>
                      <option value="gutter">Gutter Services</option>
                      <option value="replacement">Full Replacement</option>
                      <option value="commercial">Commercial Roofing</option>
                    </select>
                  </Field>
                </div>

                {/* Row 3: Message */}
                <Field label="Message">
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={update}
                    placeholder="Briefly describe your roofing needs"
                    rows={4}
                    className={`${inputCls} resize-y min-h-27.5`}
                  />
                </Field>

                {/* Submit */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.975 }}
                  className="
                    mt-1 w-full sm:w-auto
                    bg-[#111] text-white text-[15px] font-bold
                    rounded-md  py-3
                    hover:bg-[#222] transition-colors duration-150
                    cursor-pointer outline-none
                  "
                >
                  Schedule services
                </motion.button>
              </form>
            )}
          </motion.div>

        

            {/* Glassy info card — bottom left */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.52, ease: "easeOut", delay: 0.28 }}
              className="

                bg-yellow-800/10 backdrop-blur
                border border-white/15
                rounded-[18px] p-7
                w-full h-fit md:mt-32 mt-6
                sm:w-[clamp(200px,55%,280px)]
              "
            >
              <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-white/80 mb-4">
                15+ Years of Roofing Experience
              </p>

              {/* Phone */}
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.61 12 19.79 19.79 0 0 1 1.53 3.47 2 2 0 0 1 3.5 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.91A16 16 0 0 0 15.09 16l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <span className="text-[15px] font-bold text-white leading-tight">
                  +1 (555) 247-8901
                </span>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center shrink-0 mt-0.5">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <span className="text-[15px] font-bold text-white leading-tight">
                  123 Main Street,
                  <br />City
                </span>
              </div>
            </motion.div>
         

        </div>
      </div>
    </section>
  );
}