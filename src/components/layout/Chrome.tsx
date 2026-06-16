import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Link, NavLink } from "react-router-dom";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/esquizofrenia", label: "Esquizofrenia" },
  { to: "/psicopatia", label: "Psicopatia" },
  { to: "/questionario", label: "Questionário" },
  { to: "/entrevista", label: "Entrevista" },
  { to: "/referencias", label: "Referências" },
];

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  return (
    <motion.div
      style={{
        scaleX,
        transformOrigin: "0%",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        background: "var(--accent)",
        zIndex: 100,
      }}
    />
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 90,
          background: scrolled ? "var(--bg)" : "transparent",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
          transition: "background 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 68,
          }}
        >
          <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 600, letterSpacing: "-0.02em" }}>
            <span
              style={{
                width: 26,
                height: 26,
                borderRadius: 8,
                background: "var(--accent)",
                display: "grid",
                placeItems: "center",
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              E
            </span>
            <span style={{ fontSize: 15 }}>EGAP</span>
          </Link>

          <nav style={{ display: "flex", gap: 6 }} className="nav-desktop">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                style={({ isActive }) => ({
                  padding: "8px 14px",
                  fontSize: 13.5,
                  color: isActive ? "#fff" : "var(--text-dim)",
                  background: isActive ? "rgba(255,255,255,0.06)" : "transparent",
                  borderRadius: 999,
                  transition: "color 0.2s ease, background 0.2s ease",
                })}
              >
                {n.label}
              </NavLink>
            ))}
          </nav>

          <button
            aria-label="Abrir menu"
            onClick={() => setOpen((o) => !o)}
            className="nav-mobile-btn"
            style={{
              display: "none",
              width: 40,
              height: 40,
              borderRadius: 12,
              background: "var(--bg)",
              border: "1px solid var(--border-strong)",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ width: 16, height: 1.5, background: "#fff", borderRadius: 2, transform: open ? "rotate(45deg) translate(4px,4px)" : "none", transition: "transform 0.3s" }} />
              <span style={{ width: 16, height: 1.5, background: "#fff", borderRadius: 2, opacity: open ? 0 : 1, transition: "opacity 0.2s" }} />
              <span style={{ width: 16, height: 1.5, background: "#fff", borderRadius: 2, transform: open ? "rotate(-45deg) translate(4px,-4px)" : "none", transition: "transform 0.3s" }} />
            </div>
          </button>
        </div>
      </motion.header>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          style={{
            position: "fixed",
            top: 68,
            left: 0,
            right: 0,
            zIndex: 89,
            background: "var(--bg)",
            borderBottom: "1px solid var(--border)",
            padding: "16px 28px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
          className="nav-mobile-panel"
        >
          {NAV.map((n, i) => (
            <motion.div
              key={n.to}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={n.to}
                onClick={() => setOpen(false)}
                style={{
                  display: "block",
                  padding: "14px 12px",
                  fontSize: 17,
                  borderBottom: "1px solid var(--border)",
                }}
              >
                {n.label}
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}

      <style>{`
        @media (max-width: 880px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: flex !important; }
        }
        @media (min-width: 881px) {
          .nav-mobile-panel { display: none !important; }
        }
      `}</style>
    </>
  );
}

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "40px 0",
        marginTop: 80,
        background: "var(--bg)",
        textAlign: "center"
      }}
    >
      <div className="container" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              width: 26,
              height: 26,
              borderRadius: 8,
              background: "var(--accent)",
              display: "grid",
              placeItems: "center",
              fontSize: 13,
              fontWeight: 700,
              color: "#fff"
            }}
          >
            E
          </span>
          <span style={{ fontWeight: 600, fontSize: 18 }}>EGAP</span>
        </div>
        <p style={{ color: "var(--text-dim)", fontSize: 14 }}>
          Esquizofrenia, Genética, Ambiente e Psicopatia
        </p>
        <p style={{ color: "var(--text-mute)", fontSize: 13, marginTop: 16 }}>
          © 2026 EGAP — Projeto da Amostra Científica da escola CEAMO.
        </p>
      </div>
    </footer>
  );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      style={{
        display: "block",
        fontSize: 14,
        padding: "6px 0",
        color: "var(--text-dim)",
        transition: "color 0.2s",
      }}
    >
      {children}
    </Link>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Voltar ao topo"
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 20, pointerEvents: show ? "auto" : "none" }}
      transition={{ duration: 0.3 }}
      style={{
        position: "fixed",
        right: 24,
        bottom: 24,
        zIndex: 80,
        width: 44,
        height: 44,
        borderRadius: 999,
        background: "var(--accent)",
        color: "#fff",
        display: "grid",
        placeItems: "center",
        boxShadow: "0 12px 30px rgba(0,0,0,0.5)",
      }}
      whileHover={{ scale: 1.08, background: "var(--accent-bright)" as any }}
      whileTap={{ scale: 0.95 }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </motion.button>
  );
}
