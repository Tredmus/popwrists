"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { COLORWAYS } from "./colorways";
import { Octagon } from "./Octagon";
import { WatchPreview } from "./WatchPreview";

export function MixMatch() {
  const [selected, setSelected] = useState(COLORWAYS[2]);

  return (
    <section
      id="colorways"
      className="relative overflow-hidden bg-[var(--ink)] px-5 py-20 text-background sm:px-8 sm:py-28"
    >
      <div className="absolute -top-32 -right-32 opacity-10">
        <Octagon size={500} fill="var(--cw-pink)" animate />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--cw-yellow)]">
            Mix & Match
          </span>
          <h2 className="mt-3 font-display text-4xl font-extrabold leading-[0.95] sm:text-6xl">
            8 colorways.
            <br />
            Infinite combinations.
            <br />
            <span className="text-[var(--cw-pink)]">Your Royal Pop, your way.</span>
          </h2>
        </motion.div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:justify-start"
          >
            <WatchPreview colorway={selected} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-3xl"
          >
            <div className="grid grid-cols-4 gap-4 sm:gap-5">
              {COLORWAYS.map((c) => {
                const isOn = c.id === selected.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelected(c)}
                    className={
                      "group flex w-full flex-col items-center gap-2 rounded-2xl border-2 border-transparent bg-white/[0.04] p-3 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 " +
                      (isOn
                        ? "border-white bg-white/[0.08] shadow-[0_0_0_1px_rgba(255,255,255,0.35)]"
                        : "hover:border-white/20 hover:bg-white/[0.06]")
                    }
                    aria-pressed={isOn}
                  >
                    <span
                      className="relative aspect-square w-full max-w-[7.5rem] overflow-hidden rounded-2xl border-2 border-white/25 shadow-inner sm:max-w-none"
                      style={{ background: c.strap }}
                    >
                      <span
                        className="absolute inset-[18%] rounded-xl shadow-md"
                        style={
                          c.id === "white-multi"
                            ? {
                                background:
                                  "conic-gradient(from 40deg, #ffffff, #fecaca, #fde68a, #bbf7d0, #93c5fd, #e9d5ff, #fda4af, #ffffff)",
                              }
                            : { background: c.case }
                        }
                      />
                    </span>
                    <span className="text-center text-[10px] font-bold uppercase tracking-[0.16em] text-background/80 sm:text-[11px]">
                      {c.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
