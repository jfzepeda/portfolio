import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Términos y condiciones — Overtree",
  description: "Términos y condiciones de uso de Overtree, el editor de LaTeX para macOS.",
  alternates: { canonical: "/overtree/terminos" },
};

export default function Page() {
  return <LegalPage app="overtree" slug="terminos" />;
}
