import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState, useEffect } from "react";
import { PageHero } from "../components/PageHero";
import { SectionHead, Reveal } from "../components/Motion";

type Q =
  | { id: string; type: "choice"; text: string; options: string[] }
  | { id: string; type: "text"; text: string; placeholder: string };

const questions: Q[] = [
  { id: "q1", type: "choice", text: "Você já ouviu falar sobre psicopatia e esquizofrenia?", options: ["Sim", "Não"] },
  { id: "q2", type: "choice", text: "Você acha importante falar sobre saúde mental nas escolas?", options: ["Sim", "Não", "Talvez"] },
  { id: "q3", type: "choice", text: "O ambiente familiar pode influenciar a saúde mental?", options: ["Sim", "Não", "Talvez"] },
  { id: "q4", type: "choice", text: "Traumas e experiências da infância podem afetar o comportamento no futuro?", options: ["Sim", "Não", "Talvez"] },
  { id: "q5", type: "choice", text: "Fatores genéticos podem influenciar transtornos mentais?", options: ["Sim", "Não"] },
  { id: "q6", type: "choice", text: "O comportamento humano é mais influenciado por:", options: ["Genética", "Família", "Sociedade", "Experiências", "Todos juntos"] },
  { id: "q7", type: "choice", text: "Pessoas com transtornos mentais podem viver normalmente com tratamento?", options: ["Sim", "Depende do caso"] },
  { id: "q8", type: "text", text: "Na sua opinião, o que mais afeta a saúde mental dos jovens atualmente?", placeholder: "Escreva sua resposta..." },
  { id: "q9", type: "text", text: "A sociedade entende corretamente os transtornos mentais?", placeholder: "Escreva sua resposta..." },
];

export default function QuestionarioPage() {
  useEffect(() => {
    document.title = "Questionário — Participe e veja os resultados | EGAP";
  }, []);

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const total = questions.length;
  const q = questions[step];
  const progress = ((step + (done ? 1 : 0)) / total) * 100;

  const onAnswer = (val: string) => {
    setAnswers((a) => ({ ...a, [q.id]: val }));
  };

  const next = () => {
    if (step < total - 1) setStep(step + 1);
    else setDone(true);
  };
  const prev = () => step > 0 && setStep(step - 1);

  const canNext = !!answers[q?.id];

  return (
    <>
      <PageHero
        chapter="Pesquisa"
        title="Participe e veja os resultados."
        subtitle="Responda ao questionário para gerar seu mapa de percepção e confira os dados coletados na amostra da escola CEAMO."
      />

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container" style={{ maxWidth: 820 }}>
          {!done ? (
            <Reveal>
              <div className="card" style={{ padding: "clamp(28px, 4vw, 56px)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                  <span style={{ fontSize: 13, color: "var(--text-mute)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                    Pergunta {step + 1} de {total}
                  </span>
                  <span style={{ fontSize: 13, color: "var(--text-mute)" }}>{Math.round(progress)}%</span>
                </div>
                <div style={{ height: 4, background: "var(--border)", borderRadius: 999, marginBottom: 36, overflow: "hidden" }}>
                  <motion.div
                    initial={false}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                    style={{ height: "100%", background: "var(--accent-bright)" }}
                  />
                </div>

                <div key={q.id}>
                  <h2 className="h3" style={{ marginBottom: 28 }}>{q.text}</h2>

                    {q.type === "choice" ? (
                      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                        {q.options.map((opt) => {
                          const sel = answers[q.id] === opt;
                          return (
                            <motion.button
                              key={opt}
                              onClick={() => onAnswer(opt)}
                              whileHover={{ x: 4 }}
                              style={{
                                textAlign: "left",
                                padding: "18px 22px",
                                borderRadius: 14,
                                background: sel ? "rgba(0,59,119,0.4)" : "var(--bg)",
                                border: "1px solid " + (sel ? "var(--accent-bright)" : "var(--border)"),
                                color: "#fff",
                                fontSize: 16,
                                display: "flex",
                                alignItems: "center",
                                gap: 14,
                                transition: "all 0.2s ease",
                              }}
                            >
                              <span
                                style={{
                                  width: 20, height: 20, borderRadius: 999,
                                  border: "1.5px solid " + (sel ? "var(--accent-bright)" : "var(--text-mute)"),
                                  display: "grid", placeItems: "center",
                                }}
                              >
                                {sel && <span style={{ width: 8, height: 8, borderRadius: 999, background: "var(--accent-bright)" }} />}
                              </span>
                              {opt}
                            </motion.button>
                          );
                        })}
                      </div>
                    ) : (
                      <textarea
                        value={answers[q.id] ?? ""}
                        onChange={(e) => onAnswer(e.target.value.slice(0, 600))}
                        placeholder={q.placeholder}
                        rows={5}
                        style={{
                          width: "100%",
                          background: "var(--bg)",
                          border: "1px solid var(--border-strong)",
                          borderRadius: 14,
                          padding: 18,
                          color: "#fff",
                          fontFamily: "inherit",
                          fontSize: 15.5,
                          resize: "vertical",
                          outline: "none",
                        }}
                      />
                    )}
                  </div>

                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 36 }}>
                  <button onClick={prev} disabled={step === 0} className="btn btn-ghost" style={{ opacity: step === 0 ? 0.4 : 1 }}>
                    Voltar
                  </button>
                  <button
                    onClick={next}
                    disabled={!canNext}
                    className="btn btn-primary"
                    style={{ opacity: canNext ? 1 : 0.4 }}
                  >
                    {step === total - 1 ? "Ver resultado" : "Próxima"}
                  </button>
                </div>
              </div>
            </Reveal>
          ) : (
            <ResultDashboard answers={answers} onReset={() => { setStep(0); setAnswers({}); setDone(false); }} />
          )}
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}>
        <div className="container" style={{ maxWidth: 820 }}>
          <SectionHead eyebrow="Amostra Científica" title="Resultados na escola CEAMO." lead="Confira o panorama geral e a percepção dos estudantes que já participaram da nossa pesquisa de campo." />
          <Reveal>
            <div className="card" style={{ padding: 24 }}>
              <img src="https://i.imgur.com/f1qD4Ce.png" alt="Resultado do questionário" style={{ width: "100%", borderRadius: 12 }} />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function ResultDashboard({ answers, onReset }: { answers: Record<string, string>; onReset: () => void }) {
  const data = useMemo(() => {
    const positive = ["Sim", "Talvez", "Todos juntos", "Depende do caso"].filter((v) => Object.values(answers).includes(v)).length;
    const awareness = answers.q1 === "Sim" ? 88 : 42;
    const env = answers.q3 === "Sim" ? 92 : answers.q3 === "Talvez" ? 65 : 30;
    const trauma = answers.q4 === "Sim" ? 90 : answers.q4 === "Talvez" ? 60 : 25;
    const genetic = answers.q5 === "Sim" ? 85 : 40;
    return [
      { label: "Consciência sobre o tema", value: awareness },
      { label: "Reconhece influência familiar", value: env },
      { label: "Considera traumas relevantes", value: trauma },
      { label: "Valoriza componente genético", value: genetic },
      { label: "Visão integrada (bio-psico-social)", value: Math.min(100, positive * 14) },
    ];
  }, [answers]);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <SectionHead eyebrow="Seu Resultado" title="Seu mapa de percepção." lead="Visualização sintética das suas respostas, comparada a um perfil integrado." />

      <div className="card" style={{ padding: "clamp(28px, 4vw, 48px)" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {data.map((d, i) => (
            <div key={d.label}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 14 }}>
                <span>{d.label}</span>
                <span style={{ color: "var(--text-mute)" }}>{d.value}%</span>
              </div>
              <div style={{ height: 8, background: "var(--border)", borderRadius: 999, overflow: "hidden" }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${d.value}%` }}
                  transition={{ duration: 1, delay: i * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
                  style={{ height: "100%", background: "var(--accent-bright)" }}
                />
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12, marginTop: 36, flexWrap: "wrap" }}>
          <button onClick={onReset} className="btn btn-ghost">Refazer</button>
          <a href="/entrevista" className="btn btn-primary">Ler entrevista com especialista</a>
        </div>
      </div>
    </motion.div>
  );
}
