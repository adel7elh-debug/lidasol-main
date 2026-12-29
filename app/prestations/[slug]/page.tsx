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
    openGraph:{title:item.title,description:item.gain,url:item.href}};
}
export default async function BenefitPage(props:Props){
  const item=await getOffer(props);
  return <main>
    <PageHero eyebrow="Ce que vous gagnez" title={item.title} description={item.gain}
      image={item.image==="formation"?"/photos/formation.jpg":"/photos/services/"+item.image+".webp"} imageAlt=""
      breadcrumbs={[{label:item.pole.title,href:"/#"+item.pole.id},{label:item.title,href:item.href}]}
      primaryHref="#valeur" primaryLabel="Voir un exemple concret"
      whatsappMessage={"Bonjour NOVALIDA, je souhaite discuter de mes besoins en "+item.title+"."}/>
    <div className="container">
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
      <div className={prices.prices}>
        <p>Les livrables dépendent de la formule choisie. Nous précisons leur contenu dans le devis.</p>
        <OfferGroup i={0} title="Tarifs indicatifs en DH HT" id="formules" labels={item.labels}/>
        <div className={prices.links}>
          <Link className="button button-gold" href="/contact#diagnostic-form">Diagnostic offert · 30 min</Link>
          <Link href={item.related}>Approfondir le sujet</Link>
          {item.slug==="formation" && <Link href="/formation">Catalogue des formations</Link>}
          <Link href="/tarifs">Tous les tarifs</Link>
        </div>
      </div>
    </div>
  </main>;
}
