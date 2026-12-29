import { SectorList } from "./secteurs/SectorList";
import { DecisionExamples } from "./_components/DecisionExamples";
import { poles } from "@/app/_data/poles";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClipboardCheck, MessageCircle, PhoneCall, UsersRound } from "lucide-react";
import { HomeClientReferences } from "@/app/_components/HomeClientReferences";
import { WhatsAppButton } from "@/app/_components/WhatsAppButton";
import { PHONE_DISPLAY, PHONE_LINK, whatsappMessages } from "@/app/_lib/site";
import styles from "./page.module.css";

const description = "Cabinet de conseil à Marrakech pour les TPE et PME du Maroc. Pilotage des marges, trésorerie, automatisation Excel et formation. Diagnostic de 30 minutes offert.";

export const metadata: Metadata = {
  title: "Conseil en gestion pour TPE et PME au Maroc",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "NOVALIDA Conseil & Management",
    description,
    url: "/",
    images: [{ url: "/novalida-social.jpg", width: 1200, height: 630, alt: "NOVALIDA Conseil & Management" }],
  },
};

const approachSteps = [
  {
    icon: MessageCircle,
    title: "30 minutes pour choisir une priorité",
    text: "Vous décrivez un blocage. Ensemble, nous identifions une première action à tester, sans engagement.",
  },
  {
    icon: ClipboardCheck,
    title: "Un devis avant de démarrer",
    text: "Si vous souhaitez aller plus loin, nous précisons les livrables, le calendrier et le prix de la mission.",
  },
  {
    icon: UsersRound,
    title: "Une prise en main avec votre équipe",
    text: "Nous testons la solution sur un dossier de votre entreprise et vérifions que vos collaborateurs savent la réutiliser.",
  },
];

const contactHref = "/contact#diagnostic-form";

export default function Home() {
  return (
    <main className={styles.home}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={`container ${styles.heroLayout}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>NOVALIDA · Conseil aux TPE et PME du Maroc</p>
            <h1 id="home-title">Maîtrisez vos marges.<br /><span>Gagnez du temps.</span></h1>
            <p className={styles.heroLead}>Depuis Marrakech, nous aidons les dirigeants à suivre leur trésorerie, à automatiser les tâches répétitives et à former leurs équipes sur leurs propres outils.</p>
            <div className={styles.heroActions}>
              <Link className={`button button-gold ${styles.button}`} href={contactHref}>Demander un diagnostic offert</Link>
              <Link className={styles.secondaryLink} href="#expertises">Explorer les services</Link>
            </div>
          </div>
          <figure className={styles.heroVisual}>
            <div className={styles.heroPhoto}>
              <Image src="/photos/conseil.jpg" alt="Travail de conseil autour des indicateurs et de la gestion d’entreprise" fill priority sizes="(max-width: 700px) 100vw, 48vw" />
            </div>
            <figcaption><ClipboardCheck aria-hidden="true" size={16} /> 30 minutes offertes · Sans engagement</figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.services} id="expertises" aria-labelledby="services-title">
        <div className="container">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>Nos services</p>
              <h2 id="services-title">Quelle est votre priorité ?</h2>
            </div>
            <p><Link className={styles.priceLink} href="/contact?devis=projet#diagnostic-form">Demander un devis →</Link></p>
          </div>
          <nav className={styles.questions} aria-label="Vos questions">
            {poles.map(pole=><a key={pole.id} href={"#"+pole.id}>{pole.question}</a>)}
          </nav>
          <div className={styles.serviceGrid}>
            {poles.map((pole,index) => (
              <article className={styles.serviceCard} key={pole.id} id={pole.id}>
                <div className={styles.serviceImage}>
                  <Image src={pole.image} alt="" fill sizes="(max-width: 930px) 100vw, 33vw" />
                  <span>Pôle 0{index+1}</span>
                </div>
                <div className={styles.serviceBody}>
                  <h3>{pole.title}</h3>
                  <p>{pole.text}</p>
                  <ol className={styles.objectives}>
                    {pole.objectives.map(([label, href])=><li key={label}><Link href={href}>{label}</Link></li>)}
                  </ol>
                  <div className={styles.serviceLinks}>
                    <Link href={"/contact?devis="+pole.id+"#diagnostic-form"}>Demander un devis →</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SectorList />
      <DecisionExamples />

      <section className={styles.approach} id="accompagnement" aria-labelledby="approach-title">
        <div className={`container ${styles.approachLayout}`}>
          <div className={styles.approachPhoto}>
            <Image src="/photos/pages/consultant.webp" alt="Équipe échangeant autour d’un ordinateur pendant une séance de travail" fill sizes="(max-width: 800px) 100vw, 42vw" />
          </div>
          <div className={styles.approachCopy}>
            <p className={styles.eyebrow}>Comment nous travaillons</p>
            <h2 id="approach-title">Engagés à vos côtés,<br /><span>jusqu’au bout.</span></h2>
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
            <p>Un client paie en retard ? Vos devis laissent trop peu de marge ? Décrivez votre situation. Nous vous recontactons pour convenir d’un échange de 30 minutes.</p>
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
