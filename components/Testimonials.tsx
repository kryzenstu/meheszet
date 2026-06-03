"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    text: "Soha nem ettem még ilyen tiszta akácmézet. A nagymamám konyhájára emlékeztet — pont olyan illatos, pont olyan aranyos. Évek óta minden héten rendelek.",
    author: "Tóthné Erzsébet",
    location: "Budapest",
    stars: 5,
  },
  {
    id: 2,
    text: "Karácsonyra az egész családnak Aranykaptár csomagokat rendeltünk. Mindenki rajongott érte — a gyerekek, a nagyszülők, mindenki. Idén is ez lesz az ajándék.",
    author: "Nagy Péter",
    location: "Veszprém",
    stars: 5,
  },
  {
    id: 3,
    text: "A propolisz tinktúra a téli arzenálom nélkülözhetetlen alapeleme lett. Orvosként nem könnyen mondok ilyet, de a hatását magamon is tapasztalom. Komolyan ajánlom.",
    author: "Dr. Szabó Andrea",
    location: "Pápa",
    stars: 5,
  },
];

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="text-honey-light fill-honey-light" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="velemenyek" className="py-24 lg:py-32 bg-gradient-to-b from-cream to-amber-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Fejléc */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="text-center mb-14"
        >
          <p className="font-sans text-xs font-semibold text-honey-light uppercase tracking-[0.2em] mb-4">
            Vásárlóink mondják
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-brown-dark leading-tight">
            Igazi ízek,{" "}
            <span className="text-honey italic">igazi visszajelzések</span>
          </h2>
        </motion.div>

        {/* Vélemény kártyák */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="bg-white/70 rounded-2xl p-7 shadow-sm border border-honey/10 flex flex-col gap-5 hover:shadow-md transition-shadow duration-300"
            >
              {/* Idézet ikon + csillagok */}
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-xl bg-honey/10 flex items-center justify-center">
                  <Quote size={18} className="text-honey" />
                </div>
                <StarRow count={item.stars} />
              </div>

              {/* Vélemény szöveg */}
              <p className="font-serif text-lg text-brown-dark leading-relaxed italic flex-1">
                „{item.text}"
              </p>

              {/* Szerző */}
              <div className="flex items-center gap-3 pt-3 border-t border-honey/10">
                {/* Monogram avatar */}
                <div className="w-9 h-9 rounded-full bg-honey/15 flex items-center justify-center flex-shrink-0">
                  <span className="font-serif text-sm font-semibold text-honey">
                    {item.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-sans text-sm font-medium text-brown-dark">{item.author}</p>
                  <p className="font-sans text-xs text-brown-mid">{item.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Összesített értékelés */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12 p-6 bg-honey/5 rounded-2xl border border-honey/15"
        >
          <div className="text-center sm:text-left">
            <p className="font-serif text-5xl font-semibold text-honey">5.0</p>
            <StarRow count={5} />
          </div>
          <div className="w-px h-10 bg-honey/20 hidden sm:block" />
          <p className="font-sans text-sm text-brown-mid text-center sm:text-left max-w-xs">
            Átlagos értékelésünk 200+ visszajelzés alapján. Büszkék vagyunk minden egyes vásárlói bizalomra.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
