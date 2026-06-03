"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// ease elhagyva a spread miatt: Framer Motion v12 strict Easing típus
const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.65 },
} as const;

// Generációs fotók adatai
const generations = [
  {
    src: "/images/tulaj%203.jpg",
    alt: "Kovács István nagyapa — méhészet alapítója, 1962",
    caption: "Kovács István — 1962",
    label: "Az alapító",
    style: "grayscale brightness-90",
  },
  {
    src: "/images/tulaj%202.jpg",
    alt: "Kovács Mihály édesapa — 1980-as évek",
    caption: "Kovács Mihály — 1989",
    label: "A folytatás",
    style: "sepia brightness-95",
  },
  {
    src: "/images/tulaj1.jpg",
    alt: "Kovács Bence — a harmadik generáció, mai méhész",
    caption: "Kovács Bence — 2018–",
    label: "Ma",
    style: "",
  },
];

const stats = [
  { value: "60+", label: "év tapasztalat" },
  { value: "180", label: "kaptár" },
  { value: "12", label: "méz fajta" },
  { value: "100%", label: "vegyszermentes" },
];

export default function Story() {
  return (
    <section id="rolunk" className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Fejléc */}
        <motion.div {...fadeUp} className="mb-16">
          <p className="font-sans text-xs font-semibold text-honey-light uppercase tracking-[0.2em] mb-4">
            A mi történetünk
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-brown-dark leading-tight">
            Három generáció.
            <br />
            <span className="text-honey italic">Egy szenvedély.</span>
          </h2>
        </motion.div>

        {/* Kétoszlopos tartalom */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* ── BAL OLDAL — Szöveg ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="space-y-6"
          >
            <p className="font-sans text-base lg:text-lg text-brown-mid leading-relaxed">
              1962-ben Kovács István nagyapám egy kis bakonyi parcelláján telepített
              le az első 12 kaptárt. Nem üzletnek szánta — a természettel való
              együttélés volt ez, ahogyan a Bakony mindig is kínálta a maga kincseit.
              Az akác és a hárs virágzásával megtelt a levegő, és a méhek
              dolgoztak, ahogyan mindig tesznek.
            </p>
            <p className="font-sans text-base lg:text-lg text-brown-mid leading-relaxed">
              1989-ben édesapám, Kovács Mihály vette át a kaptárokat — de nem
              csupán folytatta, fejlesztette is. Megőrizte a vegyszermentes
              hagyományt, és kiterjesztette a méhészetet 80 kaptárra. 2018-ban
              én, Kovács Bence kerültem a méhészet élére — agrármérnöki
              diplomával a zsebemben, de a szívemben a nagyapa titkával.
              Ma 180 kaptárral, 12 méz fajtával és ugyanolyan alázattal
              dolgozunk a természettel, mint hatvan éve.
            </p>

            {/* Idézet blokk */}
            <blockquote className="border-l-4 border-honey pl-6 py-1">
              <p className="font-serif text-xl lg:text-2xl italic text-brown-dark leading-snug">
                „A méhek nem tűrnek sietséget. Tőlük tanultam meg, hogy az
                igazi minőség nem gyártható — csak gondozható."
              </p>
              <footer className="font-sans text-sm text-brown-mid mt-3">
                — Kovács Bence, méhész
              </footer>
            </blockquote>
          </motion.div>

          {/* ── JOBB OLDAL — Generációs fotók ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.1 }}
            className="space-y-4"
          >
            {generations.map((gen, i) => (
              <motion.div
                key={gen.caption}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="flex items-center gap-4 bg-white/60 rounded-2xl p-3 shadow-sm border border-honey/10 hover:shadow-md transition-shadow"
              >
                {/* Portré kép */}
                <div className={`relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 ${gen.style}`}>
                  <Image
                    src={gen.src}
                    alt={gen.alt}
                    fill
                    className="object-cover object-top"
                    sizes="80px"
                  />
                </div>
                <div>
                  <span className="font-sans text-xs font-semibold text-honey uppercase tracking-wider block mb-1">
                    {gen.label}
                  </span>
                  <p className="font-serif text-lg font-semibold text-brown-dark">
                    {gen.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ── STATISZTIKÁK sáv ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-px bg-honey/15 rounded-2xl overflow-hidden shadow-sm"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-cream px-8 py-8 text-center group hover:bg-honey/5 transition-colors"
            >
              <p className="font-serif text-4xl lg:text-5xl font-semibold text-honey group-hover:scale-105 transition-transform inline-block">
                {stat.value}
              </p>
              <p className="font-sans text-sm text-brown-mid mt-2 uppercase tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
