import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function PageHero({
  chapter,
  title,
  subtitle,
  children,
}: {
  chapter: string;
  title: ReactNode;
  subtitle: string;
  children?: ReactNode;
}) {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "78vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        paddingTop: 140,
        paddingBottom: 60,
      }}
    >

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow"
        >
          {chapter}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
          className="display"
          style={{ marginTop: 28, maxWidth: 1000 }}
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="lead"
          style={{ marginTop: 28 }}
        >
          {subtitle}
        </motion.p>
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ marginTop: 36, display: "flex", gap: 12, flexWrap: "wrap" }}
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
