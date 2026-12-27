import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClipboardCheck, MessageCircle, PhoneCall, UsersRound } from "lucide-react";
import { HomeClientReferences } from "@/app/_components/HomeClientReferences";
import { WhatsAppButton } from "@/app/_components/WhatsAppButton";
import { PHONE_DISPLAY, PHONE_LINK, whatsappMessages } from "@/app/_lib/site";
import styles from "./page.module.css";

const description = "NOVALIDA accompagne les TPE et PME au Maroc pour organiser leur gestion, automatiser leurs tâches, préparer leur certification ISO et former leurs équipes.";

export const metadata: Metadata = {
  title: "Conseil en gestion, digitalisation et formation au Maroc",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "NOVALIDA Conseil & Management",
    description,
    url: "/",
    images: [{ url: "/novalida-social.jpg", width: 1200, height: 630, alt: "NOVALIDA Conseil & Management" }],
  },
};

const services = [
  {
    image: "/photos/services/digitalisation-automatisation-connectee.webp",
    imageAlt: "Outils numériques connectés et automatisation de la gestion d’entreprise",
    title: "Digitalisation & automatisation",
    text: "Des outils connectés pour simplifier vos ventes, votre stock et vos tâches répétitives.",
    example: "Un tableau de bord actualisé automatiquement.",
    links: [{ href: "/digitalisation", label: "Découvrir les solutions" }],
  },
  {
    image: "/photos/services/organisation-gestion-documents.webp",
    imagePosition: "center 35%",
    imageAlt: "Organisation des documents et gestion des dossiers de l’entreprise",
    title: "Organisation & gestion",
    text: "Des responsabilités claires et un suivi fiable de vos dossiers et de vos échéances.",
    example: "Un organigramme, des procédures et un calendrier de suivi.",
    links: [
      { href: "/gestion-organisation", label: "Organisation et pilotage" },
      { href: "/conseil-accompagnement", label: "Suivi comptable et fiscal" },
    ],
  },
  {
    image: "/photos/services/iso-9001-maroc.webp",
    imagePosition: "center 25%",
    imageAlt: "ISO 9001 et management de la qualité en entreprise",
    title: "Préparation à la certification ISO",
    text: "Un accompagnement pour préparer votre certification ISO 9001 ou ISO 45001.",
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
            <p className={styles.eyebrow}>NOVALIDA Conseil & Management · Marrakech</p>
            <h1 id="home-title">Engagés à vos côtés,<br /><span>jusqu’au bout.</span></h1>
            <p className={styles.heroLead}>Suivez vos marges, organisez le travail de vos équipes et automatisez les tâches répétitives. Nous accompagnons les TPE et PME au Maroc, du diagnostic à la mise en œuvre.</p>
            <div className={styles.heroActions}>
              <Link className={`button button-gold ${styles.button}`} href={contactHref}>Demander un diagnostic</Link>
              <Link className={styles.secondaryLink} href="/tarifs">Voir les prestations et tarifs</Link>
            </div>
          </div>
          <figure className={styles.heroVisual}>
            <div className={styles.heroPhoto}>
              <Image src="/photos/conseil.jpg" alt="Travail de conseil autour des indicateurs et de la gestion d’entreprise" fill priority sizes="(max-width: 700px) 100vw, 48vw" />
            </div>
            <figcaption><ClipboardCheck aria-hidden="true" size={16} /> Premier échange offert · 30 min</figcaption>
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
            {services.map(({ image, imageAlt, imagePosition, title, text, example, links }) => (
              <article className={styles.serviceCard} key={title}>
                <div className={styles.serviceImage}>
                  <Image src={image} alt={imageAlt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" style={{ objectPosition: imagePosition }} />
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
            <p className={styles.eyebrow}><ClipboardCheck aria-hidden="true" size={19} /> Diagnostic 180° offert</p>
            <h2 id="contact-title">Faisons le point<br /><span>sur votre entreprise.</span></h2>
            <p>Un projet à lancer ou une difficulté à résoudre ? Décrivez votre situation pour identifier vos priorités et cadrer les premières actions avec NOVALIDA.</p>
          </div>
          <div className={styles.contactActions}>
            <Link className={`button button-gold ${styles.button}`} href={contactHref}>Demander mon Diagnostic 180° offert</Link>
            <WhatsAppButton message={whatsappMessages.general} label="Échanger sur WhatsApp" className={styles.whatsapp} />
            <a className={styles.phoneLink} href={`tel:${PHONE_LINK}`}><PhoneCall aria-hidden="true" size={17} />{PHONE_DISPLAY}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
