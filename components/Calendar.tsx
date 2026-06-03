"use client";

import { motion } from "framer-motion";
import { Flower2, Sun, Leaf, Snowflake } from "lucide-react";

const seasons = [
  {
    icon: Flower2,
    season: "Tavasz",
    months: "március – május",
    title: "Akác virágzás",
    description: "A méhészet legizgalmasabb időszaka. A repce és az akác egymás után nyílik, a méhek szüntelenül dolgoznak.",
    products: ["Repceméz", "Akácméz"],
    color: "bg-pink-50/80",
    borderColor: "border-pink-200/50",
    iconColor: "text-pink-400",
    dotColor: "bg-pink-300",
    labelColor: "text-pink-600",
  },
  {
    icon: Sun,
    season: "Nyár",
    months: "június – augusztus",
    title: "Hárs és vegyes virág",
    description: "A Bakony nyarán a hárs illata tölti meg a levegőt. Gazdag, mézes nyarak, ahol minden kaptár tele van elevenséggel.",
    products: ["Hársméz", "Vegyes virágméz"],
    color: "bg-amber-50/80",
    borderColor: "border-amber-200/50",
    iconColor: "text-honey",
    dotColor: "bg-honey",
    labelColor: "text-honey",
  },
  {
    icon: Leaf,
    season: "Ősz",
    months: "szeptember – október",
    title: "Gesztenye és aranyvessző",
    description: "Az őszi méhészet kincse a gesztenye jellegzetes, karakteres mézével. A méhcsaládok felkészülnek a télre.",
    products: ["Gesztenyeméz", "Késői vegyes"],
    color: "bg-orange-50/80",
    borderColor: "border-orange-200/50",
    iconColor: "text-orange-500",
    dotColor: "bg-orange-400",
    labelColor: "text-orange-600",
  },
  {
    icon: Snowflake,
    season: "Tél",
    months: "november – február",
    title: "Pihenés és gondoskodás",
    description: "A méhcsaládok téli álomba szenderülnek, a méhész gondoskodó munkája azonban nem áll meg: kaptárvizsgálatok, karbantartás.",
    products: ["Kaptárok gondozása", "Méhcsalád védelem"],
    color: "bg-blue-50/80",
    borderColor: "border-blue-200/50",
    iconColor: "text-blue-400",
    dotColor: "bg-blue-300",
    labelColor: "text-blue-500",
  },
];

export default function Calendar() {
  return (
    <section id="nap" className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Fejléc */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-xs font-semibold text-honey-light uppercase tracking-[0.2em] mb-4">
            A méh éve
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-brown-dark leading-tight">
            Mikor mit{" "}
            <span className="text-honey italic">szüretelünk?</span>
          </h2>
          <p className="font-sans text-base text-brown-mid mt-4 max-w-xl mx-auto leading-relaxed">
            A méhészeti év nem naptári év — a virágzás ritmusát követi.
            Minden évszak más kincset hoz a Bakony erdőiből.
          </p>
        </motion.div>

        {/* Szezonális kártyák — vízszintes desktop, függőleges mobil */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {seasons.map((season, i) => {
            const Icon = season.icon;
            return (
              <motion.div
                key={season.season}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className={`rounded-2xl border ${season.color} ${season.borderColor} p-6 flex flex-col gap-4 hover:shadow-md transition-shadow duration-300`}
              >
                {/* Szezon fejléc */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/80 flex items-center justify-center shadow-sm">
                    <Icon size={20} className={season.iconColor} />
                  </div>
                  <div>
                    <p className="font-serif text-lg font-semibold text-brown-dark">
                      {season.season}
                    </p>
                    <p className={`font-sans text-xs ${season.labelColor} font-medium`}>
                      {season.months}
                    </p>
                  </div>
                </div>

                {/* Szüretelés neve */}
                <h3 className="font-serif text-xl font-semibold text-brown-dark leading-snug">
                  {season.title}
                </h3>

                {/* Leírás */}
                <p className="font-sans text-sm text-brown-mid leading-relaxed flex-1">
                  {season.description}
                </p>

                {/* Termék tagek */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {season.products.map((product) => (
                    <span
                      key={product}
                      className="font-sans text-xs font-medium bg-white/70 text-brown-dark px-3 py-1 rounded-full border border-white/80"
                    >
                      {product}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Kapcsoló nyíl — évszak körök, desktop timeline hatás */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="hidden lg:flex items-center justify-center gap-0 mt-8"
        >
          {seasons.map((s, i) => (
            <div key={s.season} className="flex items-center">
              <div className={`w-3 h-3 rounded-full ${s.dotColor}`} />
              {i < seasons.length - 1 && (
                <div className="w-32 xl:w-40 h-px bg-gradient-to-r from-honey/30 to-honey/10" />
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
