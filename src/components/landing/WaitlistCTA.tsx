"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Octagon } from "./Octagon";

export function WaitlistCTA() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("[waitlist:cta]", email);
    setSent(true);
  };

  return (
    <section
      id="waitlist"
      className="relative overflow-hidden px-5 sm:px-8 py-24 sm:py-32 text-primary-foreground"
      style={{
        background:
          "linear-gradient(135deg, var(--cw-red) 0%, var(--cw-orange) 50%, var(--cw-pink) 100%)",
      }}
    >
      <div className="absolute -top-20 -left-20 opacity-25">
        <Octagon size={320} fill="var(--cw-yellow)" animate />
      </div>
      <div className="absolute -bottom-24 -right-24 opacity-25">
        <Octagon size={380} fill="var(--cw-blue)" animate />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative max-w-3xl mx-auto text-center"
      >
        <h2 className="font-display font-extrabold text-5xl sm:text-7xl leading-[0.95]">
          Be first.
          <br />
          <span className="italic">We&apos;re building this now.</span>
        </h2>
        <p className="mt-5 text-lg text-primary-foreground/85">
          Drop your email. No spam — just one note when adapters ship.
        </p>

        <form
          onSubmit={onSubmit}
          className="mt-10 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@royalpop.com"
            className="flex-1 rounded-full bg-white/95 text-foreground placeholder:text-foreground/40 border-0 px-5 py-3.5 text-base focus:outline-none focus:ring-4 focus:ring-white/40"
          />
          <button
            type="submit"
            className="rounded-full bg-foreground text-background px-7 py-3.5 font-semibold hover:bg-white hover:text-foreground transition-colors whitespace-nowrap"
          >
            {sent ? "On the list ✓" : "Get Early Access"}
          </button>
        </form>
      </motion.div>
    </section>
  );
}