"use client";

import { motion } from "framer-motion";
import type { Colorway } from "./colorways";

const octagonClip =
  "polygon(29.29% 0%, 70.71% 0%, 100% 29.29%, 100% 70.71%, 70.71% 100%, 29.29% 100%, 0% 70.71%, 0% 29.29%)";

const tapisserie =
  "repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0 1px, transparent 1px 5px), repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 5px)";

type WatchPreviewProps = {
  colorway: Colorway;
  className?: string;
};

export function WatchPreview({ colorway, className = "" }: WatchPreviewProps) {
  const dial = colorway.dial ?? colorway.case;

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <motion.div
        key={colorway.id}
        initial={{ opacity: 0.88, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center"
      >
        <div
          className="mb-2 h-10 w-3 rounded-sm shadow-md ring-2 ring-white/25"
          style={{ background: colorway.strap }}
          aria-hidden
        />
        <div className="relative">
          <div
            className="flex h-48 w-48 items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:h-56 sm:w-56"
            style={{
              clipPath: octagonClip,
              WebkitClipPath: octagonClip,
              background: colorway.case,
              boxShadow:
                "inset 0 0 0 3px rgba(255,255,255,0.28), 0 0 0 2px rgba(0,0,0,0.25)",
            }}
          >
            <div
              className="relative flex h-[64%] w-[64%] items-center justify-center rounded-2xl shadow-[inset_0_2px_12px_rgba(0,0,0,0.25)]"
              style={{
                background: dial,
                backgroundImage: tapisserie,
              }}
            />
          </div>
        </div>
      </motion.div>
      <p className="font-display mt-8 text-2xl font-extrabold tracking-tight text-background sm:text-3xl">
        {colorway.name}
      </p>
    </div>
  );
}
