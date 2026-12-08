import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Política de privacidad — Overtree",
  description: "Política de privacidad de Overtree, el editor de LaTeX para macOS.",
  alternates: { canonical: "/overtree/politica" },
};

export default function Page() {
  return <LegalPage app="overtree" slug="politica" />;
}
