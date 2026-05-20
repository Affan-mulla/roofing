"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";

const pages = [
  ["Projects", "Pricing", "Contact"],
];

const NavItem = ({
  label,
  active,
}: {
  label: string;
  active?: boolean;
}) => {
  return (
    <Link
      href="#"
      className={`relative px-5 py-2 rounded-lg transition-all duration-300 ${
        active
          ? "text-orange-500 bg-orange-100"
          : "text-black hover:bg-neutral-200"
      }`}
    >
      {label}
    </Link>
  );
};

const Navbar = () => {
  const [desktopOpen, setDesktopOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [mobilePages, setMobilePages] = useState(false);

  return (
    <>
      {/* DESKTOP */}
      <nav className="hidden md:flex items-center gap-2 text-[15px] font-medium relative">
        <NavItem label="Home" active />

        {/* Desktop Dropdown */}
        <div
          className="relative"
          onMouseEnter={() => setDesktopOpen(true)}
          onMouseLeave={() => setDesktopOpen(false)}
        >
          <button className="flex items-center gap-1 px-4 py-2 rounded-xl hover:bg-neutral-200 transition-all duration-300">
            <span>Pages</span>

            <motion.div animate={{ rotate: desktopOpen ? 180 : 0 }}>
              <ChevronDown size={16} />
            </motion.div>
          </button>

          <AnimatePresence>
            {desktopOpen && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.22 }}
                className="absolute left-1/2 top-[120%] z-50 w-[300px] -translate-x-1/2 rounded-2xl bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-neutral-100"
              >
                <div className="grid grid-cols-3 gap-10">
                  {pages.map((column, i) => (
                    <div key={i} className="flex flex-col gap-4">
                      {column.map((item, index) => (
                        <Link
                          key={item}
                          href="#"
                          className={`w-fit text-[17px] transition-all duration-200 hover:text-orange-500 ${
                            i === 0 && index === 0
                              ? "text-orange-500"
                              : "text-black"
                          }`}
                        >
                          {item}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <NavItem label="About" />
        <NavItem label="Services" />
      </nav>

      {/* MOBILE */}
      <div className="flex md:hidden items-center">
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="p-2"
        >
          {mobileMenu ? <X size={28} /> : <Menu size={28} />}
        </button>

        <AnimatePresence>
          {mobileMenu && (
            <>
              {/* overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileMenu(false)}
                className="fixed inset-0 bg-black/40 z-40"
              />

              {/* menu */}
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{
                  type: "spring",
                  damping: 25,
                  stiffness: 220,
                }}
                className="fixed top-0 right-0 h-screen w-[85%] max-w-[340px] bg-white z-50 p-6 overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-10">
                  <h2 className="text-xl font-semibold">Menu</h2>

                  <button onClick={() => setMobileMenu(false)}>
                    <X size={26} />
                  </button>
                </div>

                <div className="flex flex-col gap-2">
                  <Link
                    href="#"
                    className="text-orange-500 bg-orange-50 px-4 py-3 rounded-sm"
                  >
                    Home
                  </Link>

                  {/* Mobile dropdown */}
                  <div className="border-b border-neutral-200 pb-3">
                    <button
                      onClick={() => setMobilePages(!mobilePages)}
                      className="w-full flex items-center justify-between px-4 py-3 rounded-sm hover:bg-neutral-100"
                    >
                      <span>Pages</span>

                      <motion.div
                        animate={{ rotate: mobilePages ? 180 : 0 }}
                      >
                        <ChevronDown size={18} />
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {mobilePages && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-col gap-3 pt-4 pl-4">
                            {pages.flat().map((item) => (
                              <Link
                                key={item}
                                href="#"
                                className="text-[15px] text-neutral-700 hover:text-orange-500 transition-colors"
                              >
                                {item}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <Link
                    href="#"
                    className="px-4 py-3 rounded-sm hover:bg-neutral-100"
                  >
                    About
                  </Link>

                  <Link
                    href="#"
                    className="px-4 py-3 rounded-sm hover:bg-neutral-100"
                  >
                    Services
                  </Link>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Navbar;