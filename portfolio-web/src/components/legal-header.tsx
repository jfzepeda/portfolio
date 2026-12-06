"use client";

import Link from "next/link";
import { useT, bi } from "@/lib/i18n";

// Slim glass bar for standalone pages (legal docs): brand → home, back link.
export function LegalHeader() {
  const t = useT();
  return (
    <header className="nav glass legal-bar">
      <Link href="/" className="nav-brand" aria-label="Juan Felipe Zepeda">
        <i aria-hidden />
        <span>Juanfe</span>
      </Link>
      <Link href="/" className="nav-link">
        ← {t(bi("Back to portfolio", "Volver al portafolio"))}
      </Link>
    </header>
  );
}
