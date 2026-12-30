import { pageMetadata } from "@/app/_lib/metadata";
import { Scene } from "./_components/Scene";
import { FinanceHero } from "./_components/FinanceHero";
import { SectorList } from "./secteurs/SectorList";
import { DecisionExamples } from "./_components/DecisionExamples";
import { poles } from "@/app/_data/poles";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClipboardCheck, PhoneCall, UserRound, Layers, SlidersHorizontal, Wrench, GraduationCap, ChartNoAxesCombined } from "lucide-react";
import { HomeClientReferences } from "@/app/_components/HomeClientReferences";
import { WhatsAppButton } from "@/app/_components/WhatsAppButton";
import { SITE_URL, SITE_NAME, PHONE_DISPLAY, PHONE_LINK, whatsappMessages } from "@/app/_lib/site";
import styles from "./page.module.css";

const description = "NOVALIDA accompagne les PME à Marrakech et au Maroc en contrôle de gestion, trésorerie, digitalisation et formation. Diagnostic 180° en ligne et PDF offert.";

export const metadata: Metadata = pageMetadata({
  title: "Cabinet de conseil en gestion à Marrakech",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "NOVALIDA · Cabinet de conseil en gestion à Marrakech",
    description,
    url: "/",
    images: [{ url: "/novalida-social.jpg", width: 1200, height: 630, alt: "NOVALIDA Conseil & Management" }],
  },
});

const commitments = [
  [UserRound, "Un interlocuteur unique", "Adil suit votre dossier du premier échange à la prise en main."],
  [Layers, "Des expertises complémentaires", "Nous relions les chiffres, les outils et le travail de vos équipes."],
  [SlidersHorizontal, "Une solution sur mesure", "Vos fichiers et vos contraintes servent de point de départ."],
  [Wrench, "Une mise en pratique", "Nous testons la solution sur un dossier de votre entreprise."],
  [GraduationCap, "Des équipes autonomes", "Vos collaborateurs apprennent à mettre à jour leurs outils."],
  [ChartNoAxesCombined, "Des résultats mesurables", "Nous choisissons avec vous les indicateurs à suivre avant et après la mission."],
] as const;
const examples = [
  ["budget","BTP","Quel lot réduit la marge du chantier ?", "Une fiche par lot rapproche les achats, les engagements et le coût des travaux restants."],
  ["facturation","Digitalisation","Comment éviter de saisir trois fois une commande ?", "Une référence unique relie le devis, le bon de commande et la facture."],
  ["indicateurs","Pilotage","Quelles décisions prendre en réunion ?", "Un tableau de bord associe chaque écart à une action, un responsable et une date."],
];
const contactHref = "/diagnostic-180";

export default function Home() {
  return (
    <main className={styles.home}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
        "@context":"https://schema.org", "@type":"WebSite", "@id":SITE_URL+"/#site",
        name:"NOVALIDA",alternateName:SITE_NAME,url:SITE_URL+"/",inLanguage:"fr",
        publisher:{"@id":SITE_URL+"/#cabinet"}
      })}}/>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={`container ${styles.heroLayout}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>NOVALIDA · Conseil aux TPE et PME du Maroc</p>
            <h1 id="home-title">Maîtrisez vos marges.<br /><span>Gagnez du temps.</span></h1>
            <p className={styles.heroLead}>Notre cabinet de conseil à Marrakech accompagne les PME du Maroc en gestion de trésorerie, automatisation et formation.</p>
            <div className={styles.heroActions}>
              <Link className={`button button-gold ${styles.button}`} prefetch={false} href={contactHref}>Faire le diagnostic 180°</Link>
              <Link className={styles.secondaryLink} href="#expertises">Explorer les services</Link>
            </div>
            <p className={styles.promise}><ClipboardCheck aria-hidden="true" size={16} /> 30 questions · Bilan PDF gratuit · Sans inscription</p>
          </div>
          <FinanceHero />
        </div>
      </section>

      <HomeClientReferences />
      <section className={styles.why} id="accompagnement" aria-labelledby="why-title">
        <div className="container">
          <p className={styles.eyebrow}>Notre accompagnement</p>
          <h2 id="why-title">Pourquoi choisir NOVALIDA ?</h2>
          <ul>{commitments.map(([Icon,title,detail])=><li key={title}>
            <Icon aria-hidden="true" size={24} strokeWidth={1.6}/>
            <div><h3>{title}</h3><p>{detail}</p></div>
          </li>)}</ul>
          <Link href="/a-propos/methodologie">Découvrir notre méthode →</Link>
        </div>
      </section>
      <section className={styles.services} id="expertises" aria-labelledby="services-title">
        <div className="container">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>Nos services</p>
              <h2 id="services-title">Quelle est votre priorité&nbsp;?</h2>
            </div>
            <p><Link className={styles.priceLink} href="/contact?devis=projet#diagnostic-form">Demander un devis →</Link></p>
          </div>
          <nav className={styles.questions} aria-label="Vos questions">
            {poles.map(pole=><a key={pole.id} href={"#"+pole.id}><span>{pole.question}</span><b>{pole.title.split(" & ")[0]}</b></a>)}
          </nav>
          <div className={styles.serviceGrid}>
            {poles.map((pole,index) => (
              <article data-lift="" className={styles.serviceCard} key={pole.id} id={pole.id}>
                <div className={styles.serviceImage}>
                  <Image src={pole.id==="conseil-performance"?"/photos/conseil-accueil.webp":index===2?"/photos/formation-accueil.webp":pole.image} alt="" fill sizes="(max-width: 930px) 100vw, 33vw" />
                  <Scene place="pole" model={pole.id} label={pole.title}/>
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

      <section className={styles.cases} aria-labelledby="cases-title">
        <div className="container">
          <p className={styles.eyebrow}>Cas pratiques</p>
          <h2 id="cases-title">Exemples de missions</h2>
          <div className={styles.caseGrid}>{examples.map(([id,tag,title,text])=>
            <Link data-lift="" key={id} href={"/realisations#"+id}>
              <span>{tag}</span><h3>{title}</h3><p>{text}</p><strong>Voir le cas →</strong>
            </Link>)}</div>
          <Link href="/realisations">Tous les exemples de missions →</Link>
        </div>
      </section>
      <section className={styles.founder} aria-labelledby="founder-title">
        <div className="container">
          <Image src="/photos/pages/adel-el-haddioui.webp" alt="Adil Elhaddioui" width={340} height={410} />
          <div>
            <p className={styles.eyebrow}>Votre interlocuteur</p>
            <h2 id="founder-title">Adil ELHADDIOUI</h2>
            <strong>Fondateur et consultant en management</strong>
            <p>Directeur administratif et financier de métier, Adil accompagne les dirigeants de PME dans le suivi de leurs marges et de leur trésorerie. Il forme aussi les équipes à utiliser les outils mis en place.</p>
            <Link href="/a-propos/adel-el-haddioui">Découvrir son parcours →</Link>
            <Link className="button button-gold" href="/contact?rdv=adil#diagnostic-form">Proposer un rendez-vous à Adil</Link>
          </div>
        </div>
      </section>

      <section className={styles.contact} aria-labelledby="contact-title">
        <div className={`container ${styles.contactLayout}`}>
          <div>
            <p className={styles.eyebrow}><ClipboardCheck aria-hidden="true" size={19} /> Diagnostic 180° offert</p>
            <h2 id="contact-title">Faisons le point<br /><span>sur votre entreprise.</span></h2>
            <p>Un client paie en retard ? Vos devis laissent trop peu de marge ? Décrivez votre situation. Nous vous recontactons pour convenir d’un échange de 30 minutes.</p>
          </div>
          <div className={styles.contactActions}>
            <Link className={`button button-gold ${styles.button}`} href="/contact#diagnostic-form">Demander un échange de 30 min</Link>
            <WhatsAppButton message={whatsappMessages.general} label="Échanger sur WhatsApp" className={styles.whatsapp} />
            <a className={styles.phoneLink} href={`tel:${PHONE_LINK}`}><PhoneCall aria-hidden="true" size={17} />{PHONE_DISPLAY}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
