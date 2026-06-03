"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// Brand ikonok egyedi SVG-ként (lucide v1.x nem tartalmaz márka ikonokat)
function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

// Méhsejt logó ikon (azonos a Navigation-nel)
function HoneycombIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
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

const footerLinks = {
  Termékek: [
    { label: "Akác méz", href: "#termekek" },
    { label: "Hárs méz", href: "#termekek" },
    { label: "Gesztenye méz", href: "#termekek" },
    { label: "Propolisz tinktúra", href: "#termekek" },
    { label: "Méhviasz gyertya", href: "#termekek" },
  ],
  Méhészetünk: [
    { label: "Rólunk", href: "#rolunk" },
    { label: "Szezonális naptár", href: "#nap" },
    { label: "Kovács Bence", href: "#rolunk" },
    { label: "1962 óta", href: "#rolunk" },
  ],
  Vásárlás: [
    { label: "Hol találsz minket", href: "#helyek" },
    { label: "Szállítás", href: "#helyek" },
    { label: "Kapcsolat", href: "#kapcsolat" },
    { label: "Hírlevél", href: "#hirlevel" },
  ],
};

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-brown-dark text-cream/80">

      {/* Fő footer tartalom */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Logó + pozícionálás */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-2.5 mb-4">
              <HoneycombIcon size={28} />
              <span className="font-serif text-xl font-semibold text-cream">
                Aranykaptár
              </span>
            </div>
            <p className="font-sans text-sm text-cream/60 leading-relaxed mb-6">
              Három generáció kézműves méhészete a Bakony virágairól.
              Vegyszermentes, lassan érlelt, hidegen pergetett méz 1962 óta.
            </p>

            {/* Közösségi média ikonok */}
            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-xl bg-cream/10 flex items-center justify-center hover:bg-honey/30 hover:text-honey transition-all"
              >
                <FacebookIcon />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-xl bg-cream/10 flex items-center justify-center hover:bg-honey/30 hover:text-honey transition-all"
              >
                <InstagramIcon />
              </a>
            </div>
          </motion.div>

          {/* Navigációs link oszlopok */}
          {Object.entries(footerLinks).map(([category, links], colIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (colIdx + 1) * 0.08 }}
            >
              <h3 className="font-sans text-xs font-semibold text-honey uppercase tracking-[0.15em] mb-5">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => scrollTo(link.href)}
                      className="font-sans text-sm text-cream/60 hover:text-honey transition-colors text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Copyright sáv */}
      <div className="border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-xs text-cream/40">
            © 2026 Aranykaptár Méhészet. Minden jog fenntartva.
          </p>
          <div className="flex items-center gap-4">
            <span className="font-sans text-xs text-cream/30 flex items-center gap-1.5">
              Demo oldal — fiktív méhészet
              <ArrowUpRight size={11} />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
