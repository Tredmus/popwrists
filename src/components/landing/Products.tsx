"use client";

import { motion } from "framer-motion";
import { Octagon } from "./Octagon";

const PRODUCTS = [
  {
    name: "The Adapter",
    desc: "Precision 3D-printed clip. Snaps around your Royal Pop. Bring your own strap.",
    accent: "var(--cw-orange)",
    bg: "var(--cw-yellow)",
  },
  {
    name: "Adapter + Strap Bundle",
    desc: "The full kit. Adapter plus a matched silicone strap in your choice of colorway.",
    accent: "var(--cw-pink)",
    bg: "var(--cw-red)",
    featured: true,
  },
  {
    name: "The Strap",
    desc: "Already have the adapter? Stack up colorways. Quick-release pins, soft silicone.",
    accent: "var(--cw-blue)",
    bg: "var(--cw-lightblue)",
  },
];

export function Products() {
  return (
    <section id="products" className="px-5 sm:px-8 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-foreground/50">
            The Kit
          </span>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-6xl leading-[0.95]">
            Three pieces.
            <br />
            Pick yours.
          </h2>
        </motion.div>

        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {PRODUCTS.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`group relative overflow-hidden rounded-3xl border-2 border-foreground/10 bg-card p-6 flex flex-col ${
                p.featured ? "md:-translate-y-4 shadow-xl" : ""
              }`}
            >
              {p.featured && (
                <span className="absolute top-4 right-4 z-10 rounded-full bg-foreground text-background text-[10px] font-bold uppercase tracking-widest px-2.5 py-1">
                  Most Popular
                </span>
              )}
              <div
                className="relative aspect-square rounded-2xl overflow-hidden flex items-center justify-center"
                style={{ background: p.bg }}
              >
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute -top-6 -left-6">
                    <Octagon size={120} fill={p.accent} />
                  </div>
                  <div className="absolute -bottom-8 -right-8">
                    <Octagon size={140} fill={p.accent} />
                  </div>
                </div>
                <div className="relative transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12">
                  <Octagon size={150} fill={p.accent} stroke="white" strokeWidth={3} />
                </div>
              </div>
              <h3 className="mt-5 font-display font-extrabold text-2xl">{p.name}</h3>
              <p className="mt-2 text-sm text-foreground/65 flex-1">{p.desc}</p>
              <a
                href="#waitlist"
                className="mt-5 inline-flex justify-center rounded-full bg-foreground text-background px-5 py-2.5 text-sm font-semibold hover:bg-primary transition-colors"
              >
                Notify Me
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}