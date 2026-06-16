import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect } from "react";
import { Reveal, Stagger, staggerItem, Counter, SectionHead } from "../components/Motion";
import psiquiatriaImg from "../assets/psiquiatria.png";

export default function Home() {
  useEffect(() => {
    document.title = "EGAP — Esquizofrenia, Genética, Ambiente e Psicopatia";
  }, []);

  return (
    <>
      <Hero />
      <IntroSection />
      <StatsSection />
      <ConceptMap />
      <CallToAction />
    </>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        paddingTop: 120,
        paddingBottom: 80,
      }}
    >
      <motion.div style={{ position: "relative", zIndex: 2, width: "100%", y, opacity }}>
        <div className="container">
          <Stagger gap={0.1}>
            <motion.span variants={staggerItem} className="eyebrow">
              Projeto da Amostra Científica CEAMO · 2026
            </motion.span>

            <motion.h1
              variants={staggerItem}
              className="display"
              style={{ marginTop: 28, maxWidth: 1080 }}
            >
              A influência de fatores{" "}
              <span style={{ color: "#7fb1ec" }}>genéticos</span> e{" "}
              <span style={{ color: "#7fb1ec" }}>ambientais</span> na esquizofrenia e psicopatia.
            </motion.h1>

            <motion.p variants={staggerItem} className="lead" style={{ marginTop: 28 }}>
              Uma análise baseada na Psiquiatria Moderna e na Teoria Freudiana —
              estruturada como um documentário interativo para tornar a ciência da mente
              acessível, profunda e humana.
            </motion.p>

            <motion.div variants={staggerItem} style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 40 }}>
              <Link to="/esquizofrenia" className="btn btn-primary">
                Explorar pesquisa
                <Arrow />
              </Link>
              <Link to="/questionario" className="btn btn-ghost">
                Responder questionário
              </Link>
            </motion.div>
          </Stagger>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        style={{
          position: "absolute",
          bottom: 36,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          color: "var(--text-mute)",
          fontSize: 12,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          zIndex: 2,
        }}
      >
        <span>Role para explorar</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ width: 1, height: 36, background: "var(--accent)" }}
        />
      </motion.div>
    </section>
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

function IntroSection() {
  const cards = [
    {
      tag: "Origem multifatorial",
      title: "Nenhum transtorno tem causa única.",
      body:
        "Esquizofrenia e psicopatia emergem da interação entre genética, neurobiologia, contexto social e experiências de vida — um modelo biopsicossocial.",
    },
    {
      tag: "Psiquiatria moderna",
      title: "Da observação clínica à neurociência.",
      body:
        "Neuroimagem, genética molecular e psicofarmacologia tornaram possível mapear circuitos cerebrais e modular sintomas com precisão crescente.",
    },
    {
      tag: "Teoria freudiana",
      title: "O inconsciente como chave interpretativa.",
      body:
        "Freud ofereceu uma estrutura para entender o sofrimento psíquico — conflitos internos, mecanismos de defesa e o sentido subjetivo dos sintomas.",
    },
    {
      tag: "Por que importa",
      title: "Quebrar o estigma é um ato de saúde pública.",
      body:
        "Informar reduz preconceito, acelera o diagnóstico precoce e transforma escolas e famílias em redes ativas de cuidado.",
    },
  ];

  return (
    <section className="section">
      <div className="container">
        <SectionHead
          eyebrow="Introdução"
          title="Saúde mental, em alta resolução."
          lead="Quatro lentes para compreender a complexidade da mente humana — da molécula ao significado."
        />

        <Stagger className="grid grid-2" gap={0.1}>
          {cards.map((c) => (
            <motion.div key={c.title} variants={staggerItem} className="card">
              <span className="eyebrow" style={{ marginBottom: 18, display: "inline-block" }}>{c.tag}</span>
              <h3 className="h3" style={{ marginTop: 4, marginBottom: 14 }}>{c.title}</h3>
              <p style={{ fontSize: 15.5 }}>{c.body}</p>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    { value: 24, suffix: " mi", label: "Pessoas afetadas por esquizofrenia no mundo (OMS)." },
    { value: 50, suffix: "%", label: "Herdabilidade estimada em gêmeos idênticos." },
    { value: 60, suffix: "%", label: "Influência ambiental no curso e na expressão dos sintomas." },
    { value: 5, suffix: " anos", label: "Atraso médio entre o início dos sintomas e o diagnóstico." },
  ];
  return (
    <section className="section" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div className="container">
        <SectionHead
          eyebrow="Estatísticas"
          title="A escala do desafio."
          lead="Números que dimensionam por que a discussão sobre saúde mental é urgente — e por que diagnóstico precoce é essencial."
        />
        <Stagger className="grid grid-4" gap={0.12}>
          {stats.map((s) => (
            <motion.div key={s.label} variants={staggerItem} className="card" style={{ padding: 36 }}>
              <div style={{ fontSize: "clamp(2.4rem, 4.6vw, 3.4rem)", fontWeight: 600, letterSpacing: "-0.04em", color: "#fff" }}>
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <p style={{ marginTop: 14, fontSize: 14.5 }}>{s.label}</p>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function ConceptMap() {
  return (
    <section className="section" style={{ position: "relative", overflow: "hidden" }}>
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <SectionHead
          eyebrow="Mapa conceitual"
          title="Tudo está conectado."
          lead="Genética, ambiente, neurobiologia, biografia e teoria — uma rede dinâmica que produz o comportamento humano."
        />

        <Reveal>
          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: 980,
              margin: "0 auto",
              borderRadius: 24,
              border: "1px solid var(--border)",
              background: "var(--bg)",
              overflow: "hidden",
            }}
          >
            <img src={psiquiatriaImg} alt="Mapa conceitual relacionando disciplinas à Psiquiatria" style={{ width: "100%", height: "auto", display: "block" }} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <div
            style={{
              borderRadius: 28,
              padding: "clamp(40px, 6vw, 80px)",
              background: "var(--accent)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div style={{ position: "relative", zIndex: 2, maxWidth: 720 }}>
              <h2 className="h2" style={{ color: "#fff" }}>
                Continue a leitura — ou contribua com a pesquisa.
              </h2>
              <p style={{ color: "rgba(255,255,255,0.82)", marginTop: 18, fontSize: 17, lineHeight: 1.5 }}>
                Mergulhe nos capítulos sobre esquizofrenia e psicopatia, ou compartilhe
                sua percepção respondendo o questionário.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 32 }}>
                <Link to="/esquizofrenia" className="btn" style={{ background: "#fff", color: "var(--bg)" }}>
                  Capítulo 01 — Esquizofrenia
                </Link>
                <Link to="/entrevista" className="btn btn-ghost" style={{ borderColor: "rgba(255,255,255,0.3)" }}>
                  Ler entrevista
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
