import { poles } from "@/app/_data/poles";
import {OfferGroup} from "./OfferGroup";
import styles from "./tarifs.module.css";
import Link from "next/link";
export const metadata = {
  title: "Prestations et tarifs pour les TPE et PME au Maroc",
  description: "Comparez les formules NOVALIDA pour la gestion, les projets, la digitalisation et la formation. Montants indicatifs en dirhams HT.",
  alternates: {canonical: "/tarifs"},
};

export default function Tarifs(){
 return <main className={styles.prices}>
  <div className={styles.intro}><div className="container">
   <p>NOVALIDA Conseil &amp; Management</p>
   <h1>Prestations et tarifs</h1>
   <p>Montants indicatifs en dirhams hors taxes. Nous précisons avec vous les livrables, le délai et les frais avant chaque mission.</p>
   <div className={styles.links}><Link className="button button-gold" href="/contact#diagnostic-form">Parler de mon projet</Link><a href="/catalogue-novalida.pdf" download>Télécharger le catalogue PDF</a></div>
  </div></div>
  <div className="container">
   <nav className={styles.links} aria-label="Nos pôles">{poles.map(p=><a key={p.id} href={"#"+p.id}>{p.title}</a>)}</nav>
   {poles.map((p,i)=><div key={p.id}>
    {[[0,1],[3,4],[2,5]][i].map(n=><span key={n} id={"offre-"+n}/>)}
    <OfferGroup pole i={i} title={"Pôle 0"+(i+1)+" — "+p.title} id={p.id}/>
   </div>)}
  </div>
 </main>;
}
