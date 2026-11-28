import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ClipboardCheck, MessageCircle, PhoneCall, UsersRound } from "lucide-react";
import { HomeClientReferences } from "@/app/_components/HomeClientReferences";
import { WhatsAppButton } from "@/app/_components/WhatsAppButton";
import { PHONE_DISPLAY, PHONE_LINK, whatsappMessages } from "@/app/_lib/site";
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
    text: "Reliez vos outils et automatisez vos suivis pour limiter les ressaisies.",
    items: ["Intégration ERP et outils de gestion", "Automatisation des tâches et relances", "Tableaux de bord et classement numérique"],
    links: [{ href: "/digitalisation", label: "Découvrir les solutions" }],
  },
  {
    image: "/photos/services/documents.webp",
    imageAlt: "Travail sur des documents et dossiers administratifs",
    title: "Gestion administrative & comptable",
    text: "Organisez vos pièces et vos échéances, en lien avec vos interlocuteurs spécialisés.",
    items: ["Préparation des dossiers comptables", "Calendrier des échéances fiscales", "Suivi des dossiers administratifs et juridiques"],
    links: [{ href: "/conseil-accompagnement", label: "Découvrir cet accompagnement" }],
  },
  {
    image: "/photos/services/pilotage.webp",
    imageAlt: "Analyse de documents et d’indicateurs de gestion en équipe",
    title: "Organisation & pilotage",
    text: "Structurez le fonctionnement de votre entreprise et le suivi de vos décisions.",
    items: ["Organigrammes et fiches de poste", "Procédures et responsabilités", "Indicateurs et plans d’action"],
    links: [{ href: "/gestion-organisation", label: "Voir l’organisation et le pilotage" }],
  },
  {
    image: "/photos/iso.jpg",
    imagePosition: "center top",
    imageAlt: "Inspection sur le terrain avec une fiche de contrôle",
    title: "Préparation à la certification ISO",
    text: "Préparez votre entreprise à la certification ISO 9001, 14001 ou 45001.",
    items: ["Diagnostic initial et analyse des écarts", "Documentation et accompagnement des équipes", "Audit interne et préparation à l’audit"],
    links: [{ href: "/iso", label: "Découvrir l’accompagnement ISO" }],
  },
  {
    image: "/photos/formation.jpg",
    imageAlt: "Atelier de formation professionnelle avec les participants",
    title: "Formation des équipes",
    text: "Développez les compétences de vos équipes avec des ateliers adaptés à leur travail.",
    items: ["Excel, analyse de données et IA", "Gestion administrative et comptable", "ISO, qualité et sécurité au travail"],
    links: [{ href: "/formation", label: "Voir les formations" }],
  },
];

const approachSteps = [
  {
    icon: MessageCircle,
    title: "Un échange pour comprendre",
    text: "Nous identifions votre besoin et vos priorités.",
  },
  {
    icon: ClipboardCheck,
    title: "Un plan d’action adapté",
    text: "Vous connaissez les actions, les livrables et les étapes.",
  },
  {
    icon: UsersRound,
    title: "Une mise en place accompagnée",
    text: "Nous déployons la solution avec votre équipe.",
  },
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
            <figcaption><ClipboardCheck aria-hidden="true" size={16} /> Diagnostic gratuit</figcaption>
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
            <p>Des prestations concrètes pour vos outils, vos dossiers, votre organisation et vos équipes.</p>
          </div>
          <div className={styles.serviceGrid}>
            {services.map(({ image, imageAlt, imagePosition, title, text, items, links }) => (
              <article className={styles.serviceCard} key={title}>
                <div className={styles.serviceImage}>
                  <Image src={image} alt={imageAlt} fill sizes="(max-width: 700px) 100vw, 50vw" style={{ objectPosition: imagePosition }} />
                </div>
                <div className={styles.serviceBody}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <ul className={styles.serviceItems}>
                    {items.map(item => <li key={item}><Check aria-hidden="true" size={16} /><span>{item}</span></li>)}
                  </ul>
                  <div className={styles.serviceLinks}>
                    {links.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.approach} id="accompagnement" aria-labelledby="approach-title">
        <div className={`container ${styles.approachLayout}`}>
          <div className={styles.approachPhoto}>
            <Image src="/photos/pages/consultant.webp" alt="Équipe échangeant autour d’un ordinateur pendant une séance de travail" fill sizes="(max-width: 800px) 100vw, 42vw" />
          </div>
          <div className={styles.approachCopy}>
            <p className={styles.eyebrow}>Comment nous travaillons</p>
            <h2 id="approach-title">Votre projet, accompagné<br /><span>à chaque étape.</span></h2>
            <ul className={styles.approachSteps}>
              {approachSteps.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <span className={styles.approachIcon}><Icon aria-hidden="true" size={21} strokeWidth={1.6} /></span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </li>
              ))}
            </ul>
            <Link className={styles.secondaryLink} href="/a-propos/methodologie">Découvrir notre méthode</Link>
          </div>
        </div>
      </section>

      <section className={styles.clientSection} aria-label="Références clients">
        <HomeClientReferences />
      </section>

      <section className={styles.contact} aria-labelledby="contact-title">
        <div className={`container ${styles.contactLayout}`}>
          <div>
            <p className={styles.eyebrow}><ClipboardCheck aria-hidden="true" size={19} /> Diagnostic gratuit</p>
            <h2 id="contact-title">Faisons le point<br /><span>sur votre entreprise.</span></h2>
            <p>Un projet à lancer ou une difficulté à résoudre ? Décrivez votre situation pour identifier vos priorités et cadrer les premières actions avec LIDA.</p>
          </div>
          <div className={styles.contactActions}>
            <Link className={`button button-gold ${styles.button}`} href={contactHref}>Demander mon diagnostic gratuit</Link>
            <WhatsAppButton message={whatsappMessages.general} label="Échanger sur WhatsApp" className={styles.whatsapp} />
            <a className={styles.phoneLink} href={`tel:${PHONE_LINK}`}><PhoneCall aria-hidden="true" size={17} />{PHONE_DISPLAY}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
