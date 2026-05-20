"use client";
import { motion } from "framer-motion";

const CTAButton = ({ label, className }: { label: string; className?: string }) => {
  return (
    <motion.button
      initial="rest"
      whileHover="hover"
      animate="rest"
      className={`relative overflow-hidden bg-black text-white hover:text-black hover:delay-200 px-6 py-2.5 rounded-sm text-sm font-bold ${className || ""}`}
    >
      {/* ellipse bg */}
      <motion.span
        variants={{
          rest: {
            y: "100%",
            scale: 1.2,
          },
          hover: {
            y: "0%",
            scale: 2.5,
          },
        }}
        transition={{
          duration: 1.5,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute left-1/2 top-full h-40 w-40 -translate-x-1/2 rounded-full bg-orange-500"
      />

      {/* content */}
      <span className="relative z-10 flex items-center gap-2 ">
        {label}

        
      </span>
    </motion.button>
  );
};

export default CTAButton;
