"use client";

import { Screen } from "./screen";
import Elias, { type EliasBook } from "./ui/elias-author-hero";
import { useFeaturedProjects, useProfile, useT, bi } from "@/lib/i18n";

// Cover illustrations are fixed artwork (data, not theme colours): one per slot.
const COVERS: Pick<EliasBook, "art" | "colors">[] = [
  { art: "sunrise", colors: { cover: "#f8dccb", type: "#171412", spine: "#ff9f80" } },
  { art: "lamp", colors: { cover: "#d3e3d2", type: "#171412", spine: "#8fb59a" } },
  { art: "path", colors: { cover: "#e2daf0", type: "#171412", spine: "#b4a6d8" } },
  { art: "days", colors: { cover: "#d3e6f1", type: "#171412", spine: "#a3c8de" } },
];

// The book page is tiny: keep the first sentence/clause, capped.
function short(text: string, max = 110) {
  const first = text.split(/(?<=[.:—])\s+/)[0].replace(/[\s—:]+$/, "");
  return first.length > max ? `${first.slice(0, max - 1).trimEnd()}…` : first;
}

// Editorial hero (Elias block): giant name, featured projects as hardcover
// "books", and a self-typing note. The site keeps its own <Nav/>, so the
// block's built-in navbar is off.
export function Hero() {
  const t = useT();
  const profile = useProfile();
  const projects = useFeaturedProjects();
  const [lead] = profile.pitch.split(/(?<=\.)\s+/);

  const books: EliasBook[] = projects.slice(0, 4).map((p, i) => ({
    ...COVERS[i % COVERS.length],
    label: i === 0 ? t(bi("Flagship project", "Proyecto insignia")) : t(bi("Also built", "También construí")),
    title: p.name,
    coverLines: p.name.replace(/\s*\(.*\)/, "").split(/\s+/),
    topics: p.stack.slice(0, 2),
    chapter: t(bi("Case study", "Caso de estudio")),
    chapterTitle: p.domain.split("—")[0].trim(),
    text: short(p.tagline),
  }));

  return (
    <Screen id="top" className="hero hero-elias" label="Hero">
      <Elias
        nav={false}
        name={{ first: "Juan", last: "Zepeda", full: profile.name }}
        intro={{
          roles: t(bi(["AI Engineer", "Product", "iOS"], ["Ingeniero IA", "Producto", "iOS"])),
          headline: t(
            bi(
              ["I ship complete", "platforms, not", "slide decks."],
              ["Entrego plataformas", "completas, no", "presentaciones."],
            ),
          ),
          description: lead,
        }}
        books={books}
        bookCard={{
          href: "#work",
          open: t(bi("Open", "Abrir")),
          close: t(bi("Close and show the next project", "Cerrar y ver el siguiente proyecto")),
          folio: "01",
        }}
        letter={{
          eyebrow: t(bi("A note to my next team", "Una nota a mi próximo equipo")),
          greeting: t(bi("Dear next team,", "Querido próximo equipo:")),
          stamp: t(bi("Sign & send", "Firmar y enviar")),
          postmark: t(bi("Tomorrow", "Mañana")),
          seal: "J",
          sealing: t(bi("Sealed for tomorrow", "Sellada para mañana")),
          counter: t(bi("Note", "Nota")),
          messages: t(
            bi(
              [
                "I will ship the whole product, not just my slice of it.",
                "I will put AI where it removes work, not where it adds noise.",
                "I will pick the boring, durable option and write down why.",
                "I will answer the hard question before the meeting, not in it.",
              ],
              [
                "Entregaré el producto completo, no solo mi parte.",
                "Pondré IA donde quite trabajo, no donde agregue ruido.",
                "Elegiré la opción aburrida y duradera, y escribiré por qué.",
                "Responderé la pregunta difícil antes de la junta, no en ella.",
              ],
            ),
          ),
        }}
        socialLinks={[
          { label: "GitHub", href: profile.social.github },
          { label: "LinkedIn", href: profile.social.linkedin },
          { label: "Email", href: profile.social.email },
        ]}
        motion={{ cursor: { readLabel: t(bi("Open", "Abrir")) } }}
      />
    </Screen>
  );
}
