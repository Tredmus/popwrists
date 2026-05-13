"use client";

import { motion } from "framer-motion";

type Props = {
  size?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  className?: string;
  rotate?: number;
  animate?: boolean;
};

// Royal Oak inspired octagon
export function Octagon({
  size = 120,
  fill = "currentColor",
  stroke,
  strokeWidth = 0,
  className,
  rotate = 0,
  animate = false,
}: Props) {
  // 8-sided polygon points (slightly rounded look via offset)
  const r = 50;
  const cx = 50;
  const cy = 50;
  const pts = Array.from({ length: 8 }).map((_, i) => {
    const a = (Math.PI * 2 * i) / 8 - Math.PI / 8;
    return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
  }).join(" ");

  const Svg = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <polygon
        points={pts}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );

  if (!animate) return Svg;
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      style={{ display: "inline-block" }}
    >
      {Svg}
    </motion.div>
  );
}