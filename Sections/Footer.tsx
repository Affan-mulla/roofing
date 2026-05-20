"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const pagesCol1 = [
  { label: "Home", href: "#", active: true },
  { label: "About", href: "#" },
  { label: "Services", href: "#" },
  { label: "Contact", href: "#" },
];

const pagesCol2 = [
  { label: "Team", href: "#" },
  { label: "Gallery", href: "#" },
  { label: "Reviews", href: "#" },
  { label: "Projects", href: "#" },
];


function DribbbleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm6.605 4.61a8.502 8.502 0 0 1 1.93 5.314c-.281-.054-3.101-.629-5.943-.271-.065-.141-.12-.293-.184-.445a25.416 25.416 0 0 0-.564-1.236c3.145-1.28 4.577-3.124 4.761-3.362zM12 3.475c2.17 0 4.154.813 5.662 2.148-.152.216-1.443 1.941-4.48 3.08-1.399-2.57-2.95-4.675-3.189-5A8.687 8.687 0 0 1 12 3.475zm-3.633.803a53.896 53.896 0 0 1 3.167 4.935c-3.992 1.063-7.517 1.04-7.896 1.04a8.581 8.581 0 0 1 4.729-5.975zM3.453 12.01v-.26c.37.01 4.512.065 8.775-1.215.25.477.477.965.694 1.453-.109.033-.228.065-.336.098-4.404 1.42-6.747 5.303-6.942 5.629a8.522 8.522 0 0 1-2.19-5.705zM12 20.547a8.482 8.482 0 0 1-5.239-1.8c.152-.315 1.888-3.656 6.703-5.337.022-.01.033-.01.054-.022a35.318 35.318 0 0 1 1.823 6.475 8.4 8.4 0 0 1-3.341.684zm4.761-1.465c-.086-.52-.542-3.015-1.659-6.084 2.679-.423 5.022.271 5.314.369a8.468 8.468 0 0 1-3.655 5.715z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.259 5.632zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5 text-[#E8651A]">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5 text-[#E8651A]">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5 text-[#E8651A]">
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75v5.25l3 2.25" />
    </svg>
  );
}


function BrandWordmark() {
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wordmarkRef, { amount: 0.18 });

  return (
    <div
      ref={wordmarkRef}
      className="relative isolate w-full overflow-hidden pt-10 sm:pt-14 md:pt-16"
      style={{ height: "clamp(100px, 24vw, 300px)" }}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />

      <motion.div
        aria-hidden
        className="absolute left-1/2 -translate-x-1/2 top-8 h-40 w-40 rounded-full bg-[#E8651A]/20 blur-3xl sm:h-56 sm:w-56"
        animate={
          inView
            ? {
                x: [-18, 18, -6, 0],
                opacity: [0.6, 0.45, 0.5, 0.6],
                transition: { duration: 6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" },
              }
            : { x: -18, opacity: 0.45 }
        }
      />

      <motion.div
        className="absolute inset-x-0 bottom-[-0.08em] select-none pointer-events-none"
        animate={
          inView
            ? { y: -12, scale: 1.02, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } }
            : { y: 36, scale: 0.96, opacity: 0.55 }
        }
      >
        <div className="relative mx-auto w-full max-w-400 px-4 sm:px-8 lg:px-18">
          <div
            className="font-black leading-[0.82] text-transparent bg-clip-text"
            style={{
              fontSize: "clamp(75px, 21vw, 320px)",
              background:
                "linear-gradient(90deg, #5b0f0f 0%, #9c1d12 18%, #d62b0a 40%, #f05a12 58%, #e89a2e 78%, #9d7642 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "0 0 1px rgba(255,255,255,0.03)",
            }}
          >
            Roofline
          </div>

          <div
            className="absolute text-[#ff8a2a] font-bold tracking-tight"
            style={{
              right: "clamp(10px, 5vw, 62px)",
              top: "clamp(0px, 2vw, 28px)",
              fontSize: "clamp(12px, 1.6vw, 22px)",
              textShadow: "0 0 18px rgba(232,101,26,0.35)",
            }}
          >
            TM
          </div>
        </div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-black via-black/75 to-transparent" />
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-black rounded-t-lg text-white overflow-hidden ">
      {/* Main footer content */}
      <div className="max-w-350 mx-auto px-6 py-8 lg:px-12 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">

          {/* Col 1 — Office location */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.04 }}
            className="flex flex-col gap-6"
          >
            <h3 className="text-white text-base font-semibold tracking-wide">Office location</h3>
            <address className="not-italic text-[#999] text-sm leading-relaxed">
              123 Roofing Avenue, Suite 04<br />
              City, State 12345
            </address>
            {/* Socials */}
            <div className="flex items-center gap-4 mt-2">
              {[
                { Icon: DribbbleIcon, href: "#" },
                { Icon: InstagramIcon, href: "#" },
                { Icon: XIcon, href: "#" },
                { Icon: FacebookIcon, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="text-white/70 hover:text-white transition-colors duration-200"
                  aria-label={`Social link ${i + 1}`}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Col 2 — Pages links (2 sub-columns) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 }}
            className="sm:col-span-2 flex flex-col gap-6"
          >
            <h3 className="text-white text-base font-semibold tracking-wide">Pages links</h3>
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              <div className="flex flex-col gap-3">
                {pagesCol1.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`text-sm transition-colors duration-200 ${
                      link.active
                        ? "text-[#E8651A] hover:text-[#ff7a30]"
                        : "text-[#999] hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                {pagesCol2.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-sm text-[#999] hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Col 3 — Contact */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.12 }}
            className="flex flex-col gap-6"
          >
            <h3 className="text-white text-base font-semibold tracking-wide">Contact</h3>
            <div className="flex flex-col gap-4">
              <a
                href="#"
                className="flex items-center gap-3 text-sm text-[#ccc] hover:text-white transition-colors duration-200 group"
              >
                <span className="shrink-0"><PhoneIcon /></span>
                <span>+1 (555) 247-8901</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-3 text-sm text-[#ccc] hover:text-white transition-colors duration-200 group"
              >
                <span className="shrink-0"><MailIcon /></span>
                <span>info@example.com</span>
              </a>
              <div className="flex items-center gap-3 text-sm text-[#ccc]">
                <span className="shrink-0"><ClockIcon /></span>
                <span>Mon–Sat, 9am–6pm</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-350 mx-auto px-6 lg:px-12">
        <div className="border-t border-white/10" />
      </div>

      {/* Bottom bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-350 mx-auto px-6 lg:px-12 py-5"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-[#666]">
          <span>© 2026 Roofline. All rights reserved.</span>
        </div>
      </motion.div>

      {/* Giant brand wordmark */}
      <BrandWordmark />
    </footer>
  );
}
