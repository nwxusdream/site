import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState, type ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  y = 24,
  as: As = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  as?: any;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const MotionTag = motion(As as any);
  return (
    <MotionTag
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </MotionTag>
  );
}

export function Stagger({
  children,
  gap = 0.08,
  className,
  style,
}: {
  children: ReactNode;
  gap?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: gap, delayChildren: 0.05 } },
      }}
    >
      {children}
    </motion.div>
  );
}

export const staggerItem = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] as any } },
};

export function Counter({ to, suffix = "", duration = 1.6 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  const display = to >= 100 ? Math.round(val).toLocaleString("pt-BR") : val.toFixed(1).replace(".", ",");
  return <span ref={ref}>{display}{suffix}</span>;
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
}) {
  return (
    <Stagger
      className="section-head"
      style={{
        marginLeft: align === "center" ? "auto" : undefined,
        marginRight: align === "center" ? "auto" : undefined,
        textAlign: align,
        alignItems: align === "center" ? "center" : undefined,
      }}
    >
      {eyebrow && (
        <motion.span variants={staggerItem} className="eyebrow">
          {eyebrow}
        </motion.span>
      )}
      <motion.h2 variants={staggerItem} className="h2">
        {title}
      </motion.h2>
      {lead && (
        <motion.p variants={staggerItem} className="lead" style={{ marginInline: align === "center" ? "auto" : undefined }}>
          {lead}
        </motion.p>
      )}
    </Stagger>
  );
}
