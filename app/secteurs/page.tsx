import { pageMetadata } from "@/app/_lib/metadata";
import { SectorList } from "./SectorList";
const title="Conseil en gestion par secteur au Maroc";
const description="Découvrez les solutions NOVALIDA pour les écoles privées, la maintenance industrielle, le BTP, la distribution, la location automobile et l’événementiel.";
export const metadata=pageMetadata({
  title,description,alternates:{canonical:"/secteurs"},
  openGraph:{title,description,url:"/secteurs",images:[{url:"/photos/secteurs/btp.webp",alt:"Équipe sur un chantier de construction"}]},
});
export default function Page(){return <main><SectorList index/></main>}
