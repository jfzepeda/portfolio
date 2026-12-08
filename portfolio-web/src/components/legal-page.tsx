import Link from "next/link";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { LegalHeader } from "./legal-header";
import { parseLegalMarkdown } from "@/lib/legal-md";

export type LegalSlug = "politica" | "terminos";

// Key = folder in src/content/ and route prefix.
const APPS = { sticky: "StickyDesk", overtree: "Overtree", atril: "Atril" };

const SIBLINGS: Record<LegalSlug, { slug: LegalSlug; label: string }> = {
  politica: { slug: "terminos", label: "Términos y condiciones" },
  terminos: { slug: "politica", label: "Política de privacidad" },
};

// Server component: reads the Markdown at build time (route is fully static).
export function LegalPage({ app, slug }: { app: keyof typeof APPS; slug: LegalSlug }) {
  const md = readFileSync(join(process.cwd(), "src/content", app, `${slug}.md`), "utf8");
  const { title, toc, body } = parseLegalMarkdown(md);
  const sibling = SIBLINGS[slug];

  return (
    <>
      <LegalHeader />
      <main id="top" className="legal" lang="es">
        <article className="legal-article">
          <p className="kicker">{APPS[app]}</p>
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
            <Link href={`/${app}/${sibling.slug}`} className="btn btn-sm">
              {sibling.label} <span className="arr">→</span>
            </Link>
          </footer>
        </article>
      </main>
    </>
  );
}
