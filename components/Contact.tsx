"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, Check } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Cím",
    value: "8425 Bakonyszentlászló, Erdő utca 12.",
  },
  {
    icon: Phone,
    label: "Telefon",
    value: "+36 30 123 4567",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "hello@aranykaptar.hu",
  },
  {
    icon: Clock,
    label: "Nyitvatartás (méhészetnél)",
    value: "Szombat 9:00 – 13:00\n(előzetes egyeztetéssel)",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setIsLoading(false);
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-white/80 border border-honey/15 rounded-xl px-4 py-3 font-sans text-sm text-brown-dark placeholder:text-brown-mid/50 focus:outline-none focus:border-honey focus:ring-2 focus:ring-honey/10 transition";

  return (
    <section id="kapcsolat" className="py-24 lg:py-32 bg-gradient-to-b from-amber-50/30 to-cream">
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
            Elérhetőség
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-brown-dark leading-tight">
            Írj nekünk
            <span className="text-honey italic"> bátran</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* ── BAL — Kapcsolati adatok ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="space-y-6"
          >
            <p className="font-sans text-base text-brown-mid leading-relaxed">
              Kérdésed van? Rendelést szeretnél leadni személyesen?
              Szívesen válaszolunk minden megkeresésre — általában
              1–2 munkanapon belül.
            </p>

            <div className="space-y-4">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-4 p-4 bg-white/60 rounded-2xl border border-honey/10 shadow-sm"
                  >
                    <div className="w-9 h-9 rounded-xl bg-honey/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon size={16} className="text-honey" />
                    </div>
                    <div>
                      <p className="font-sans text-xs font-semibold text-honey uppercase tracking-wider mb-0.5">
                        {item.label}
                      </p>
                      <p className="font-sans text-sm text-brown-dark whitespace-pre-line leading-relaxed">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Térkép placeholder */}
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-amber-50/60 border border-honey/15 shadow-sm flex items-center justify-center">
              <div className="text-center">
                <MapPin size={32} className="text-honey/40 mx-auto mb-2" />
                <p className="font-sans text-sm text-brown-mid/60">
                  Bakonyszentlászló, Veszprém megye
                </p>
                <p className="font-sans text-xs text-brown-mid/40 mt-1">
                  [Térkép integráció itt]
                </p>
              </div>
            </div>
          </motion.div>

          {/* ── JOBB — Kapcsolatfelvételi form ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center gap-5 p-10 bg-white/60 rounded-2xl border border-honey/10 shadow-sm text-center">
                <div className="w-16 h-16 rounded-full bg-forest/10 flex items-center justify-center">
                  <Check size={28} className="text-forest" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-brown-dark mb-2">
                    Köszönjük az üzenetet!
                  </h3>
                  <p className="font-sans text-sm text-brown-mid leading-relaxed">
                    1–2 munkanapon belül visszaírunk a megadott
                    e-mail-címre.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white/60 rounded-2xl border border-honey/10 shadow-sm p-7 space-y-5"
              >
                <div>
                  <label className="font-sans text-xs font-semibold text-honey uppercase tracking-wider block mb-2">
                    Név
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Kovács János"
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="font-sans text-xs font-semibold text-honey uppercase tracking-wider block mb-2">
                    E-mail
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="email@pelda.hu"
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="font-sans text-xs font-semibold text-honey uppercase tracking-wider block mb-2">
                    Üzenet
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Kérdeznék az akácmézről, lehetséges-e házhozszállítás..."
                    required
                    rows={5}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-2 bg-honey text-cream font-sans text-sm font-medium py-3.5 rounded-xl hover:bg-honey-light transition-colors shadow-sm disabled:opacity-70 group"
                >
                  {isLoading ? (
                    <span className="w-4 h-4 border-2 border-cream/40 border-t-cream rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={15} />
                      Üzenet küldése
                    </>
                  )}
                </button>

                <p className="font-sans text-xs text-brown-mid/50 text-center">
                  *Demo oldal, fiktív méhészet — az üzenet valójában nem kerül elküldésre.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
