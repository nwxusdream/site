import { motion } from "framer-motion";
import { useEffect } from "react";
import { PageHero } from "../components/PageHero";
import { SectionHead, Stagger, staggerItem } from "../components/Motion";

const refs = [
  {
    cat: "Artigos",
    autor: "BINS, H. D. C.; TABORDA, J. G. V.",
    titulo: "Psicopatia: aspectos clínicos, forenses e tratamento.",
    fonte: "Revista de Psiquiatria Clínica.",
    ano: "2014",
  },
  {
    cat: "Artigos",
    autor: "MORAIS, G. M. et al.",
    titulo: "Fatores genéticos e ambientais associados à esquizofrenia.",
    fonte: "Cadernos Brasileiros de Saúde Mental.",
    ano: "2019",
  },
  {
    cat: "Artigos",
    autor: "SANTOS, M. J. M.",
    titulo: "A leitura freudiana do quadro psicótico contemporâneo.",
    fonte: "Estudos de Psicanálise.",
    ano: "2017",
  },
  {
    cat: "Manuais",
    autor: "ORGANIZAÇÃO MUNDIAL DA SAÚDE.",
    titulo: "Schizophrenia — Fact Sheet.",
    fonte: "OMS / WHO.",
    ano: "2022",
  },
  {
    cat: "Manuais",
    autor: "AMERICAN PSYCHIATRIC ASSOCIATION.",
    titulo: "Manual Diagnóstico e Estatístico de Transtornos Mentais — DSM-5.",
    fonte: "Artmed.",
    ano: "2014",
  },
  {
    cat: "Obras",
    autor: "FREUD, S.",
    titulo: "Neurose e Psicose / O Inconsciente.",
    fonte: "Edição Standard Brasileira.",
    ano: "1924",
  },
  {
    cat: "Neuroimagem",
    autor: "Diversos.",
    titulo: "Estudos de neuroimagem em esquizofrenia: alterações estruturais e funcionais.",
    fonte: "Schizophrenia Bulletin / NeuroImage.",
    ano: "2015–2024",
  },
  {
    cat: "Neuroimagem",
    autor: "Diversos.",
    titulo: "Neuroimagem em psicopatia: amígdala, estriado e córtex pré-frontal.",
    fonte: "Biological Psychiatry / JAMA Psychiatry.",
    ano: "2012–2023",
  },
];

export default function ReferenciasPage() {
  useEffect(() => {
    document.title = "Referências científicas | EGAP";
  }, []);

  const cats = Array.from(new Set(refs.map((r) => r.cat)));
  return (
    <>
      <PageHero
        chapter="Biblioteca"
        title={<>Referências científicas.</>}
        subtitle="Uma biblioteca digital com as obras, artigos e manuais que fundamentam cada capítulo desta pesquisa."
      />

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          {cats.map((c) => (
            <div key={c} style={{ marginBottom: 64 }}>
              <SectionHead eyebrow={c} title={titleFor(c)} />
              <Stagger className="grid grid-2">
                {refs.filter((r) => r.cat === c).map((r) => (
                  <motion.article
                    key={r.titulo}
                    variants={staggerItem}
                    whileHover={{ y: -4 }}
                    className="card"
                    style={{ padding: 32, display: "flex", flexDirection: "column", gap: 12 }}
                  >
                    <div style={{ fontSize: 12, color: "var(--text-mute)", letterSpacing: "0.16em", textTransform: "uppercase" }}>
                      {r.cat} · {r.ano}
                    </div>
                    <h3 style={{ fontSize: 19, lineHeight: 1.25 }}>{r.titulo}</h3>
                    <div style={{ fontSize: 14.5, color: "var(--text-dim)" }}>
                      <div>{r.autor}</div>
                      <div style={{ fontStyle: "italic", marginTop: 4 }}>{r.fonte}</div>
                    </div>
                  </motion.article>
                ))}
              </Stagger>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function titleFor(c: string) {
  switch (c) {
    case "Artigos": return "Artigos acadêmicos.";
    case "Manuais": return "Manuais e diretrizes.";
    case "Obras": return "Obras clássicas.";
    case "Neuroimagem": return "Pesquisa em neuroimagem.";
    default: return c;
  }
}
