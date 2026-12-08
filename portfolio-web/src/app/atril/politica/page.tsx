import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Política de privacidad — Atril",
  description: "Política de privacidad de Atril, el control remoto de presentaciones para iPhone y Mac.",
  alternates: { canonical: "/atril/politica" },
};

export default function Page() {
  return <LegalPage app="atril" slug="politica" />;
}
