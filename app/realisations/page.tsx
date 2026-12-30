import { pageMetadata } from "@/app/_lib/metadata";
import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/app/_components/PageHero";
import { CTASection } from "@/app/_components/CTASection";
import { SHOW_REALISATIONS, whatsappMessages } from "@/app/_lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Exemples de missions pour les PME",
  description: "Exemples représentatifs de missions NOVALIDA en organisation, digitalisation, pilotage et ISO, sans client ni résultat inventé.",
  alternates: { canonical: "/realisations" },
  robots: { index: SHOW_REALISATIONS, follow: true },
  openGraph: {
    title: "Exemples de missions NOVALIDA",
    description: "Des situations représentatives avec problème, intervention, livrables et résultat attendu.",
    url: "/realisations",
    images: [{ url: "/photos/pages/realisations.webp", alt: "Exemples de missions NOVALIDA" }],
  },
});

const missionExamples = [
  {
    id:"budget",href:"/secteurs/btp",area:"BTP · Suivi des coûts",
    title:"Estimer la marge à la livraison du chantier",
    context:"Sur un lot vendu 500 000 DH HT, le budget prévu est de 400 000 DH HT.",
    problem:"Les dépenses enregistrées ne tiennent pas compte des commandes passées ni des travaux restants.",
    intervention:"Distinguer 250 000 DH déjà consommés, 90 000 DH de commandes non livrées et 85 000 DH restant à engager, sans compter deux fois la même dépense.",
    deliverables:["Fiche de coût par lot","Suivi des engagements","Prévision de marge à terminaison"],
    result:"Dans cette simulation, le coût atteint 425 000 DH. La marge prévisionnelle passe de 100 000 à 75 000 DH, soit de 20 % à 15 % du prix de vente HT.",
  },
  {
    id:"maintenance",href:"/secteurs/maintenance-industrielle",area:"Maintenance · Facturation",
    title:"Relier les interventions aux encaissements",
    context:"Une entreprise intervient sur plusieurs sites. Les rapports du terrain arrivent à des dates différentes.",
    problem:"Le service facturation ne sait pas quels travaux ont été validés par le client.",
    intervention:"Associer chaque intervention à sa commande, à la preuve de réception et à sa facture. Séparer les travaux terminés des travaux en attente.",
    deliverables:["Registre des interventions","Liste des validations à obtenir","Échéancier de règlement"],
    result:"Le responsable distingue les prestations à facturer des dossiers à compléter et identifie la prochaine relance.",
  },
  {
    id:"facturation", href:"/prestations/automatisation",
    area: "Digitalisation · Flux commerciaux",
    title: "Supprimer les ressaisies entre devis, commandes et factures",
    context: "Une PME commerciale utilise un outil de devis, un fichier de commandes et un suivi séparé pour la facturation.",
    problem: "Les mêmes données sont saisies plusieurs fois, les statuts diffèrent selon les fichiers et les validations ne sont pas tracées.",
    intervention: "Cartographier le flux réel, définir les données de référence, formaliser les besoins d’intégration et tester le processus cible avant déploiement.",
    deliverables: ["Cartographie du flux", "Cahier des besoins", "Scénarios et plan de tests"],
    result: "Un circuit cible partagé, prêt à guider le paramétrage d’un ERP ou d’une automatisation sans promettre un gain chiffré avant mesure.",
  },
  {
    id:"collecte", href:"/prestations/gestion-comptable-fiscale-sociale",
    area: "Conseil · Organisation comptable",
    title: "Préparer un dossier mensuel complet avant l’échéance",
    context: "Une petite entreprise reçoit factures et justificatifs par email, WhatsApp et papier auprès de plusieurs responsables.",
    problem: "Les pièces manquantes sont découvertes tard et les anomalies restent réparties entre messages, dossiers et tableaux personnels.",
    intervention: "Définir un cycle de collecte, un responsable par famille de pièces, des contrôles simples et un point de suivi avant transmission.",
    deliverables: ["Plan de classement", "Checklist mensuelle", "Tableau des pièces manquantes"],
    result: "Une visibilité commune sur les documents reçus, à corriger et à transmettre au professionnel comptable habilité.",
  },
  {
    id:"indicateurs", href:"/prestations/excel-tableaux-de-bord",
    area: "Pilotage · Processus et KPI",
    title: "Faire d’une réunion mensuelle un véritable point de décision",
    context: "Une équipe de direction consulte de nombreux indicateurs sans partager leurs formules, leurs seuils ni leur responsable.",
    problem: "Les échanges commentent les chiffres mais les décisions, propriétaires et dates de suivi restent rarement formalisés.",
    intervention: "Sélectionner les KPI utiles, documenter leurs règles de calcul et installer une trame de revue qui relie chaque écart à une décision.",
    deliverables: ["Fiches KPI", "Tableau de bord", "Registre des décisions et actions"],
    result: "Des indicateurs définis de la même manière et un rituel de pilotage où les actions sont attribuées puis revues.",
  },
  {
    id:"iso", href:"/iso",
    area: "ISO · Diagnostic initial",
    title: "Donner un point de départ concret à un projet ISO 9001",
    context: "Une PME souhaite préparer ISO 9001 mais ses processus, preuves et pratiques sont décrits de façon inégale selon les services.",
    problem: "Les actions sont lancées sans ordre commun et la direction ne distingue pas les écarts prioritaires des améliorations secondaires.",
    intervention: "Observer les pratiques, examiner les documents disponibles, rapprocher les constats des exigences et construire une feuille de route réaliste.",
    deliverables: ["Rapport de diagnostic", "Matrice des écarts", "Feuille de route priorisée"],
    result: "Un état de départ argumenté pour organiser la mise en œuvre, sans garantie sur la décision future de l’organisme certificateur indépendant.",
  },
];

export default function MissionExamplesPage() {
  if (!SHOW_REALISATIONS) redirect("/");

  return (
    <main>
      <PageHero
        eyebrow="Exemples de missions"
        title="Que vous remet NOVALIDA ?"
        description="Du suivi des coûts à la préparation d’un audit, découvrez les étapes et les livrables de six missions types."
        image="/photos/pages/realisations.webp"
        imageAlt="Équipe préparant les livrables d’une mission de conseil"
        breadcrumbs={[{ label: "Exemples de missions", href: "/realisations" }]}
        primaryLabel="Présenter mon besoin"
        primaryHref="/contact#diagnostic-form"
        whatsappMessage={whatsappMessages.general}
      />

      <section className="section">
        <div className="container">
          <div className="section-heading split-heading">
            <div><p className="eyebrow eyebrow-dark"><span /> Situations représentatives</p><h2>Six situations de gestion, six exemples de réponse.</h2></div>
            <p>Les cas et les chiffres sont illustratifs. Les résultats attendus dépendent de la situation de chaque entreprise.</p>
          </div>
          <div className="mission-examples">
            {missionExamples.map((mission, index) => (
              <article className="mission-example" id={mission.id} key={mission.title}>
                <header><small>{String(index + 1).padStart(2, "0")} · {mission.area}</small><h2>{mission.title}</h2></header>
                <div className="mission-example__details">
                  <div><h3>Contexte</h3><p>{mission.context}</p></div>
                  <div><h3>Problème</h3><p>{mission.problem}</p></div>
                  <div><h3>Intervention</h3><p>{mission.intervention}</p></div>
                  <div><h3>Livrables</h3><ul>{mission.deliverables.map((item) => <li key={item}><CheckCircle2 aria-hidden="true" size={17} />{item}</li>)}</ul></div>
                  <div><h3>Résultat attendu</h3><p>{mission.result}</p></div>
                </div>
                <Link className="mission-link" href={mission.href}>Explorer la prestation →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Votre situation mérite son propre cadrage." text="Décrivez le problème, les outils actuels et le résultat attendu. Le premier échange sert à identifier un périmètre utile, pas à forcer une solution standard." primaryLabel="Présenter mon projet" primaryHref="/contact#diagnostic-form" whatsappMessage={whatsappMessages.general} />
    </main>
  );
}
