import { pageMetadata } from "@/app/_lib/metadata";
import { ServiceSchema } from "@/app/_components/ServiceSchema";
import missions from "@/app/_data/missions.json";
import {Diagnostic} from "./Diagnostic";
import Link from "next/link";
import { notFound } from "next/navigation";
import { benefits } from "@/app/_data/benefits";
import { PageHero } from "@/app/_components/PageHero";
import { OfferGroup } from "@/app/tarifs/OfferGroup";
import prices from "@/app/tarifs/tarifs.module.css";
import styles from "./benefits.module.css";

const topics: Record<string,{title:string;intro:string;description:string}>={
  "couts-rentabilite":{
    title:"Contrôle de gestion et rentabilité des PME au Maroc",
    intro:"Contrôle de gestion pour PME",
    description:"Calculez vos coûts par chantier, produit ou mission. Comparez la marge prévue à la marge réalisée et mesurez l’effet d’une remise sur votre résultat."
  },
  "applications-gestion":{
    title:"Création d’applications de gestion sur mesure au Maroc",
    intro:"Création d’applications de gestion",
    description:"NOVALIDA conçoit des applications de gestion pour les PME au Maroc. Suivez commandes, stocks et interventions dans un outil adapté à vos équipes."
  },
  "business-plans":{
    title:"Business plan et étude de faisabilité à Marrakech",
    intro:"Business plan à Marrakech",
    description:"Préparez votre projet à Marrakech ou ailleurs au Maroc. Chiffrez l’investissement, le seuil de rentabilité et le besoin de financement avec NOVALIDA."
  },
  "tresorerie":{
    title:"Prévisions de trésorerie pour PME au Maroc",
    intro:"Gestion de trésorerie",
    description:"Anticipez les semaines de tension grâce à un plan de trésorerie à 13 semaines. Suivez vos échéances et organisez les relances clients."
  },
  "formation":{
    title:"Plan de formation pour les équipes de PME au Maroc",
    intro:"Plan de formation en entreprise",
    description:"Choisissez les compétences à développer, les exercices et les critères de réussite pour vos équipes. Découvrez un exemple de parcours en entreprise."
  },
};
type Props = {params:Promise<{slug:string}>};
export const generateStaticParams = () => benefits.map(({slug})=>({slug}));
async function getOffer({params}:Props){
  const {slug}=await params;
  return benefits.find(item=>item.slug===slug) ?? notFound();
}
export async function generateMetadata(props:Props){
  const item=await getOffer(props);
  const title=topics[item.slug]?.title ?? item.title+" au Maroc";
  const description=topics[item.slug]?.description ?? item.gain;
  return pageMetadata({title,description,alternates:{canonical:item.href},
    openGraph:{title,description,url:item.href,images:[{url:item.image==="formation"?"/photos/formation.jpg":"/photos/services/"+item.image+".webp",alt:item.title}]}});
}
export default async function BenefitPage(props:Props){
  const item=await getOffer(props);
  const {questions,steps,table,faq}=missions[item.slug as keyof typeof missions];
  const contact="/contact?service="+item.slug+"#diagnostic-form";
  const image=item.image==="formation"?"/photos/formation.jpg":"/photos/services/"+item.image+".webp";
  const topic=topics[item.slug];
  return <main>
    <ServiceSchema name={topic?.intro ?? item.title} path={item.href} image={image} description={item.gain}/>
    <PageHero eyebrow={topic ? "NOVALIDA · Marrakech et partout au Maroc":"Ce que vous gagnez"} title={topic?.intro ?? item.title} description={item.gain}
      image={image} imageAlt=""
      breadcrumbs={[{label:item.pole.title,href:"/#"+item.pole.id},{label:item.title,href:item.href}]}
      primaryHref={contact} primaryLabel="Demander un diagnostic offert"
      whatsappMessage={"Bonjour NOVALIDA, je souhaite discuter de mes besoins en "+item.title+"."}/>
    <div className="container">
      <nav className={styles.jump} aria-label="Sur cette page">
        <a href="#priorites">Évaluer mon besoin</a><a href="#valeur">Cas pratique</a>
        <a href="#methode">Déroulement</a><a href="#questions">Questions fréquentes</a><a href="#formules">Devis</a>
      </nav>
      <Diagnostic key={item.slug} questions={questions} contact={contact}/>
      <section id="valeur" className={styles.value}>
        <div className={styles.example}>
          <span>Exemple illustratif</span>
          <h2>Dans votre entreprise</h2>
          <p>{item.example}</p>
        </div>
        <div className={styles.details}>
          <h2>Ce que NOVALIDA vous remet</h2>
          <p>{item.delivery}</p>
          <h2>Comment mesurer le résultat</h2>
          <p>{item.metric}</p>
        </div>
      </section>
      <div className={styles.sample}>
        <table><caption>Extrait de livrable · Exemple illustratif</caption>
        <thead><tr>{table[0].map(x=><th scope="col" key={x}>{x}</th>)}</tr></thead>
        <tbody>{table.slice(1).map(([a,b,c])=><tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody></table>
      </div>
      <section className={styles.process} id="methode">
        <h2>Comment se déroule la mission ?</h2>
        <div>{steps.map(([title,text],i)=><article key={title}><span>Étape 0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section className={styles.faq} id="questions"><h2>Questions fréquentes</h2>
        {faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>
      <div className={prices.prices}>
        <p>Les livrables dépendent de la formule choisie. Nous précisons leur contenu dans le devis.</p>
        <OfferGroup i={0} title="Votre devis sur mesure" id="formules" labels={item.labels}/>
        <div className={prices.links}>
          <Link className="button button-gold" href={contact}>Diagnostic offert · 30 min</Link>
          <Link href={item.related}>Approfondir le sujet</Link>
          {item.slug==="formation" && <Link href="/formation">Catalogue des formations</Link>}
          {["tresorerie","couts-rentabilite"].includes(item.slug)&&<Link href="/prestations/daf-externalise">DAF externalisé</Link>}
          {item.slug==="business-plans"&&<Link href="/prestations/financements-subventions">Préparer le financement du projet</Link>}
          {item.slug==="excel-tableaux-de-bord"&&<Link href="/formation/excel">Formation Excel à Marrakech</Link>}
          <Link href="/secteurs">Nos secteurs</Link>
        </div>
      </div>
    </div>
  </main>;
}
