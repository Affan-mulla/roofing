"use client";

import Image from "next/image";
import { ShieldCheck, BadgeCheck, Shield } from "lucide-react";
import CTAButton from "@/Components/CTAButton";
import { motion } from "framer-motion";

const features = [
  {
    icon: BadgeCheck,
    text: "Quality-focused installations",
  },
  {
    icon: ShieldCheck,
    text: "Reliable service standards",
  },
  {
    icon: Shield,
    text: "Long-term protection",
  },
];


const AboutSection = () => {
  return (
    <section className=" py-14 md:py-24 w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-14">
          {/* LEFT IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[28px]">
              <Image
                src="/rw.webp"
                alt="worker"
                width={700}
                height={800}
                className="h-full w-full object-cover"
              />

              {/* Floating Card */}
              <div className="absolute bottom-4 left-4 right-4 rounded-[26px] bg-[#A9794D]/40 p-4 sm:p-6 text-white shadow-xl backdrop-blur-md md:bottom-6 md:left-6 md:right-auto w-full max-w-65 sm:max-w-[320px]">
                <div className="flex items-start justify-between">
                  {/* avatars */}
                  <div className="flex -space-x-3">
                    <Image
                      src="https://cdn.prod.website-files.com/697c617ea13e67752def5e1c/697db691d8811265091f8918_01.jpg"
                      alt=""
                      width={50}
                      height={50}
                      className="h-12 w-12 rounded-full border border-white object-cover"
                    />

                    <Image
                      src="https://cdn.prod.website-files.com/697c617ea13e67752def5e1c/697db6912d138f5d95187716_02.jpg"
                      alt=""
                      width={50}
                      height={50}
                      className="h-12 w-12 rounded-full border border-white object-cover"
                    />

                    <Image
                      src="https://cdn.prod.website-files.com/697c617ea13e67752def5e1c/697db69106043374a265307c_03.jpg"
                      alt=""
                      width={50}
                      height={50}
                      className="h-12 w-12 rounded-full border border-white object-cover"
                    />

                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-black text-sm font-semibold">
                      25+
                    </div>
                  </div>

                  {/* icon */}
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black">
                    <BadgeCheck size={18} />
                  </div>
                </div>

                <p className="mt-6 max-w-55 text-lg font-semibold leading-tight sm:text-[28px]">
                  Experienced Certified team
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="w-full md:max-w-155 mx-auto"
          >
            <p className="mb-5 text-[12px] font-semibold uppercase tracking-[0.2em] text-neutral-700">
              ⌘ About Our Company
            </p>

            <h2 className="max-w-135 text-[44px] font-bold leading-[0.95] tracking-[-0.03em] text-black sm:text-[58px] md:text-[74px]">
              Built on experience
            </h2>

            <p className="mt-6 max-w-140 text-md leading-normal text-neutral-600 sm:text-[21px]">
              Professional roofing services delivered with care, precision,
              and proven standards.
            </p>

            {/* features */}
            <div className="mt-10 border-t border-neutral-300">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={index}
                    className="flex items-center gap-4 border-b border-neutral-300 py-5"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.06 }}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300">
                      <Icon size={18} strokeWidth={1.8} />
                    </div>

                    <p className="text-md font-medium text-neutral-800 sm:text-[22px]">
                      {feature.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* button */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
            >
              <CTAButton label="Learn more about our team" className="mt-10" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;