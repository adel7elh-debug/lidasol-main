import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, Laptop2, MapPin } from "lucide-react";
import { HomeClientReferences } from "@/app/_components/HomeClientReferences";
import { WhatsAppButton } from "@/app/_components/WhatsAppButton";
import { whatsappMessages } from "@/app/_lib/site";
import styles from "./page.module.css";

const description = "LIDA accompagne les TPE et PME au Maroc pour organiser leur gestion, automatiser leurs tâches, préparer leur certification ISO et former leurs équipes.";

export const metadata: Metadata = {
  title: "Digitalisation, gestion, ISO et formation au Maroc",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "LIDA Solutions & Consulting",
    description,
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "LIDA Solutions & Consulting" }],
  },
};

const services = [
  {
    image: "/photos/services/digitalisation.webp",
    imageAlt: "Équipe travaillant sur des outils numériques en entreprise",
    title: "Digitalisation & automatisation",
    text: "Des outils connectés pour simplifier vos ventes, votre stock et vos tâches répétitives.",
    example: "Un tableau de bord actualisé automatiquement.",
    links: [{ href: "/digitalisation", label: "Découvrir les solutions" }],
  },
  {
    image: "/photos/services/pilotage.webp",
    imageAlt: "Analyse de documents et d’indicateurs de gestion en équipe",
    title: "Organisation & gestion",
    text: "Des responsabilités claires et un suivi fiable de vos dossiers et de vos échéances.",
    example: "Un organigramme, des procédures et un calendrier de suivi.",
    links: [
      { href: "/gestion-organisation", label: "Organisation et pilotage" },
      { href: "/conseil-accompagnement", label: "Suivi comptable et fiscal" },
    ],
  },
  {
    image: "/photos/iso.jpg",
    imageAlt: "Inspection sur le terrain avec une fiche de contrôle",
    title: "Préparation à la certification ISO",
    text: "Un accompagnement pour préparer votre certification ISO 9001, 14001 ou 45001.",
    example: "Un diagnostic, un plan d’action et un audit interne.",
    links: [{ href: "/iso", label: "Découvrir l’accompagnement" }],
  },
  {
    image: "/photos/formation.jpg",
    imageAlt: "Atelier de formation professionnelle avec les participants",
    title: "Formation des équipes",
    text: "Des ateliers pratiques pour développer les compétences utiles au quotidien.",
    example: "Excel, IA appliquée, gestion administrative et ISO.",
    links: [{ href: "/formation", label: "Explorer les formations" }],
  },
];

const commercialExample = [
  { document: "Devis D-024", status: "À valider", action: "Relancer le client" },
  { document: "Commande C-018", status: "Confirmée", action: "Préparer la livraison" },
  { document: "Facture F-012", status: "À régler", action: "Suivre l’échéance" },
];

const contactHref = "/contact#diagnostic-form";

export default function Home() {
  return (
    <main className={styles.home}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={`container ${styles.heroLayout}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Conseil aux TPE & PME · Maroc</p>
            <h1 id="home-title">Une gestion claire.<br />Une entreprise<br /><span>qui avance.</span></h1>
            <p className={styles.heroLead}>Organisation, digitalisation, certification ISO et formation. LIDA vous accompagne du diagnostic à la mise en place.</p>
            <div className={styles.heroActions}>
              <Link className={`button button-gold ${styles.button}`} href={contactHref}>Parler de mon projet</Link>
              <a className={styles.secondaryLink} href="#expertises">Découvrir nos services</a>
            </div>
          </div>
          <figure className={styles.heroVisual}>
            <div className={styles.heroPhoto}>
              <Image src="/photos/conseil.jpg" alt="Travail de conseil autour des indicateurs et de la gestion d’entreprise" fill priority sizes="(max-width: 700px) 100vw, 48vw" />
            </div>
            <figcaption><MapPin aria-hidden="true" size={16} /> Marrakech · Accompagnement au Maroc</figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.services} id="expertises" aria-labelledby="services-title">
        <div className="container">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>Nos services</p>
              <h2 id="services-title">Des solutions concrètes<br />pour votre entreprise.</h2>
            </div>
            <p>Choisissez votre besoin.<br />Découvrez comment nous pouvons vous accompagner.</p>
          </div>
          <div className={styles.serviceGrid}>
            {services.map(({ image, imageAlt, title, text, example, links }) => (
              <article className={styles.serviceCard} key={title}>
                <div className={styles.serviceImage}>
                  <Image src={image} alt={imageAlt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" />
                </div>
                <div className={styles.serviceBody}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <div className={styles.serviceExample}><span>En pratique</span><p>{example}</p></div>
                  <div className={styles.serviceLinks}>
                    {links.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.example} aria-labelledby="example-title">
        <div className={`container ${styles.exampleLayout}`}>
          <div className={styles.exampleCopy}>
            <p className={styles.eyebrow}>Exemple de mission</p>
            <h2 id="example-title">Du devis à la facture,<br /><span>retrouvez le fil.</span></h2>
            <p>Vos informations sont réparties entre plusieurs fichiers ? Nous définissons un circuit commun pour suivre chaque dossier et sa prochaine action.</p>
            <ul className={styles.deliverables}>
              {["Cartographie des étapes", "Cahier des besoins", "Scénarios de test"].map(item => <li key={item}><Check aria-hidden="true" size={16} />{item}</li>)}
            </ul>
            <Link className={styles.secondaryLink} href="/realisations">Voir les exemples de missions</Link>
          </div>
          <div className={styles.examplePanel}>
            <div className={styles.panelHeading}>
              <div><span className={styles.panelIcon}><Laptop2 aria-hidden="true" size={20} /></span><h3>Suivi commercial</h3></div>
              <span>Exemple illustratif</span>
            </div>
            <div className={styles.exampleTableWrap}>
              <table className={styles.exampleTable}>
                <caption className={styles.srOnly}>Exemple de centralisation de trois dossiers commerciaux et de leur prochaine action</caption>
                <thead><tr><th scope="col">Dossier</th><th scope="col">État</th><th scope="col">Prochaine action</th></tr></thead>
                <tbody>
                  {commercialExample.map(({ document, status, action }) => (
                    <tr key={document}><th scope="row">{document}</th><td><span className={styles.documentStatus}>{status}</span></td><td>{action}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={styles.panelFooter}><Check aria-hidden="true" size={16} /> Un point de suivi pour chaque dossier.</p>
          </div>
        </div>
      </section>

      <section className={styles.clientSection} aria-label="Références clients">
        <HomeClientReferences />
      </section>

      <section className={styles.contact} aria-labelledby="contact-title">
        <div className={`container ${styles.contactLayout}`}>
          <div>
            <p className={styles.eyebrow}>Parlons de votre projet</p>
            <h2 id="contact-title">La prochaine étape<br />commence par un échange.</h2>
            <p>Présentez-nous votre besoin. Nous vous aidons à définir les premières actions.</p>
          </div>
          <div className={styles.contactActions}>
            <Link className={`button button-blue ${styles.button}`} href={contactHref}>Parler de mon projet</Link>
            <WhatsAppButton message={whatsappMessages.general} label="Échanger sur WhatsApp" className={styles.whatsapp} />
          </div>
        </div>
      </section>
    </main>
  );
}
