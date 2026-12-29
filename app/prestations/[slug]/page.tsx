import missions from "@/app/_data/missions.json";
import {Diagnostic} from "./Diagnostic";
import Link from "next/link";
import { notFound } from "next/navigation";
import { benefits } from "@/app/_data/benefits";
import { PageHero } from "@/app/_components/PageHero";
import { OfferGroup } from "@/app/tarifs/OfferGroup";
import prices from "@/app/tarifs/tarifs.module.css";
import styles from "./benefits.module.css";

type Props = {params:Promise<{slug:string}>};
export const generateStaticParams = () => benefits.map(({slug})=>({slug}));
async function getOffer({params}:Props){
  const {slug}=await params;
  return benefits.find(item=>item.slug===slug) ?? notFound();
}
export async function generateMetadata(props:Props){
  const item=await getOffer(props);
  return {title:item.title,description:item.gain,alternates:{canonical:item.href},
    openGraph:{title:item.title+" | NOVALIDA",description:item.gain,url:item.href,images:[{url:item.image==="formation"?"/photos/formation.jpg":"/photos/services/"+item.image+".webp",alt:item.title}]}};
}
export default async function BenefitPage(props:Props){
  const item=await getOffer(props);
  const {questions,steps,table,faq}=missions[item.slug as keyof typeof missions];
  const contact="/contact?service="+item.slug+"#diagnostic-form";
  return <main>
    <PageHero eyebrow="Ce que vous gagnez" title={item.title} description={item.gain}
      image={item.image==="formation"?"/photos/formation.jpg":"/photos/services/"+item.image+".webp"} imageAlt=""
      breadcrumbs={[{label:item.pole.title,href:"/#"+item.pole.id},{label:item.title,href:item.href}]}
      primaryHref={contact} primaryLabel="Demander un diagnostic offert"
      whatsappMessage={"Bonjour NOVALIDA, je souhaite discuter de mes besoins en "+item.title+"."}/>
    <div className="container">
      <nav className={styles.jump} aria-label="Sur cette page">
        <a href="#priorites">Évaluer mon besoin</a><a href="#valeur">Cas pratique</a>
        <a href="#methode">Déroulement</a><a href="#questions">Questions fréquentes</a><a href="#formules">Tarifs</a>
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
        <OfferGroup i={0} title="Tarifs indicatifs en DH HT" id="formules" labels={item.labels}/>
        <div className={prices.links}>
          <Link className="button button-gold" href={contact}>Diagnostic offert · 30 min</Link>
          <Link href={item.related}>Approfondir le sujet</Link>
          {item.slug==="formation" && <Link href="/formation">Catalogue des formations</Link>}
          <Link href="/tarifs">Tous les tarifs</Link>
        </div>
      </div>
    </div>
  </main>;
}
