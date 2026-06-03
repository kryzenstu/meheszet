"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Package, Truck, Store } from "lucide-react";

const markets = [
  {
    name: "Veszprémi Termelői Piac",
    schedule: "Minden szombat",
    hours: "7:00 – 12:00",
    location: "Veszprém, Piac tér",
    note: "Rendszeres jelenlét",
  },
  {
    name: "Bakony Manufaktúra Vásár",
    schedule: "Havonta egyszer",
    hours: "Változó",
    location: "Zirc, Apátság előtere",
    note: "Előzetesen érdeklődjön",
  },
  {
    name: "Budapesti Fény utcai Piac",
    schedule: "Kéthetente szombaton",
    hours: "8:00 – 13:00",
    location: "Budapest, II. ker.",
    note: "Páros hétvégéken",
  },
];

const stores = [
  "Bakony Bio Bolt — Veszprém, Házgyári út 5.",
  "Zöld Kosár Manufaktúra — Pápa, Fő u. 22.",
  "Erdei Ajándék — Zirc, Rákóczi tér 3.",
];

const shipping = [
  {
    icon: Package,
    method: "Foxpost csomagpont",
    time: "1–2 munkanap",
    price: "1 290 Ft",
    note: "Elérhető csomagpontnál átvétel",
  },
  {
    icon: Truck,
    method: "MPL Házhoz szállítás",
    time: "2–3 munkanap",
    price: "1 590 Ft",
    note: "Kényelmesen az ajtódig",
  },
  {
    icon: MapPin,
    method: "Személyes átvétel",
    time: "Előzetes egyeztetéssel",
    price: "Ingyenes",
    note: "Bakonyszentlászló, Erdő utca 12.",
  },
];

export default function Locations() {
  return (
    <section id="helyek" className="py-24 lg:py-32 bg-gradient-to-b from-amber-50/30 to-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Fejléc */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-16"
        >
          <p className="font-sans text-xs font-semibold text-honey-light uppercase tracking-[0.2em] mb-4">
            Vásárlási helyek
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-brown-dark leading-tight">
            Találkozzunk
            <span className="text-honey italic"> személyesen</span>
          </h2>
        </motion.div>

        <div className="space-y-12">

          {/* ── A) Vásárok / Piacok ── */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-xl bg-honey/15 flex items-center justify-center">
                <Store size={16} className="text-honey" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-brown-dark">Vásárok és piacok</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {markets.map((market, i) => (
                <motion.div
                  key={market.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-white/70 rounded-2xl p-5 border border-honey/10 shadow-sm hover:shadow-md hover:border-honey/25 transition-all duration-300"
                >
                  <h4 className="font-serif text-lg font-semibold text-brown-dark mb-3">
                    {market.name}
                  </h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Clock size={13} className="text-honey flex-shrink-0" />
                      <span className="font-sans text-sm text-brown-mid">
                        {market.schedule} · {market.hours}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={13} className="text-honey flex-shrink-0" />
                      <span className="font-sans text-sm text-brown-mid">{market.location}</span>
                    </div>
                  </div>
                  <span className="inline-block font-sans text-xs text-honey bg-honey/10 px-3 py-1 rounded-full mt-3">
                    {market.note}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── B) Üzletek ── */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-forest/5 rounded-2xl p-6 md:p-8 border border-forest/10"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-xl bg-forest/10 flex items-center justify-center">
                <Store size={16} className="text-forest" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-brown-dark">
                Bio boltok, ahol megtalálsz minket
              </h3>
            </div>
            <p className="font-sans text-sm text-brown-mid mb-5">
              3 helyi bio-boltban is kapható a mézünk Veszprém megyében:
            </p>
            <ul className="space-y-3">
              {stores.map((store) => (
                <li key={store} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-honey mt-2 flex-shrink-0" />
                  <span className="font-sans text-base text-brown-dark">{store}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ── C) Szállítás ── */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-xl bg-honey/15 flex items-center justify-center">
                <Truck size={16} className="text-honey" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-brown-dark">Házhozszállítás</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {shipping.map((option, i) => {
                const Icon = option.icon;
                return (
                  <motion.div
                    key={option.method}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="bg-white/70 rounded-2xl p-5 border border-honey/10 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col gap-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-honey/10 flex items-center justify-center">
                      <Icon size={18} className="text-honey" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-semibold text-brown-dark">
                        {option.method}
                      </h4>
                      <p className="font-sans text-xs text-brown-mid mt-1">{option.note}</p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-honey/10">
                      <span className="font-sans text-sm text-brown-mid">{option.time}</span>
                      <span className="font-serif text-lg font-semibold text-honey">
                        {option.price}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
