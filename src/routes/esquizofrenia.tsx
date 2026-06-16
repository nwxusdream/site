import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { PageHero } from "../components/PageHero";
import { SectionHead, Stagger, staggerItem, Reveal } from "../components/Motion";

const symptoms = [
  { t: "Delírios", d: "Crenças firmemente sustentadas, dissociadas da realidade compartilhada." },
  { t: "Alucinações", d: "Percepções sem estímulo externo — auditivas são as mais frequentes." },
  { t: "Alterações cognitivas", d: "Déficits de atenção, memória de trabalho e função executiva." },
  { t: "Isolamento social", d: "Retraimento progressivo e empobrecimento dos vínculos afetivos." },
  { t: "Avolição", d: "Falta de motivação e dificuldade em iniciar ações dirigidas a objetivos." },
  { t: "Desorganização", d: "Pensamento e fala fragmentados; comportamento descontextualizado." },
];

const geneticCards = [
  { t: "Predisposição genética", d: "Concordância de 40–50% entre gêmeos idênticos demonstra forte componente hereditário." },
  { t: "Poligenicidade", d: "Centenas de variantes de pequeno efeito, somadas, elevam o risco." },
  { t: "Neurotransmissores", d: "Disfunções nas vias dopaminérgicas, glutamatérgicas e serotoninérgicas." },
  { t: "Vulnerabilidade biológica", d: "Genes carregam a arma; o ambiente costuma ser o gatilho." },
];

const environment = [
  "Estresse crônico", "Uso de cannabis na adolescência", "Traumas psicológicos",
  "Complicações gestacionais", "Ambientes urbanos densos", "Exposição à poluição",
  "Deficiências nutricionais", "Privação social", "Migração precoce",
];

const brainAreas = [
  { id: "pfc", t: "Córtex pré-frontal", d: "Alterações em funções executivas, planejamento e julgamento social.", x: 22, y: 38 },
  { id: "hipo", t: "Hipocampo", d: "Reduções de volume associadas a déficits de memória e contextualização.", x: 55, y: 62 },
  { id: "vent", t: "Ventrículos", d: "Aumento ventricular reflete perda de tecido cerebral adjacente.", x: 50, y: 40 },
  { id: "cinza", t: "Substância cinzenta", d: "Perda progressiva, especialmente em regiões temporais e frontais.", x: 75, y: 30 },
  { id: "conec", t: "Conectividade neural", d: "Disrupção em redes de larga escala (default mode, saliência).", x: 80, y: 65 },
];

export default function EsquizofreniaPage() {
  useEffect(() => {
    document.title = "Esquizofrenia — Genética, ambiente e cérebro | EGAP";
  }, []);

  return (
    <>
      <PageHero
        chapter="Capítulo 01"
        title={<>Esquizofrenia: o real, refeito.</>}
        subtitle="Um transtorno do neurodesenvolvimento que altera percepção, pensamento e afeto — e que, com tratamento adequado, é compatível com uma vida funcional e plena."
      />

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="O que é"
            title="Uma reorganização profunda da experiência."
            lead="A esquizofrenia é um transtorno psicótico crônico marcado por episódios em que há perda do contato com a realidade compartilhada, intercalados com períodos de relativa estabilidade."
          />
          <Stagger className="grid grid-3">
            {symptoms.map((s) => (
              <motion.div key={s.t} variants={staggerItem} className="card">
                <h3 style={{ fontSize: 18, marginBottom: 10 }}>{s.t}</h3>
                <p style={{ fontSize: 14.5 }}>{s.d}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <SectionHead eyebrow="Fatores genéticos" title="A vulnerabilidade que se herda." lead="A genética molda o terreno em que os sintomas podem ou não florescer." />
          <Stagger className="grid grid-2">
            {geneticCards.map((c) => (
              <motion.div key={c.t} variants={staggerItem} className="card">
                <h3 style={{ fontSize: 20, marginBottom: 12 }}>{c.t}</h3>
                <p>{c.d}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Fatores ambientais" title="O contexto que aciona — ou contém." lead="O ambiente atua como modulador epigenético, podendo ativar vulnerabilidades latentes." />
          <Stagger className="grid grid-3" gap={0.06}>
            {environment.map((e) => (
              <motion.div
                key={e}
                variants={staggerItem}
                className="card"
                style={{ padding: 22, display: "flex", alignItems: "center", gap: 14 }}
              >
                <span style={{ width: 8, height: 8, borderRadius: 999, background: "var(--accent-bright)" }} />
                <span style={{ fontSize: 15 }}>{e}</span>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <SectionHead eyebrow="Alterações cerebrais" title="Anatomia das alterações." lead="Comparação entre exames de ressonância magnética." />
          <div className="card" style={{ padding: 24 }}>
            <img src="https://i.imgur.com/4s5891L.png" alt="Comparação entre exames de ressonância magnética" style={{ width: "100%", borderRadius: 12 }} />
            <p style={{ marginTop: 24, fontSize: 15, color: "var(--text-dim)", lineHeight: 1.6 }}>
              Estudos indicam que pacientes com esquizofrenia frequentemente apresentam aumento dos ventrículos cerebrais e redução do volume de algumas regiões cerebrais quando comparados a indivíduos sem o transtorno.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Visão freudiana" title="O sintoma também tem sentido." lead="A psicanálise oferece uma lente complementar para o sofrimento psicótico." />
          <div className="grid grid-2">
            <Reveal>
              <div className="card" style={{ padding: 40 }}>
                <h3 className="h3" style={{ marginBottom: 18 }}>Perda do vínculo com a realidade</h3>
                <p>Para Freud, o quadro psicótico envolve uma retirada catastrófica do investimento libidinal no mundo externo, com posterior tentativa de reconstrução por meio dos delírios.</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="card" style={{ padding: 40 }}>
                <h3 className="h3" style={{ marginBottom: 18 }}>O sentido subjetivo dos sintomas</h3>
                <p>Delírios e alucinações não são ruído aleatório: traduzem conflitos internos e tentativas de reorganizar a experiência subjetiva quando o real se torna insuportável.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}


