import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { PageHero } from "../components/PageHero";
import { SectionHead, Stagger, staggerItem, Reveal } from "../components/Motion";

const timeline = [
  { y: "Mestrado", t: "Educação e Multidisciplinaridade", d: "Pesquisa em inclusão, neuroeducação e saúde mental escolar." },
  { y: "Graduação", t: "Pedagogia (Licenciatura)", d: "Fundamentos do processo de ensino-aprendizagem." },
  { y: "Graduação", t: "Educação Especial (Licenciatura)", d: "Bases para o trabalho com TEA, TGD e Altas Habilidades." },
];

const especializacoes = [
  "TEA", "Psicanálise", "Metodologias Ativas",
  "Neuropsicopedagogia", "Neurociências", "Educação Inclusiva",
  "AEE", "TGD", "Altas Habilidades",
];

const perguntas = [
  {
    p: "Qual a importância de discutir psicopatia, esquizofrenia e saúde mental nas escolas?",
    r: "A escola não é apenas um espaço de instrução cognitiva, mas o principal cenário de socialização e neurodesenvolvimento infanto-juvenil. Discutir saúde mental no ambiente escolar quebra o ciclo do estigma, viabiliza a identificação precoce de sofrimentos psíquicos e transforma a comunidade escolar em uma rede de apoio ativa, reduzindo índices de automutilação, ideação suicida e exclusão social.",
  },
  {
    p: "Como avalia o conhecimento da população sobre esses transtornos e principais mitos?",
    r: "O conhecimento geral ainda é superficial e eivado de preconceitos. Os maiores mitos são associar a esquizofrenia à \"dupla personalidade\" (confundindo-a com o Transtorno Dissociativo de Identidade) e a psicopatia à genialidade ou à violência puramente cinematográfica. Na realidade, a maioria dos indivíduos com esquizofrenia é mais vítima de violência do que agressora, e a psicopatia se manifesta frequentemente em dinâmicas de manipulação corporativa e social cotidiana, não apenas em crimes hediondos.",
  },
  {
    p: "Como o ambiente familiar influencia a saúde mental?",
    r: "O ambiente familiar atua como o principal modulador da Epigenética — mecanismo pelo qual o ambiente altera a expressão dos genes. Famílias com dinâmicas de alta Expressão Emocional (críticas excessivas, hostilidade e superenvolvimento) correlacionam-se diretamente com maiores taxas de recaída em quadros psicóticos. Inversamente, ambientes responsivos e previsíveis servem como fatores de resiliência e proteção neurobiológica.",
  },
  {
    p: "Qual o impacto dos traumas da infância na vida adulta?",
    r: "As Experiências Adversas na Infância alteram a arquitetura cerebral de forma duradoura. O estresse tóxico crônico hiperativa o eixo HPA (hipotálamo-pituitária-adrenal), resultando em volumes reduzidos do hipocampo e disfunções no córtex pré-frontal. Na vida adulta, isso se traduz em vulnerabilidade crônica a transtornos de humor, ansiedade, episódios psicóticos e dificuldades severas de regulação emocional.",
  },
  {
    p: "Qual o papel dos fatores genéticos?",
    r: "A herdabilidade é expressiva, mas não é destino. Na esquizofrenia, estudos com gêmeos idênticos mostram uma concordância genética de aproximadamente 40% a 50%, o que comprova um modelo poligênico complexo. Nos transtornos de personalidade (como o antissocial/psicopatia), a estimativa de herdabilidade gira em torno de 40% a 60%. Os genes fornecem a vulnerabilidade (o \"gatilho\"), mas o ambiente costuma funcionar como o \"disparador\".",
  },
  {
    p: "Que mensagem deixaria aos jovens?",
    r: "Cuidar da mente não é sinal de fraqueza, é o ápice da inteligência emocional. O seu cérebro está em pleno desenvolvimento até os 25 anos. Assim como você não negligenciaria uma fratura óssea, não ignore a dor emocional. Pedir ajuda é o ato mais corajoso que você pode exercer por si mesmo.",
  },
  {
    p: "Pessoas com transtornos mentais podem ter vida saudável e funcional?",
    r: "Completamente possível. O conceito contemporâneo de Recovery (Recuperação) na saúde mental foca na funcionalidade e na cidadania, não apenas na ausência de sintomas. Com intervenção farmacológica adequada, psicoterapia (como a TCC) e suporte inclusivo — como o que se promove no AEE — indivíduos com esquizofrenia ou transtornos de personalidade podem se graduar, trabalhar, constituir família e exercer sua autonomia.",
  },
  {
    p: "Quais os principais desafios dos jovens atualmente?",
    r: "Os jovens enfrentam a tempestade perfeita: a hiperestimulação digital e a validação algorítmica das redes sociais, que geram distorções de autoimagem e ansiedade social; o isolamento crônico disfarçado de hiperconectividade; e a epidemia de privação de sono, que afeta diretamente a poda sináptica e a regulação do humor no cérebro adolescente.",
  },
  {
    p: "Ainda existe preconceito? Como a sociedade compreende esses transtornos?",
    r: "Ainda impera a psicofobia — o preconceito contra pessoas com transtornos mentais. Embora haja mais acesso à informação do que há 30 anos, essa informação muitas vezes é distorcida por mídias sensacionalistas. O transtorno mental ainda é frequentemente lido pela sociedade sob a ótica da falha moral, da falta de força de vontade ou da periculosidade.",
  },
  {
    p: "Sinais de alerta para procurar ajuda profissional?",
    r: "Mudanças bruscas e persistentes (superiores a duas semanas) no padrão de sono e apetite; isolamento social voluntário; queda abrupta no rendimento acadêmico ou profissional; labilidade emocional (choros ou explosões de raiva sem motivo aparente); discursos de desesperança generalizada e perda de prazer em atividades que antes eram motivadoras (anedonia).",
  },
  {
    p: "Como escolas e famílias podem ajudar?",
    r: "A escola deve focar no desenvolvimento socioemocional e estabelecer protocolos claros de encaminhamento, abolindo posturas punitivas diante do sofrimento (como tratar crises de pânico como \"manha\"). As famílias precisam substituir o monitoramento intrusivo pela escuta ativa e validação, garantindo que a casa seja um porto seguro, e não um tribunal de cobranças.",
  },
  {
    p: "Existe tratamento para psicopatia e esquizofrenia?",
    r: "Esquizofrenia: o tratamento é biopsicossocial e altamente eficaz. Utilizam-se antipsicóticos modernos (de segunda geração) para modular as vias dopaminérgicas, associados à terapia de remediação cognitiva e apoio familiar. Psicopatia: não há \"cura\" e os medicamentos tratam apenas comorbidades (como impulsividade ou agressividade). A abordagem é o manejo comportamental e existencial; intervenções focam em mostrar ao indivíduo, logicamente, que o comportamento pró-social traz mais vantagens a longo prazo do que a criminalidade.",
  },
  {
    p: "Importância do diagnóstico precoce?",
    r: "O diagnóstico precoce evita o que chamamos na neurociência de neurotoxicidade dos surtos. Na esquizofrenia, por exemplo, cada surto psicótico não tratado gera danos estruturais e perda de massa cinzenta. Intervir no período prodrômico (antes do primeiro surto completo) preserva a cognição, melhora o prognóstico de longo prazo e evita a cronificação do sofrimento.",
  },
  {
    p: "Qual fator mais influencia o comportamento humano?",
    r: "A interação indissociável entre eles. Não escolhemos um lado. Adotamos o modelo Biopsicossocial: a genética carrega a arma (vulnerabilidade), o ambiente familiar molda a fiação inicial (segurança e apego), o contexto social define oportunidades e estressores diários, e as experiências de vida acionam as chaves epigenéticas. O comportamento humano é o produto final dessa complexa e dinâmica sinfonia.",
  },
];

const tabela = [
  {
    transtorno: "Psicopatia",
    natureza: "Estrutural / Traço de personalidade",
    caracteristicas: "Ausência de empatia, remorso e culpa. Manipulação e violação de normas.",
    juizo: "Preservado — o indivíduo sabe o que está fazendo.",
  },
  {
    transtorno: "Esquizofrenia",
    natureza: "Neurodesenvolvimento / Psicótico",
    caracteristicas: "Alucinações (geralmente auditivas), delírios, desorganização do pensamento.",
    juizo: "Comprometido — há perda do contato com a realidade durante os surtos.",
  },
  {
    transtorno: "Transtorno Bipolar",
    natureza: "Humor",
    caracteristicas: "Oscilações extremas entre mania (euforia/irritabilidade) e depressão profunda.",
    juizo: "Comprometido apenas em fases graves com sintomas psicóticos.",
  },
];

export default function EntrevistaPage() {
  return (
    <>
      <PageHero
        chapter="Entrevista exclusiva"
        title={<>Conversa com Crislânia Emanuela.</>}
        subtitle="Mestra em Educação, especialista em Inclusão, Neuroaprendizagem e Psicanálise — uma leitura clínica e humana sobre saúde mental, esquizofrenia e psicopatia."
      />

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          <Reveal>
            <div
              className="card"
              style={{
                padding: "clamp(32px, 5vw, 56px)",
                display: "grid",
                gridTemplateColumns: "auto 1fr",
                gap: 36,
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: 110, height: 110, borderRadius: 999,
                  background: "var(--accent)",
                  display: "grid", placeItems: "center",
                  fontSize: 36, fontWeight: 600, color: "#fff",
                  letterSpacing: "-0.02em",
                  flexShrink: 0,
                }}
              >
                CG
              </div>
              <div style={{ minWidth: 0 }}>
                <span className="eyebrow">Especialista</span>
                <h2 className="h3" style={{ marginTop: 14, marginBottom: 10 }}>
                  Crislânia Emanuela Araújo de Lima Gandra
                </h2>
                <p style={{ fontSize: 15 }}>
                  Profissional da Educação · Inclusão, Neuroaprendizagem e Psicanálise · Mestrado em Educação e Multidisciplinaridade.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Formação" title="Trajetória acadêmica." lead="Uma formação que combina pedagogia, educação especial e psicanálise." />
          <div style={{ position: "relative", maxWidth: 820, marginInline: "auto" }}>
            <div style={{ position: "absolute", left: 18, top: 0, bottom: 0, width: 1, background: "var(--border-strong)" }} />
            {timeline.map((item, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div style={{ position: "relative", paddingLeft: 56, marginBottom: 32 }}>
                  <span
                    style={{
                      position: "absolute", left: 11, top: 6,
                      width: 14, height: 14, borderRadius: 999,
                      background: "var(--accent)",
                      border: "3px solid var(--bg)",
                      boxShadow: "0 0 0 1px var(--border-strong)",
                    }}
                  />
                  <div style={{ fontSize: 12, color: "var(--text-mute)", textTransform: "uppercase", letterSpacing: "0.16em" }}>{item.y}</div>
                  <h3 style={{ fontSize: 19, marginTop: 6 }}>{item.t}</h3>
                  <p style={{ marginTop: 8, fontSize: 14.5 }}>{item.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <SectionHead eyebrow="Especializações" title="Áreas de atuação." lead="Pós-graduações que sustentam uma abordagem multidisciplinar." />
          <Stagger className="grid grid-3" gap={0.05}>
            {especializacoes.map((e) => (
              <motion.div
                key={e}
                variants={staggerItem}
                whileHover={{ y: -4 }}
                className="card"
                style={{ padding: 24, textAlign: "center" }}
              >
                <div style={{ fontSize: 16, fontWeight: 500 }}>{e}</div>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="A entrevista" title="Quinze perguntas, uma só visão integrada." lead="Layout de revista digital — para uma leitura confortável, capítulo a capítulo." />
          <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
            {perguntas.map((qa, i) => (
              <InterviewBlock key={i} index={i + 1} q={qa.p} r={qa.r} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <SectionHead
            eyebrow="Comparativo"
            title="Psicopatia, esquizofrenia e bipolaridade."
            lead="Uma tabela interativa para distinguir três quadros frequentemente confundidos."
          />
          <ComparisonTable />
        </div>
      </section>
    </>
  );
}

function InterviewBlock({ index, q, r }: { index: number; q: string; r: string }) {
  return (
    <Reveal>
      <article style={{ borderTop: "1px solid var(--border)", paddingTop: 32 }}>
        <div style={{ display: "flex", gap: 18, alignItems: "baseline", marginBottom: 18 }}>
          <span style={{ fontSize: 13, color: "var(--accent-bright)", fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>
            {String(index).padStart(2, "0")}
          </span>
          <h3 className="h3" style={{ fontSize: "clamp(1.3rem, 2vw, 1.7rem)" }}>{q}</h3>
        </div>
        <p style={{ fontSize: 16.5, lineHeight: 1.7, color: "var(--text-dim)", maxWidth: 760 }}>{r}</p>
      </article>
    </Reveal>
  );
}

function ComparisonTable() {
  const [active, setActive] = useState(0);
  return (
    <div className="card" style={{ padding: 0, overflow: "hidden" }}>
      <div style={{ display: "flex", borderBottom: "1px solid var(--border)" }}>
        {tabela.map((t, i) => (
          <button
            key={t.transtorno}
            onClick={() => setActive(i)}
            style={{
              flex: 1,
              padding: "20px 16px",
              fontSize: 14.5,
              fontWeight: 500,
              color: active === i ? "#fff" : "var(--text-mute)",
              background: active === i ? "var(--bg)" : "transparent",
              borderBottom: "2px solid " + (active === i ? "var(--accent-bright)" : "transparent"),
              transition: "all 0.2s ease",
            }}
          >
            {t.transtorno}
          </button>
        ))}
      </div>
      <motion.div
        key={active}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        style={{ padding: "clamp(28px, 4vw, 48px)", display: "grid", gap: 24 }}
      >
        <Row label="Natureza" value={tabela[active].natureza} />
        <Row label="Características" value={tabela[active].caracteristicas} />
        <Row label="Juízo de realidade" value={tabela[active].juizo} />
      </motion.div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 24, alignItems: "baseline" }} className="cmp-row">
      <div style={{ fontSize: 12, color: "var(--text-mute)", letterSpacing: "0.16em", textTransform: "uppercase" }}>{label}</div>
      <div style={{ fontSize: 16, color: "#fff", lineHeight: 1.6 }}>{value}</div>
      <style>{`@media (max-width: 700px) { .cmp-row { grid-template-columns: 1fr !important; gap: 8px !important; } }`}</style>
    </div>
  );
}
