"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Akác méz",
    weight: "500 g",
    price: "4 800 Ft",
    description: "Lágy, virágos, klasszikus. A Bakony akácosaiból pergetett, kristálytiszta aranyszínű méz.",
    image: "/images/akac.jpg",
    tag: "Legnépszerűbb",
    tagColor: "bg-honey text-cream",
  },
  {
    id: 2,
    name: "Hárs méz",
    weight: "500 g",
    price: "5 400 Ft",
    description: "Mentolos lehelet, gyógyhatású. A nyári hársfavirágzás különleges kincse.",
    image: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=500&q=80",
    tag: null,
    tagColor: "",
  },
  {
    id: 3,
    name: "Vegyes virágméz",
    weight: "500 g",
    price: "4 200 Ft",
    description: "Az évszak ízeinek tükre. Minden köteg egyedi — a méhek szabad röptének eredménye.",
    image: "/images/vegyes%20vir%C3%A1g.jpg",
    tag: "Szezonális",
    tagColor: "bg-forest/90 text-cream",
  },
  {
    id: 4,
    name: "Gesztenye méz",
    weight: "500 g",
    price: "6 200 Ft",
    description: "Karakteres, kissé kesernyés. Erős ízvilág, amely meghódítja az igazi ínyenceket.",
    image: "/images/gesztenye.jpg",
    tag: "Prémium",
    tagColor: "bg-amber-800/90 text-cream",
  },
  {
    id: 5,
    name: "Propolisz tinktúra",
    weight: "30 ml",
    price: "4 500 Ft",
    description: "Természetes immunerősítő. Kézzel gyűjtött propoliszból, alkoholos kivonatolással.",
    image: "/images/propolisz.jpg",
    tag: "Egészség",
    tagColor: "bg-forest/90 text-cream",
  },
  {
    id: 6,
    name: "Méhviasz gyertyacsomag",
    weight: "3 db",
    price: "5 800 Ft",
    description: "Tiszta, illatos, kézzel öntött. Természetes méhviaszból készült, vegyszermentes gyertyák.",
    image: "/images/gyertya.jpg",
    tag: "Ajándék",
    tagColor: "bg-honey-light/90 text-brown-dark",
  },
];

export default function Products() {
  return (
    <section id="termekek" className="py-24 lg:py-32 bg-gradient-to-b from-amber-50/40 to-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Fejléc */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-14"
        >
          <p className="font-sans text-xs font-semibold text-honey-light uppercase tracking-[0.2em] mb-4">
            Termékeink
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-brown-dark leading-tight">
              A Bakony
              <span className="text-honey italic"> virágaiból</span>
            </h2>
            <p className="font-sans text-sm text-brown-mid max-w-xs sm:text-right">
              Minden termékünket kézzel dolgozzuk fel,
              a hagyományos méhészeti módszerekkel.
            </p>
          </div>
        </motion.div>

        {/* Termék grid — 3 oszlop desktop, 2 tablet, 1 mobil */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group bg-white/70 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-honey/8 flex flex-col"
            >
              {/* Termékfotó */}
              <div className="relative aspect-[4/3] overflow-hidden bg-amber-50/50">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Finom overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/10 via-transparent to-transparent" />

                {/* Badge tag */}
                {product.tag && (
                  <span className={`absolute top-3 left-3 font-sans text-xs font-semibold px-3 py-1 rounded-full ${product.tagColor}`}>
                    {product.tag}
                  </span>
                )}
              </div>

              {/* Tartalom */}
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-brown-dark">
                      {product.name}
                    </h3>
                    <span className="font-sans text-xs text-brown-mid">{product.weight}</span>
                  </div>
                  {/* Ár — méz-arany, hangsúlyos */}
                  <span className="font-serif text-xl font-semibold text-honey flex-shrink-0">
                    {product.price}
                  </span>
                </div>

                <p className="font-sans text-sm text-brown-mid leading-relaxed flex-1 mb-5">
                  {product.description}
                </p>

                {/* Kosárba gomb — subtle outline */}
                <button className="w-full flex items-center justify-center gap-2 border border-honey/30 text-honey font-sans text-sm font-medium py-2.5 rounded-xl hover:bg-honey hover:text-cream hover:border-honey transition-all duration-200 group/btn">
                  <ShoppingBag size={15} className="group-hover/btn:scale-110 transition-transform" />
                  Kosárba
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer — fiktív demo jelzés */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="font-sans text-xs text-brown-mid/50 text-center mt-10"
        >
          *Demo oldal, fiktív méhészet. Az árak és termékek illusztrációs célúak.
        </motion.p>
      </div>
    </section>
  );
}
