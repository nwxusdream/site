import { motion } from "framer-motion";
import { useEffect } from "react";
import { PageHero } from "../components/PageHero";
import { SectionHead, Stagger, staggerItem, Reveal } from "../components/Motion";

const traits = [
  { t: "Ausência de empatia", d: "Dificuldade em reconhecer e compartilhar estados emocionais alheios." },
  { t: "Manipulação", d: "Uso instrumental dos vínculos para obter vantagem pessoal." },
  { t: "Impulsividade", d: "Baixa tolerância à frustração e ações sem planejamento." },
  { t: "Superficialidade afetiva", d: "Emoções rasas, fugazes e pouco diferenciadas." },
  { t: "Comportamento antissocial", d: "Violação reiterada de normas e dos direitos do outro." },
  { t: "Ausência de remorso", d: "Justificativas e racionalizações em vez de culpa autêntica." },
];

const genetic = [
  { t: "Gene MAOA", d: "Variantes de baixa atividade associadas a maior agressividade quando combinadas com adversidade infantil." },
  { t: "Transportador de serotonina (5-HTT)", d: "Polimorfismos afetam regulação emocional e reatividade ao estresse." },
  { t: "Regulação emocional", d: "Hipoatividade em circuitos límbicos relacionados ao medo e à empatia." },
  { t: "Agressividade", d: "Componente hereditário estimado entre 40% e 60% em estudos com gêmeos." },
];

const env = [
  { t: "Negligência parental", d: "Ausência de figuras de apego responsivas nos primeiros anos." },
  { t: "Violência doméstica", d: "Exposição crônica modela respostas defensivas e dessensibiliza." },
  { t: "Abuso emocional", d: "Invalidação sistemática prejudica o desenvolvimento da empatia." },
  { t: "Falta de supervisão", d: "Ausência de limites previsíveis e consistentes." },
  { t: "Ambientes disfuncionais", d: "Caos doméstico, instabilidade e exposição a comportamentos antissociais." },
  { t: "Traumas infantis", d: "Experiências adversas alteram a arquitetura cerebral em desenvolvimento." },
];

const brainAreas = [
  { id: "amig", t: "Amígdala", d: "Hipoatividade reduz resposta ao medo e à face emocional do outro.", x: 50, y: 55 },
  { id: "estr", t: "Estriado", d: "Alterações em circuitos de recompensa, favorecendo impulsividade.", x: 35, y: 45 },
  { id: "pfc", t: "Córtex pré-frontal", d: "Disfunção em planejamento, controle inibitório e julgamento moral.", x: 25, y: 30 },
  { id: "conec", t: "Conectividade neural", d: "Acoplamento reduzido entre córtex pré-frontal e estruturas límbicas.", x: 70, y: 50 },
];

export default function PsicopatiaPage() {
  useEffect(() => {
    document.title = "Psicopatia — Genética, ambiente e cérebro | EGAP";
  }, []);

  return (
    <>
      <PageHero
        chapter="Capítulo 02"
        title={<>Psicopatia: estrutura, não surto.</>}
        subtitle="Um traço estável de personalidade — não um quadro psicótico — caracterizado por padrões persistentes de manipulação, impulsividade e ausência de empatia."
      />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="O que é" title="Uma forma específica de relação com o outro." lead="A psicopatia se manifesta no cotidiano — em relações pessoais, profissionais e institucionais — muito além das caricaturas cinematográficas." />
          <Stagger className="grid grid-3">
            {traits.map((s) => (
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
          <SectionHead eyebrow="Fatores genéticos" title="A herança que predispõe." lead="Marcadores moleculares ajudam a explicar diferenças individuais na regulação emocional." />
          <Stagger className="grid grid-2">
            {genetic.map((c) => (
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
          <SectionHead eyebrow="Fatores ambientais" title="Histórias que esculpem traços." lead="Quando a genética predispõe, o ambiente decide se a vulnerabilidade vira destino." />
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {env.map((e, i) => (
              <Reveal key={e.t} delay={i * 0.05}>
                <div
                  className="card"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "auto 1fr",
                    gap: 28,
                    alignItems: "center",
                    padding: "28px 32px",
                  }}
                >
                  <div
                    style={{
                      width: 52, height: 52, borderRadius: 14,
                      background: "var(--accent)",
                      display: "grid", placeItems: "center",
                      fontSize: 18, fontWeight: 600,
                      color: "#fff",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 style={{ fontSize: 18, marginBottom: 6 }}>{e.t}</h3>
                    <p style={{ fontSize: 14.5 }}>{e.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <SectionHead eyebrow="Alterações cerebrais" title="O cérebro do traço antissocial." lead="Estudos de neuroimagem em psicopatia." />
          <div className="card" style={{ padding: 24 }}>
            <img src="https://i.imgur.com/mWEUc3e.png" alt="Estudos de neuroimagem em psicopatia" style={{ width: "100%", borderRadius: 12 }} />
            <p style={{ marginTop: 24, fontSize: 15, color: "var(--text-dim)", lineHeight: 1.6 }}>
              Imagem ilustrativa de estudos de neuroimagem em psicopatia. Pesquisas sugerem diferenças em regiões relacionadas ao processamento emocional e ao controle de impulsos, como a amígdala e o córtex pré-frontal. Entretanto, não existe um padrão único de imagem capaz de diagnosticar psicopatia de forma definitiva.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Visão psicanalítica" title="A organização que sustenta o sintoma." lead="A psicanálise aborda a psicopatia como uma forma específica de estruturação subjetiva." />
          <Stagger className="grid grid-2">
            {[
              { t: "Mecanismos de defesa", d: "Predomínio de cisão, projeção e racionalização — barreiras ao contato afetivo genuíno." },
              { t: "Organização da personalidade", d: "Configuração estável, com baixo investimento em vínculos profundos e duradouros." },
              { t: "Conflitos inconscientes", d: "Sofrimento que se expressa pela ação, não pela elaboração simbólica." },
              { t: "Sofrimento psíquico", d: "Frequentemente disfarçado — manifesto como tédio, irritação ou vazio existencial." },
            ].map((c) => (
              <motion.div key={c.t} variants={staggerItem} className="card">
                <h3 style={{ fontSize: 20, marginBottom: 12 }}>{c.t}</h3>
                <p>{c.d}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
