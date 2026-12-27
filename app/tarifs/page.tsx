import Link from "next/link";
import prices from "./prix.json";
import styles from "./tarifs.module.css";
import {createWhatsAppUrl} from "@/app/_lib/site";

export const metadata = {
  title: "Prestations et tarifs pour les TPE et PME au Maroc",
  description: "Comparez les formules NOVALIDA pour la gestion, les projets, la digitalisation et la formation. Montants indicatifs en dirhams HT.",
  alternates: {canonical: "/tarifs"},
};
const groups = ["Marge et trésorerie","Organisation et marchés publics","Projets et financement","Excel et automatisation","Applications et sites web","Formation professionnelle"];
const details = [
  "Le premier échange de 30 minutes est offert. Les diagnostics payants comprennent une analyse approfondie. La direction financière exclut la tenue et la certification des comptes.",
  "Le forfait Marchés publics inclut l’accompagnement au dépôt de trois offres simples. Les prestations supplémentaires font l’objet d’un devis.",
  "Les frais de dossier, la domiciliation et les honoraires externes sont exclus. La décision de financement revient à l’organisme sollicité.",
  "Pour les abonnements, vérifiez le nombre d’utilisateurs et les conditions d’accès sur votre devis.",
  "Le devis distingue la création des frais récurrents, notamment l’hébergement, les licences et la maintenance.",
  "En intra, un groupe comprend jusqu’à 10 personnes. Pour les parcours en ligne, la durée et les conditions d’accès sont précisées sur le devis."
];
export default function Tarifs(){
 return <main className={styles.prices}>
  <div className={styles.intro}><div className="container">
   <p>NOVALIDA Conseil &amp; Management</p>
   <h1>Prestations et tarifs</h1>
   <p>Montants indicatifs en dirhams hors taxes. Nous précisons avec vous les livrables, le délai et les frais avant chaque mission.</p>
   <div className={styles.links}><Link className="button button-gold" href="/contact#diagnostic-form">Parler de mon projet</Link><a href="/catalogue-novalida.pdf" download>Télécharger le catalogue PDF</a></div>
  </div></div>
  <div className="container">
   <nav className={styles.links} aria-label="Familles de prestations">{groups.map((title,i)=><a key={title} href={"#offre-"+i}>{title}</a>)}</nav>
   {groups.map((title,i)=>{
    const group=prices.filter(x=>x.page===i+2);
    return <section key={title} id={"offre-"+i}>
     <h2>{title}</h2>
     {[...new Set(group.map(x=>x.label))].map(label=><div className={styles.line} key={label}>
      <h3>{label}</h3>
      <div>{group.filter(x=>x.label===label).map(x=><div className={styles.amount} key={x.formula}>
       <span>{x.formula==="Unique"?x.unit:x.formula+" · "+x.unit}</span>
       <strong>{x.price===null?"Sur devis":(x.type.includes("ès")?"Dès ":"")+x.price.toLocaleString("fr-FR")+" DH"}</strong>
      </div>)}</div>
      <a aria-label={"Demander un devis sur WhatsApp pour "+label} href={createWhatsAppUrl("Bonjour NOVALIDA, je souhaite un devis pour la prestation suivante : "+label+".")}>Devis WhatsApp ↗</a>
     </div>)}
     <p>{details[i]}</p>
    </section>
   })}
  </div>
 </main>;
}
