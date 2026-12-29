import Link from "next/link";
import { benefits } from "@/app/_data/benefits";
import offers from "./offres.json";
import styles from "./tarifs.module.css";
import {createWhatsAppUrl} from "@/app/_lib/site";

const details = [
  "Le premier échange de 30 minutes est offert. Les diagnostics payants comprennent une analyse approfondie. La direction financière exclut la tenue et la certification des comptes.",
  "Le forfait Marchés publics inclut l’accompagnement au dépôt de trois offres simples. Les prestations supplémentaires font l’objet d’un devis.",
  "Les frais de dossier, la domiciliation et les honoraires externes sont exclus. La décision de financement revient à l’organisme sollicité.",
  "Pour les abonnements, vérifiez le nombre d’utilisateurs et les conditions d’accès sur votre devis.",
  "Le devis distingue la création des frais récurrents, notamment l’hébergement, les licences et la maintenance.",
  "En intra, un groupe comprend jusqu’à 10 personnes. Pour les parcours en ligne, la durée et les conditions d’accès sont précisées sur le devis."
];
export function OfferGroup({i,title,id,pole=false,labels}:{i:number,title:string,id:string,pole?:boolean,labels?:string[]}){
    const group=offers.filter(x=>{
      if(labels) return labels.includes(x.label);
      if(!pole) return x.page===i+2;
      if(x.page===3 && x.label==="Marchés publics 360°") return i===2;
      return (x.page<=3 ? 0 : x.page===5 || x.page===6 ? 1 : 2)===i;
    });
    const notes = labels ? [...new Set(group.map(x=>x.page-2))].filter(n=>n!==1||labels.includes("Marchés publics 360°")) : pole ? [[0],[3,4],[1,2,5]][i] : [i];
    return <section id={id}>
     <h2>{title}</h2>
     {[...new Set(group.map(x=>x.label))].map(label=><div className={styles.line} key={label}>
      <h3>{labels ? label : <Link className={styles.benefitLink} href={benefits.find(b=>b.labels.includes(label))!.href}>{label}<span>Voir les bénéfices →</span></Link>}</h3>
      <div>{group.filter(x=>x.label===label).map(x=><div className={styles.amount} key={x.formula}>
       <span>{x.formula==="Unique"?x.unit:x.formula+" · "+x.unit}</span>

      </div>)}
      </div><div><Link href={"/contact?devis=offre-"+offers.findIndex(o=>o.label===label)+"#diagnostic-form"}>Demander un devis</Link><br/>
      <a aria-label={"Demander un devis sur WhatsApp pour "+label} href={createWhatsAppUrl("Bonjour NOVALIDA, je souhaite un devis pour la prestation suivante : "+label+".")}>Devis WhatsApp ↗</a></div>
     </div>)}
     {notes.map(n=><p key={n}>{details[n]}</p>)}
    </section>
;
}
