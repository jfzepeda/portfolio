import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Política de privacidad — StickyDesk",
  description: "Política de privacidad y aviso de privacidad integral de StickyDesk, la aplicación de notas para macOS.",
  alternates: { canonical: "/sticky/politica" },
  // Draft with unfilled [placeholders]: keep out of search until completed.
  robots: { index: false, follow: false },
};

export default function Page() {
  return <LegalPage app="sticky" slug="politica" />;
}
