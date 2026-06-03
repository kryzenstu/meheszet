"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Rólunk", href: "#rolunk" },
  { label: "Mézeink", href: "#termekek" },
  { label: "Hol találsz minket", href: "#helyek" },
  { label: "Vásárlás", href: "#termekek" },
  { label: "Kapcsolat", href: "#kapcsolat" },
];

// Méhsejt logó ikon — egyszerű hexagon SVG
function HoneycombIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M14 2L25 8.5V21.5L14 28L3 21.5V8.5L14 2Z"
        stroke="#C9821C"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M14 7L21 11.25V19.75L14 24L7 19.75V11.25L14 7Z"
        fill="#C9821C"
        opacity="0.25"
      />
    </svg>
  );
}

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mobilon megnyitáskor görgés letiltása
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileOpen]);

  const handleNavClick = (href: string) => {
    setIsMobileOpen(false);
    // Kis delay hogy az animáció lefusson
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-cream/95 backdrop-blur-md shadow-sm border-b border-honey/10"
            : "bg-transparent"
        )}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logó */}
            <a
              href="#"
              className="flex items-center gap-2.5 group"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <HoneycombIcon />
              <span className="font-serif text-xl font-semibold text-brown-dark tracking-wide group-hover:text-honey transition-colors">
                Aranykaptár
              </span>
            </a>

            {/* Desktop navigáció */}
            <ul className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="font-sans text-sm text-brown-mid hover:text-honey transition-colors tracking-wide"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* CTA gomb — méz-arany háttér */}
            <div className="hidden lg:block">
              <button
                onClick={() => handleNavClick("#termekek")}
                className="bg-honey text-cream font-sans text-sm font-medium px-5 py-2.5 rounded-2xl hover:bg-honey-light transition-colors tracking-wide shadow-sm"
              >
                Rendelés
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2 text-brown-dark hover:text-honey transition-colors"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label={isMobileOpen ? "Menü bezárása" : "Menü megnyitása"}
            >
              {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menü — slide-in overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Háttér dimmer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-brown-dark/20 backdrop-blur-sm"
              onClick={() => setIsMobileOpen(false)}
            />

            {/* Menü panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-cream shadow-lg flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-honey/10">
                <div className="flex items-center gap-2">
                  <HoneycombIcon />
                  <span className="font-serif text-lg font-semibold text-brown-dark">
                    Aranykaptár
                  </span>
                </div>
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="p-1 text-brown-mid hover:text-honey"
                >
                  <X size={22} />
                </button>
              </div>

              <nav className="flex-1 px-6 py-8">
                <ul className="space-y-6">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <button
                        onClick={() => handleNavClick(link.href)}
                        className="font-sans text-base text-brown-dark hover:text-honey transition-colors w-full text-left"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="p-6 border-t border-honey/10">
                <button
                  onClick={() => handleNavClick("#termekek")}
                  className="w-full bg-honey text-cream font-sans text-sm font-medium py-3 rounded-2xl hover:bg-honey-light transition-colors"
                >
                  Rendelés
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
