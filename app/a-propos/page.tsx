import { pageMetadata } from "@/app/_lib/metadata";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { PageHero } from "@/app/_components/PageHero";
import { CTASection } from "@/app/_components/CTASection";
import { consultantHighlights } from "@/app/_components/SiteConsultant";
import { whatsappMessages } from "@/app/_lib/site";
import styles from "./about.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Notre cabinet de conseil à Marrakech",
  description: "NOVALIDA accompagne les TPE et PME au Maroc en organisation, digitalisation, préparation ISO et formation.",
  alternates: { canonical: "/a-propos" },
  openGraph: { title: "À propos de NOVALIDA Conseil & Management", description: "Un cabinet de conseil proche du terrain et orienté résultats.", url: "/a-propos", images: [{ url: "/photos/pages/a-propos.webp", alt: "À propos de NOVALIDA Conseil & Management" }] },
});

const principles = [
  { title: "Comprendre", text: "Identifier vos priorités et les difficultés du terrain." },
  { title: "Mettre en place", text: "Construire les outils et les méthodes adaptés à votre activité." },
  { title: "Transmettre", text: "Accompagner vos équipes pour une utilisation au quotidien." },
];

export default function AboutPage() {
  return (
    <main className={styles.about}>
      <PageHero
        eyebrow="À propos de NOVALIDA"
        title="Du conseil à l’action, avec vos équipes."
        description="Basé à Guéliz, à Marrakech, NOVALIDA Conseil & Management accompagne les TPE et PME du Maroc en finance, organisation, digitalisation et formation."
        image="/photos/pages/a-propos.webp"
        imageAlt="Équipe d’entreprise au travail"
        breadcrumbs={[{ label: "À propos", href: "/a-propos" }]}
        primaryLabel="Découvrir notre méthode"
        primaryHref="/a-propos/methodologie"
        whatsappMessage={whatsappMessages.general}
        showWhatsApp={false}
      />

      <section className={styles.presentation} aria-label="Votre consultant et notre approche">
        <div className={`container ${styles.presentationLayout}`}>
          <article className={styles.profile}>
            <div className={styles.identity}>
              <Image src="/photos/pages/adel-el-haddioui.webp" alt="Adil ELHADDIOUI" width={100} height={143} sizes="100px" />
              <div>
                <p className="eyebrow eyebrow-dark">Votre consultant</p>
                <h2>Adil ELHADDIOUI</h2>
              </div>
            </div>
            <p>Professionnel de la comptabilité, de la finance, de la gestion administrative et du management, disposant de <strong>plus de 10 ans d’expérience</strong> dans la formation professionnelle.</p>
            <ul className={styles.profileHighlights}>
              {consultantHighlights.map((highlight) => (
                <li key={highlight}><Check size={18} aria-hidden="true" /><span>{highlight}</span></li>
              ))}
            </ul>
            <Link href="/a-propos/adel-el-haddioui" className={styles.profileLink}>En savoir plus sur votre consultant</Link>
          </article>

          <div className={styles.approach}>
            <p className="eyebrow eyebrow-dark">Notre engagement</p>
            <h2>Une approche simple et concrète.</h2>
            <ul className={styles.principles}>
              {principles.map(({ title, text }) => (
                <li key={title}>
                  <Check size={19} aria-hidden="true" />
                  <div><h3>{title}</h3><p>{text}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTASection title="Parlons de votre entreprise." text="Un premier échange pour identifier vos priorités." primaryLabel="Diagnostic 180° offert" primaryHref="/contact#diagnostic-form" whatsappMessage={whatsappMessages.diagnostic} />
    </main>
  );
}
