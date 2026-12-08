import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Términos y condiciones — StickyDesk",
  description: "Términos y condiciones de uso de StickyDesk, la aplicación de notas para macOS.",
  alternates: { canonical: "/sticky/terminos" },
  // Draft with unfilled [placeholders]: keep out of search until completed.
  robots: { index: false, follow: false },
};

export default function Page() {
  return <LegalPage app="sticky" slug="terminos" />;
}
