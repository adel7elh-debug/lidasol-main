import { pageMetadata } from "@/app/_lib/metadata";
import { sectors } from "../_data/sectors";
import offers from "../tarifs/offres.json";
import { poles } from "@/app/_data/poles";
import type { Metadata } from "next";
import { PageHero } from "@/app/_components/PageHero";
import { ContactForm } from "@/app/_components/ContactForm";
import { WhatsAppButton } from "@/app/_components/WhatsAppButton";
import { CONTACT_EMAIL, whatsappMessages } from "@/app/_lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact et rendez-vous à Marrakech",
  description: "Contactez NOVALIDA à Guéliz, Marrakech. Demandez un devis ou proposez un créneau pour un premier échange de 30 minutes avec Adil Elhaddioui.",
  alternates: { canonical: "/contact" },
  other: { email: CONTACT_EMAIL },
  openGraph: { title: "Contacter NOVALIDA Conseil & Management", description: "Diagnostic, devis, ISO, digitalisation ou formation : échangez avec NOVALIDA.", url: "/contact", images: [{ url: "/photos/pages/consultant.webp", alt: "Échange professionnel autour d’un projet" }] },
});

export default async function ContactPage({searchParams}:{searchParams:Promise<{service?:string;devis?:string;rdv?:string}>}) {
  const {service,devis,rdv}=await searchParams;
  const topic=sectors.find(s=>s.slug===devis)?.name || poles.find(p=>p.id===devis)?.title || offers.find((_,i)=>devis==="offre-"+i)?.label;
  const selected = devis ? "Devis – "+(topic || "Projet sur mesure") : poles.flatMap(p=>p.objectives.map(([,href],i)=>({href,title:p.menu[i]})))
    .find(item=>item.href==="/prestations/"+service)?.title;
  return (
    <main>
      <PageHero eyebrow="Contact" title={devis?"Demander un devis":"Quel problème souhaitez-vous résoudre ?"} description={devis?"Précisez votre besoin, le périmètre et votre échéance. Nous vous recontactons pour préparer une proposition personnalisée.":"En 30 minutes, identifiez une priorité et une première action à mener. Cet échange est offert, sans engagement. Une étude approfondie fait l’objet d’un devis séparé."} image="/photos/pages/consultant.webp" imageAlt="Échange professionnel autour d’un projet" breadcrumbs={[{ label: "Contact", href: "/contact" }]} primaryLabel={devis?"Décrire mon projet":"Demander mon Diagnostic 180° offert"} primaryHref="#diagnostic-form" whatsappMessage={whatsappMessages.general} showWhatsApp={false} />
      <section className="section contact-page-section" id="contact-form"><div className="container contact-page-layout"><div className="contact-choice-copy"><p className="eyebrow eyebrow-dark"><span /> Marrakech · Maroc</p><h2>Après votre demande</h2><p className="contact-choice-lead">Si vous proposez un créneau, nous vous recontactons pour le confirmer. Sinon, nous convenons ensemble d’une date. Pour préparer cet échange, choisissez un exemple concret à examiner avec Adil Elhaddioui.</p><aside className="contact-whatsapp-option"><small>Contact direct</small><h3>Vous préférez WhatsApp ?</h3><p>Indiquez votre activité et la difficulté que vous rencontrez.</p><WhatsAppButton message={whatsappMessages.general} label="Discuter sur WhatsApp" className="button button-whatsapp" /></aside><address className="nv-office"><strong>Adil ELHADDIOUI</strong><br />Fondateur et consultant en management<br />Bureau 13, 2ᵉ étage, Atlas Center Premium<br />172 avenue Abdelkrim El Khattabi, Guéliz<br />40000 Marrakech, Maroc<br /><a href="tel:+212663667848">+212 663 667 848</a><br /><a href="mailto:contact@lidasol.com">contact@lidasol.com</a><br /><a href="mailto:novalida.consulting@gmail.com">novalida.consulting@gmail.com</a></address></div><ContactForm key={selected||rdv} selected={selected} appointment={!devis&&rdv==="adil"} /></div></section>
    </main>
  );
}
