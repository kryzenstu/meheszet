"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, Check } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);
    // Demo: valódi küldés helyett késleltetett UI visszajelzés
    await new Promise((r) => setTimeout(r, 800));
    setIsLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="hirlevel" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="bg-gradient-to-br from-honey/8 to-honey-light/5 rounded-2xl border border-honey/20 p-8 md:p-12 text-center shadow-sm"
        >
          {/* Ikon */}
          <div className="w-14 h-14 rounded-2xl bg-honey/15 flex items-center justify-center mx-auto mb-6">
            <Mail size={24} className="text-honey" />
          </div>

          {/* Cím */}
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-brown-dark mb-4">
            Tudd meg elsőként,
            <br />
            <span className="text-honey italic">mikor van friss méz</span>
          </h2>

          {/* Leírás */}
          <p className="font-sans text-base text-brown-mid max-w-lg mx-auto leading-relaxed mb-8">
            Évente 4–5 hírlevelet küldünk — szüretelési idényekkor, új
            termékeknél, vásári eseményeknél.{" "}
            <strong className="text-brown-dark font-medium">Spamet soha.</strong>
          </p>

          {/* Form */}
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-3"
            >
              <div className="w-12 h-12 rounded-full bg-forest/10 flex items-center justify-center">
                <Check size={22} className="text-forest" />
              </div>
              <p className="font-serif text-xl font-semibold text-brown-dark">
                Köszönjük a feliratkozást!
              </p>
              <p className="font-sans text-sm text-brown-mid">
                Értesítünk, amint friss méz van a kaptárból.
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@pelda.hu"
                required
                className="flex-1 bg-white/80 border border-honey/20 rounded-xl px-4 py-3 font-sans text-sm text-brown-dark placeholder:text-brown-mid/50 focus:outline-none focus:border-honey focus:ring-2 focus:ring-honey/10 transition"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="flex items-center justify-center gap-2 bg-honey text-cream font-sans text-sm font-medium px-6 py-3 rounded-xl hover:bg-honey-light transition-colors shadow-sm disabled:opacity-70 group flex-shrink-0"
              >
                {isLoading ? (
                  <span className="w-4 h-4 border-2 border-cream/40 border-t-cream rounded-full animate-spin" />
                ) : (
                  <>
                    Feliratkozás
                    <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* Apró jogi megjegyzés */}
          {!submitted && (
            <p className="font-sans text-xs text-brown-mid/50 mt-4">
              Bármikor leiratkozhatsz — egyetlen kattintással.
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
