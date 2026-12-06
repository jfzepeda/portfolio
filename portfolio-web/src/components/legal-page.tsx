import Link from "next/link";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { LegalHeader } from "./legal-header";
import { parseLegalMarkdown } from "@/lib/legal-md";

export type LegalSlug = "politica" | "terminos";

const SIBLINGS: Record<LegalSlug, { href: string; label: string }> = {
  politica: { href: "/sticky/terminos", label: "Términos y condiciones" },
  terminos: { href: "/sticky/politica", label: "Política de privacidad" },
};

// Server component: reads the Markdown at build time (route is fully static).
export function LegalPage({ slug }: { slug: LegalSlug }) {
  const md = readFileSync(join(process.cwd(), "src/content/sticky", `${slug}.md`), "utf8");
  const { title, toc, body } = parseLegalMarkdown(md);
  const sibling = SIBLINGS[slug];

  return (
    <>
      <LegalHeader />
      <main id="top" className="legal" lang="es">
        <article className="legal-article">
          <p className="kicker">StickyDesk</p>
          <h1 className="legal-title">{title}</h1>

          <nav className="legal-toc glass" aria-label="Contenido">
            <ol>
              {toc.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.label}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="legal-body">{body}</div>

          <footer className="legal-foot">
            <Link href={sibling.href} className="btn btn-sm">
              {sibling.label} <span className="arr">→</span>
            </Link>
          </footer>
        </article>
      </main>
    </>
  );
}
