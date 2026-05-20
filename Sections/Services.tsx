"use client";

import Image from "next/image";
import {
  Wrench,
  RefreshCcw,
  ShieldAlert,
  Building2,
  Siren,
  Cog,
} from "lucide-react";
import { InvertedCurve } from "@/Components/InvertatedCurve";
import CTAButton from "@/Components/CTAButton";
import { motion } from "framer-motion";

const services = [
  {
    title: "Roof installation",
    desc: "New roofs installed with durable materials and proven methods.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
    icon: Cog,
  },
  {
    title: "Roof repair",
    desc: "Fast repairs to address leaks, damage, and wear.",
    image:
      "https://images.unsplash.com/photo-1635424709961-f3a150459ad4?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    icon: Wrench,
  },
  {
    title: "Roof replacement",
    desc: "Complete replacements focused on long-term protection.",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop",
    icon: RefreshCcw,
  },
  {
    title: "Storm damage",
    desc: "Restoration after wind, hail, or severe weather.",
    image:
      "https://images.unsplash.com/photo-1599707254554-027aeb4deacd?q=80&w=1200&auto=format&fit=crop",
    icon: ShieldAlert,
  },
  {
    title: "Commercial roofing",
    desc: "Roofing solutions for offices and commercial buildings.",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
    icon: Building2,
  },
  {
    title: "Emergency service",
    desc: "Rapid response for urgent roofing issues and temporary protection.",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1200&auto=format&fit=crop",
    icon: Siren,
  },
];

const RoofingServices = () => {
  return (
    <section className="bg-black py-10 md:py-28 rounded-2xl w-full">
      <div className="mx-auto max-w-6xl px-2">
        {/* heading */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-8 sm:mb-14 text-center"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[-0.04em] text-white">
            Expert roofing services
          </h2>
        </motion.div>

        {/* cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 justify-content">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={index}
                className="group overflow-hidden p-2 rounded-[26px] border border-white/10 bg-[#f3f3f3] transition-all duration-300 hover:-translate-y-1 w-full"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.06 }}
              >
                {/* image */}
                <div className="relative h-[350px] overflow-hidden rounded-lg">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    unoptimized
                  />

                  {/* floating icon */}
                  <div className="absolute bottom-0 left-1/2 flex h-[58px] w-[88px] -translate-x-1/2 items-center justify-center rounded-t-[22px] bg-[#f3f3f3]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-orange-500 shadow-sm">
                      <Icon size={18} />
                    </div>
                  </div>
                  <InvertedCurve className="absolute bottom-0 left-[117px] rotate-90" fill="#f3f3f3" />
                  <InvertedCurve className="absolute bottom-0 right-[115px] rotate-180" fill="#f3f3f3" />

                </div>

                {/* content */}
                <div className="px-7 pb-8 pt-6 text-center">
                  <h3 className="text-[24px] font-bold tracking-[-0.03em] text-black">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[16px] leading-[1.45] text-neutral-600">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mt-10 sm:mt-14 flex justify-center"
        >
          <div className="flex w-full max-w-[520px] flex-col items-center justify-between gap-2 rounded-2xl border border-neutral-400/40 bg-linear-to-r from-[#1a0000] via-[#ff1d1d] to-[#ff9b42] sm:flex-row p-4">
            <div className="flex items-center gap-3 text-white">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/20">
                <Siren size={18} />
              </div>

              <p className="text-base sm:text-lg font-semibold">
                24/7 Roofing available
              </p>
            </div>

            <CTAButton label="View all services" className="px-8 py-4" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RoofingServices;