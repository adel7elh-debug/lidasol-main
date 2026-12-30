import { guides } from "../../_data/guides";
import { pageMetadata } from "@/app/_lib/metadata";
import { ServiceSchema } from "@/app/_components/ServiceSchema";
import { Scene } from "../../_components/Scene";
import Link from "next/link";
import {notFound} from "next/navigation";
import {PageHero} from "../../_components/PageHero";
import {sectors} from "../../_data/sectors";
import {benefits} from "../../_data/benefits";
import css from "../sector.module.css";
type Props={params:Promise<{slug:string}>};
export const generateStaticParams=()=>sectors.map(({slug})=>({slug}));
async function load({params}:Props){
 const {slug}=await params;
 return sectors.find(s=>s.slug===slug)??notFound();
}
export async function generateMetadata(props:Props){
 const s=await load(props),title=s.name+" au Maroc | Conseil en gestion",url="/secteurs/"+s.slug;
 return pageMetadata({title,description:s.intro,alternates:{canonical:url},openGraph:{title,url,description:s.intro,images:[{url:s.image,alt:s.alt}]}});
}
export default async function Page(props:Props){
 const s=await load(props),href="/contact?devis="+s.slug+"#diagnostic-form";
 const guide=guides.find(g=>g.sector===s.slug);
 return <main>
  <ServiceSchema name={"Conseil en gestion · "+s.name} description={s.intro} image={s.image} path={"/secteurs/"+s.slug}/>
  <PageHero artwork={<Scene place="hero" model={s.slug} label={s.name}/>} eyebrow={s.name+" · Maroc"} title={s.title} description={s.intro} image={s.image} imageAlt={s.alt}
   breadcrumbs={[{label:"Secteurs",href:"/secteurs"},{label:s.name,href:"/secteurs/"+s.slug}]}
   primaryLabel="Demander un devis" primaryHref={href} whatsappMessage={"Bonjour NOVALIDA, je souhaite un devis pour mon activité dans le secteur « "+s.name+" »."}/>
  <section className={css.block}><div className="container">
   <h2>{s.need}</h2>
   <div className={css.grid}>{s.steps.map((step,i)=><article key={step}><small>0{i+1} · {["Structurer","Piloter","Développer"][i]}</small><p>{step}</p></article>)}</div>
   <div className={css.result}><div><h2>Exemple de mission</h2><p>{s.result}</p></div>
   <div><h3>Indicateurs à suivre</h3><ul>{s.kpis.map(k=><li key={k}>{k}</li>)}</ul></div></div>
   {guide && <p style={{marginBottom:36}}><small>Guide et simulateur</small><br/>
     <Link prefetch={false} href={"/blog/"+guide.slug} className="text-link text-link-blue">{guide.title} →</Link>
   </p>}
   <h2>Prestations adaptées</h2>
   <div className={css.grid}>{s.links.map(slug=>{const b=benefits.find(v=>v.slug===slug)!;return <Link key={slug} href={b.href}>{b.title} →</Link>})}</div>
   <Link className="button button-gold" href={href}>Demander un devis</Link>
  </div></section>
 </main>
}
