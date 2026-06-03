"use client";

import { motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="fooldal"
      className="relative min-h-screen flex items-center pt-16 lg:pt-20 overflow-hidden"
    >
      {/* Finom háttér gradiens — meleg krém → enyhén mézes */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-cream to-amber-50/60 pointer-events-none" />

      {/* Dekoratív kör a jobb felső sarokban */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-honey/5 pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-forest/5 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ── BAL OLDAL — Szöveg ── */}
          <div className="order-2 lg:order-1">
            {/* Eyebrow szöveg — mustársárga, kiskapitális */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-sans text-xs font-semibold text-honey-light uppercase tracking-[0.2em] mb-6"
            >
              1962 óta — Bakony, Veszprém megye
            </motion.p>

            {/* Főcím — Cormorant Garamond, prémium serif */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.1] text-brown-dark mb-6"
            >
              A méz, ahogy
              <br />
              <span className="text-honey italic">a nagyapám</span>
              <br />
              csinálta.
            </motion.h1>

            {/* Alcím */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="font-sans text-base lg:text-lg text-brown-mid leading-relaxed mb-10 max-w-md"
            >
              Három generáció kézműves méhészete a Bakony virágairól.
              Vegyszermentes, lassan érlelt, hidegen pergetett.
            </motion.p>

            {/* Gombok */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              {/* Primary gomb — méz-arany */}
              <button
                onClick={() => scrollToSection("#termekek")}
                className="inline-flex items-center justify-center gap-2 bg-honey text-cream font-sans text-sm font-medium px-7 py-3.5 rounded-2xl hover:bg-honey-light transition-colors shadow-sm group"
              >
                Mézeink megtekintése
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </button>

              {/* Secondary gomb — outline */}
              <button
                onClick={() => scrollToSection("#kapcsolat")}
                className="inline-flex items-center justify-center gap-2 border border-brown-dark/20 text-brown-dark font-sans text-sm font-medium px-7 py-3.5 rounded-2xl hover:border-honey hover:text-honey transition-colors"
              >
                Kapcsolatfelvétel
              </button>
            </motion.div>

            {/* Kisebb hitelesítő adatok */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center gap-6 mt-12 pt-8 border-t border-honey/15"
            >
              {[
                { value: "60+", label: "év tapasztalat" },
                { value: "180", label: "kaptár" },
                { value: "100%", label: "vegyszermentes" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-serif text-2xl font-semibold text-honey">{stat.value}</p>
                  <p className="font-sans text-xs text-brown-mid mt-0.5">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── JOBB OLDAL — Kép ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="order-1 lg:order-2"
          >
            <div className="relative">
              {/* Fő képkeret */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-md">
                {/* PLACEHOLDER IMAGE: prémium méz üveg fakanállal, természetes fény */}
                <Image
                  src="/images/hero.jpg"
                  alt="Prémium kézműves méz üveg fakanállal, természetes fényen"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Finom gradiens átmenet alul */}
                <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/20 via-transparent to-transparent" />
              </div>

              {/* Lebegő badge — mobilon belül, desktopon kilóg balra */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="absolute bottom-3 left-3 sm:-bottom-4 sm:-left-4 bg-cream rounded-2xl shadow-md p-3 sm:p-4 flex items-center gap-3 border border-honey/15"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-honey/10 flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                    <path d="M10 1.5L18 6.25V13.75L10 18.5L2 13.75V6.25L10 1.5Z" stroke="#C9821C" strokeWidth="1.5" fill="#C9821C" fillOpacity="0.15"/>
                  </svg>
                </div>
                <div>
                  <p className="font-serif text-sm font-semibold text-brown-dark">100% Természetes</p>
                  <p className="font-sans text-xs text-brown-mid">Vegyszermentes méhészet</p>
                </div>
              </motion.div>

              {/* Kis kép a jobb felső saroknál — mobilon rejtve, tableten+ látható */}
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="hidden sm:block absolute -top-4 -right-4 w-28 h-28 rounded-2xl overflow-hidden shadow-md border-2 border-cream"
              >
                {/* Méhsejt / lép közeli felvétel — picsum garantált placeholder */}
                <Image
                  src="/images/kiskep.jpg"
                  alt="Méhsejt közeli felvétel"
                  fill
                  className="object-cover"
                  sizes="112px"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indikátor — animált lefelé nyíl */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        onClick={() => scrollToSection("#rolunk")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-brown-mid/60 hover:text-honey transition-colors group"
        aria-label="Görgess le"
      >
        <span className="font-sans text-xs uppercase tracking-widest">Felfedezés</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.button>
    </section>
  );
}
