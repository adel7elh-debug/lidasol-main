import { pageMetadata } from "@/app/_lib/metadata";
import { ServiceSchema } from "@/app/_components/ServiceSchema";
import Link from "next/link";
import { notFound } from "next/navigation";
import { families } from "@/app/_data/catalogue";
import { PageHero } from "@/app/_components/PageHero";
import { OfferGroup } from "@/app/tarifs/OfferGroup";
import styles from "@/app/tarifs/tarifs.module.css";

type Props = { params: Promise<{slug:string}> };
export const generateStaticParams = () => families.map(({slug})=>({slug}));

async function getFamily({params}: Props) {
  const {slug} = await params;
  return families.find(item=>item.slug===slug) ?? notFound();
}

export async function generateMetadata(props:Props) {
  const item = await getFamily(props);
  const title=item.title+" au Maroc";
  return pageMetadata({title,description:item.text,alternates:{canonical:item.href},
    openGraph:{title,description:item.text,url:item.href,images:[{url:item.image,alt:item.title}]}});

}

export default async function FamilyPage(props:Props) {
  const item = await getFamily(props);
  return <main>
    <ServiceSchema name={item.title} description={item.text} path={item.href} image={item.image}/>
    <PageHero eyebrow="Nos services" title={item.title} description={item.text}
      image={item.image} imageAlt="" breadcrumbs={[{label:"Services",href:"/#expertises"},{label:item.title,href:item.href}]}
      primaryHref="#formules" primaryLabel="Demander un devis"
      whatsappMessage={"Bonjour NOVALIDA, je souhaite en savoir plus sur votre offre « "+item.title+" »."}/>
    <div className={styles.prices+" container"}>
      <section>
        <h2>Exemple de mission</h2>
        <p>{item.example}</p>
        {item.related.length>0 && <nav className={styles.links}>{item.related.map(link=><Link key={link.href} href={link.href}>{link.label}</Link>)}</nav>}
      </section>
      <OfferGroup i={item.page-2} title="Choisissez votre prestation" id="formules"/>
      <div className={styles.links}>
        <Link className="button button-gold" href="/contact#diagnostic-form">Demander un diagnostic offert</Link>
        <Link href="/#expertises">Tous les services</Link>
        <Link href="/secteurs">Nos secteurs</Link>
      </div>
    </div>
  </main>;
}
