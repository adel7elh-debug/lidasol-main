import { pageMetadata } from "@/app/_lib/metadata";
import type { Metadata } from "next";
import Diagnostic from "./Diagnostic";

const title = "Diagnostic 180° de votre entreprise au Maroc";
const description = "Évaluez six axes de gestion de votre PME en 30 questions. Obtenez votre score, trois actions prioritaires et votre rapport PDF gratuit, sans inscription.";
export const metadata:Metadata=pageMetadata({
  title,description,alternates:{canonical:"/diagnostic-180"},
  openGraph:{title,description,url:"/diagnostic-180",images:["/novalida-social.jpg"]},
});
export default function DiagnosticPage(){
  return <main id="diagnostic-180"><Diagnostic/></main>;
}
