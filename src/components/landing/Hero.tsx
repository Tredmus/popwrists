"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Octagon } from "./Octagon";
import { COLORWAYS } from "./colorways";

export function Hero() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("[waitlist:hero]", email);
    setSent(true);
  };

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-32">
      {/* Background colorway octagons */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute -top-20 -left-16 opacity-90">
          <Octagon size={280} fill="var(--cw-yellow)" animate />
        </div>
        <div className="absolute top-40 -right-24 opacity-90">
          <Octagon size={340} fill="var(--cw-pink)" animate />
        </div>
        <div className="absolute -bottom-32 left-1/3 opacity-80">
          <Octagon size={260} fill="var(--cw-teal)" animate />
        </div>
        <div className="absolute top-1/2 left-8 opacity-70">
          <Octagon size={140} fill="var(--cw-orange)" />
        </div>
        <div className="absolute bottom-10 right-1/4 opacity-70">
          <Octagon size={110} fill="var(--cw-green)" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/40 to-background" />
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-background/80 backdrop-blur px-4 py-1.5 text-xs font-semibold uppercase tracking-widest"
        >
          <span className="size-1.5 rounded-full bg-primary animate-pulse" />
          AP × Swatch · Royal Pop · Unofficial accessory
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mt-6 font-display font-extrabold leading-[0.95] text-foreground"
          style={{ fontSize: "clamp(2.75rem, 8.5vw, 7rem)" }}
        >
          The Royal Pop.
          <br />
          <span className="bg-gradient-to-r from-[var(--cw-red)] via-[var(--cw-orange)] to-[var(--cw-blue)] bg-clip-text text-transparent">
            Now on your wrist.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 text-lg sm:text-xl text-foreground/70 max-w-2xl mx-auto"
        >
          The wrist adapter the collab forgot to include.
        </motion.p>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-10 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@royalpop.com"
            className="flex-1 rounded-full bg-background border-2 border-foreground/15 px-5 py-3 text-base focus:outline-none focus:border-foreground/60 transition-colors"
          />
          <button
            type="submit"
            className="rounded-full bg-foreground text-background px-6 py-3 font-semibold hover:bg-primary transition-colors whitespace-nowrap"
          >
            {sent ? "You're in ✓" : "Join the Waitlist"}
          </button>
        </motion.form>

        {/* Colorway dot row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 flex justify-center gap-2 flex-wrap"
        >
          {COLORWAYS.map((c) => (
            <span
              key={c.id}
              title={c.name}
              className="size-5 rounded-full ring-2 ring-background shadow-sm"
              style={{ background: c.case }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}