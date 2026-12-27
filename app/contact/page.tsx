import type { Metadata } from "next";
import { PageHero } from "@/app/_components/PageHero";
import { ContactForm } from "@/app/_components/ContactForm";
import { WhatsAppButton } from "@/app/_components/WhatsAppButton";
import { CONTACT_EMAIL, whatsappMessages } from "@/app/_lib/site";

export const metadata: Metadata = {
  title: "Contact et demande de diagnostic",
  description: "Contactez NOVALIDA Conseil & Management pour un diagnostic, un devis, un accompagnement ISO, une digitalisation ou une formation.",
  alternates: { canonical: "/contact" },
  other: { email: CONTACT_EMAIL },
  openGraph: { title: "Contacter NOVALIDA Conseil & Management", description: "Diagnostic, devis, ISO, digitalisation ou formation : échangez avec NOVALIDA.", url: "/contact", images: [{ url: "/photos/pages/consultant.webp", alt: "Échange professionnel autour d’un projet" }] },
};

export default function ContactPage() {
  return (
    <main>
      <PageHero eyebrow="Contact" title="Demandez votre Diagnostic 180° offert" description="En 30 minutes, nous faisons le point sur votre priorité et les premières actions possibles. Toute étude approfondie fait ensuite l’objet d’un devis." image="/photos/pages/consultant.webp" imageAlt="Échange professionnel autour d’un projet" breadcrumbs={[{ label: "Contact", href: "/contact" }]} primaryLabel="Demander mon Diagnostic 180° offert" primaryHref="#diagnostic-form" whatsappMessage={whatsappMessages.general} showWhatsApp={false} />
      <section className="section contact-page-section" id="contact-form"><div className="container contact-page-layout"><div className="contact-choice-copy"><p className="eyebrow eyebrow-dark"><span /> Marrakech · Maroc</p><h2>Demander un Diagnostic 180° offert</h2><p className="contact-choice-lead">Complétez le formulaire pour permettre à notre équipe de comprendre votre contexte, votre priorité et le service recherché avant de vous recontacter.</p><aside className="contact-whatsapp-option"><small>Contact direct</small><h3>Besoin d’une réponse rapide ?</h3><p>WhatsApp reste disponible pour un premier échange immédiat avec NOVALIDA.</p><WhatsAppButton message={whatsappMessages.general} label="Discuter sur WhatsApp" className="button button-whatsapp" /></aside><address className="nv-office"><strong>Adil ELHADDIOUI</strong><br />Fondateur et consultant en management<br />Bureau 13, 2ᵉ étage, Atlas Center Premium<br />172 avenue Abdelkrim El Khattabi, Guéliz<br />40000 Marrakech, Maroc<br /><a href="tel:+212663667848">+212 663 667 848</a><br /><a href="mailto:contact@lidasol.com">contact@lidasol.com</a><br /><a href="mailto:novalida.consulting@gmail.com">novalida.consulting@gmail.com</a></address></div><ContactForm /></div></section>
    </main>
  );
}
