import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GraduationCap, Laptop2, Network, ShieldCheck } from "lucide-react";
import { CTASection } from "@/app/_components/CTASection";
import { WhatsAppButton } from "@/app/_components/WhatsAppButton";
import { whatsappMessages } from "@/app/_lib/site";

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
    icon: Laptop2,
    title: "Digitalisation & automatisation",
    text: "Simplifiez le suivi de vos ventes, de votre stock et de vos dossiers.",
    example: "Un tableau de bord des ventes qui se met à jour automatiquement.",
    links: [{ href: "/digitalisation", label: "Voir les solutions de digitalisation" }],
  },
  {
    icon: Network,
    title: "Organisation & gestion d’entreprise",
    text: "Clarifiez les responsabilités et suivez vos dossiers et vos échéances.",
    example: "Un organigramme, des procédures et un calendrier de suivi administratif, comptable et fiscal.",
    links: [
      { href: "/gestion-organisation", label: "Processus et indicateurs" },
      { href: "/conseil-accompagnement", label: "Suivi comptable et fiscal" },
    ],
  },
  {
    icon: ShieldCheck,
    title: "Préparation à la certification ISO",
    text: "Préparez votre entreprise aux audits ISO 9001, 14001 ou 45001.",
    example: "Un diagnostic des écarts, un plan d’action et un audit interne.",
    links: [{ href: "/iso", label: "Voir l’accompagnement ISO" }],
  },
  {
    icon: GraduationCap,
    title: "Formation des équipes",
    text: "Formez vos équipes à partir de leurs tâches et outils du quotidien.",
    example: "Un atelier Excel, IA appliquée, gestion administrative ou ISO.",
    links: [{ href: "/formation", label: "Voir les formations" }],
  },
];

const contactHref = "/contact#diagnostic-form";

export default function Home() {
  return (
    <main>
      <section className="home-hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="container home-hero-layout">
          <div className="home-hero-copy">
            <h1>Organisez votre entreprise, <em>automatisez votre gestion</em> et préparez votre certification ISO.</h1>
            <p className="hero-lead">LIDA accompagne les TPE et PME au Maroc pour structurer leur gestion, mettre en place des outils adaptés et former leurs équipes.</p>
            <div className="hero-actions">
              <Link className="button button-gold" href={contactHref}>Parler de mon projet</Link>
              <WhatsAppButton message={whatsappMessages.general} label="WhatsApp" />
            </div>
          </div>
          <div className="home-hero-visual">
            <Image src="/photos/conseil.jpg" alt="Accompagnement d’une entreprise par LIDA" fill priority sizes="(max-width: 900px) 100vw, 46vw" />
          </div>
        </div>
      </section>

      <section className="section light-section home-services" id="expertises">
        <div className="container">
          <div className="section-heading"><h2>Nos services</h2></div>
          <div className="home-expertise-grid">
            {services.map(({ icon: Icon, title, text, example, links }) => (
              <article key={title}>
                <div className="expertise-card-body">
                  <span className="expertise-icon"><Icon aria-hidden="true" size={23} /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <p><strong>Exemple.</strong> {example}</p>
                  <div className="home-service-links">
                    {links.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-example">
        <div className="container split-copy">
          <div>
            <p className="eyebrow eyebrow-dark"><span /> Exemple de mission</p>
            <h2>Simplifier le passage du devis à la facture</h2>
          </div>
          <div>
            <p>Dans cet exemple, une PME ressaisit les mêmes données dans trois outils. LIDA définit le circuit entre devis, commandes et factures, puis livre une cartographie des étapes, un cahier des besoins et des scénarios de test.</p>
            <Link className="text-link text-link-blue" href="/realisations">Voir les exemples de missions</Link>
          </div>
        </div>
      </section>

      <CTASection
        title="Vous avez un projet ou un problème de gestion à résoudre ?"
        text="Un premier échange pour comprendre votre besoin et identifier les premières actions."
        primaryLabel="Parler de mon projet"
        primaryHref={contactHref}
        whatsappMessage={whatsappMessages.general}
      />
    </main>
  );
}
