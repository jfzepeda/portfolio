import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Términos y condiciones — Atril",
  description: "Términos y condiciones de uso de Atril, el control remoto de presentaciones para iPhone y Mac.",
  alternates: { canonical: "/atril/terminos" },
};

export default function Page() {
  return <LegalPage app="atril" slug="terminos" />;
}
