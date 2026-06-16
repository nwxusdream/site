import { motion } from "framer-motion";
import { useMemo } from "react";

/**
 * Floating neural-network background. Pure SVG, no canvas.
 * Renders animated nodes connected by faint lines.
 */
export function NeuralBackground({ density = 18 }: { density?: number }) {
  const nodes = useMemo(() => {
    const seed = 17;
    const rnd = mulberry32(seed);
    return Array.from({ length: density }, () => ({
      x: rnd() * 100,
      y: rnd() * 100,
      r: 1.2 + rnd() * 2.4,
      d: 4 + rnd() * 6,
    }));
  }, [density]);

  const lines = useMemo(() => {
    const out: { a: number; b: number }[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        if (Math.hypot(dx, dy) < 22) out.push({ a: i, b: j });
      }
    }
    return out;
  }, [nodes]);

  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ position: "absolute", inset: 0 }}
      >
        {lines.map((l, i) => (
          <motion.line
            key={i}
            x1={nodes[l.a].x}
            y1={nodes[l.a].y}
            x2={nodes[l.b].x}
            y2={nodes[l.b].y}
            stroke="#4d8fd6"
            strokeWidth="0.08"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.05, 0.22, 0.05] }}
            transition={{ duration: 6 + (i % 5), repeat: Infinity, delay: i * 0.1 }}
          />
        ))}
        {nodes.map((n, i) => (
          <motion.circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={n.r * 0.18}
            fill="#4d8fd6"
            initial={{ opacity: 0.4 }}
            animate={{ opacity: [0.3, 0.9, 0.3], scale: [1, 1.4, 1] }}
            transition={{ duration: n.d, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </svg>
    </div>
  );
}

function mulberry32(a: number) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
