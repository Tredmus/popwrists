"use client";

import { motion } from "framer-motion";
import { Octagon } from "./Octagon";

export function ProblemSolution() {
  return (
    <section id="problem" className="px-5 sm:px-8 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-5">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-[var(--ink)] text-background p-8 sm:p-12 min-h-[360px] flex flex-col justify-between"
        >
          <div className="absolute -top-10 -right-10 opacity-20">
            <Octagon size={220} fill="var(--cw-navy)" />
          </div>
          <div className="relative">
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--cw-orange)]">
              The Problem
            </span>
            <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl leading-tight">
              It&apos;s beautiful.
              <br />
              It&apos;s a pocket watch.
              <br />
              <span className="text-[var(--cw-pink)]">Nobody wants a pocket watch.</span>
            </h2>
          </div>
          <p className="relative mt-6 text-background/60 text-sm">
            $400. Hand-decorated. Sitting in a drawer because vests aren&apos;t a thing anymore.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative overflow-hidden rounded-3xl bg-primary text-primary-foreground p-8 sm:p-12 min-h-[360px] flex flex-col justify-between"
        >
          <div className="absolute -bottom-16 -left-10 opacity-25">
            <Octagon size={260} fill="var(--cw-yellow)" />
          </div>
          <div className="relative">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-foreground/80">
              The Fix
            </span>
            <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl leading-tight">
              We built
              <br />
              the fix.
            </h2>
          </div>
          <p className="relative mt-6 text-primary-foreground/85 text-sm max-w-sm">
            A precision 3D-printed adapter clips around the case. Snap on a strap. Wear it like
            it should&apos;ve shipped.
          </p>
        </motion.div>
      </div>
    </section>
  );
}