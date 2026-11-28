import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ClipboardCheck, MessageCircle, PhoneCall, UsersRound } from "lucide-react";
import { HomeClientReferences } from "@/app/_components/HomeClientReferences";
import { WhatsAppButton } from "@/app/_components/WhatsAppButton";
import { PHONE_DISPLAY, PHONE_LINK, SERVICE_NAVIGATION, whatsappMessages } from "@/app/_lib/site";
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

const serviceContent = {
  "/gestion-organisation": {
    image: "/photos/services/pilotage.webp",
    imageAlt: "Analyse de documents et d’indicateurs de gestion en équipe",
    imagePosition: "center",
    text: "Définir les rôles, les procédures et les indicateurs qui structurent votre entreprise.",
    items: ["Organigrammes et responsabilités", "Procédures et circuits de validation", "Définition des indicateurs et objectifs"],
  },
  "/conseil-accompagnement": {
    image: "/photos/services/documents.webp",
    imageAlt: "Travail sur des documents et dossiers administratifs",
    imagePosition: "center",
    text: "Centraliser vos pièces et préparer vos dossiers administratifs, comptables et fiscaux.",
    items: ["Organisation des pièces comptables", "Préparation des échéances fiscales", "Classement et suivi des contrats"],
  },
  "/digitalisation": {
    image: "/photos/services/digitalisation.webp",
    imageAlt: "Équipe travaillant sur des outils numériques en entreprise",
    imagePosition: "center",
    text: "Configurer les outils et automatiser les suivis de votre gestion quotidienne.",
    items: ["Paramétrage et intégration des outils", "Automatisation des données et relances", "Tableaux de bord actualisés"],
  },
  "/iso": {
    image: "/photos/iso.jpg",
    imageAlt: "Inspection sur le terrain avec une fiche de contrôle",
    imagePosition: "center top",
    text: "Construire votre système de management et préparer l’audit de certification.",
    items: ["ISO 9001, ISO 14001 et ISO 45001", "Diagnostic et documentation du système", "Audit interne et préparation à la certification"],
  },
  "/formation": {
    image: "/photos/formation.jpg",
    imageAlt: "Atelier de formation professionnelle avec les participants",
    imagePosition: "center",
    text: "Transmettre les compétences utiles pour appliquer vos méthodes et utiliser vos outils.",
    items: ["Excel, analyse de données et IA", "Gestion administrative et comptable", "ISO et méthodes de management"],
  },
};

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
          </div>
          <div className={styles.serviceGrid}>
            {SERVICE_NAVIGATION.map(({ title, href }) => {
              const { image, imageAlt, imagePosition, text, items } = serviceContent[href];
              return (
                <article className={styles.serviceCard} key={href}>
                  <div className={styles.serviceImage}>
                    <Image src={image} alt={imageAlt} fill sizes="(max-width: 800px) 100vw, 240px" style={{ objectPosition: imagePosition }} />
                  </div>
                  <div className={styles.serviceBody}>
                    <div className={styles.serviceSummary}>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                    <ul className={styles.serviceItems}>
                      {items.map(item => <li key={item}><Check aria-hidden="true" size={16} /><span>{item}</span></li>)}
                    </ul>
                    <Link className={styles.serviceLink} href={href} aria-label={`Voir la prestation ${title}`}>Voir la prestation</Link>
                  </div>
                </article>
              );
            })}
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
