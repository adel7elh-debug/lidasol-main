import { pageMetadata } from "@/app/_lib/metadata";
import Link from "next/link";
import { PageHero } from "@/app/_components/PageHero";
import { CTASection } from "@/app/_components/CTASection";
import { ServiceSchema } from "@/app/_components/ServiceSchema";
import offers from "@/app/tarifs/offres.json";
import styles from "../[slug]/benefits.module.css";

const title="DAF externalisé pour PME au Maroc";
const description="Depuis Marrakech, NOVALIDA accompagne les dirigeants de PME dans le suivi de trésorerie, le contrôle des marges et les décisions d’investissement.";
const path="/prestations/daf-externalise";
const image="/photos/services/pilotage.webp";
const request="/contact?devis=offre-"+offers.findIndex(o=>o.label==="Direction financière externalisée")+"#diagnostic-form";
const message="Bonjour NOVALIDA, je souhaite échanger avec Adil au sujet d’une mission de direction financière externalisée.";
export const metadata=pageMetadata({
  title,description,alternates:{canonical:path},
  openGraph:{title,description,url:path,images:[{url:image,alt:"Pilotage financier et suivi des indicateurs de gestion"}]},
});

export default function FinancePage(){
  return <main>
    <ServiceSchema name="Direction financière externalisée" description={description} path={path} image={image}/>
    <PageHero title={title} eyebrow="Direction financière · Marrakech" image={image} imageAlt="Analyse des indicateurs de gestion"
      breadcrumbs={[{label:"Conseil & Performance",href:"/#conseil-performance"},{label:"DAF externalisé",href:path}]}
      description="Pouvez-vous financer une commande, recruter ou investir sans mettre vos prochains règlements en difficulté ? Un directeur administratif et financier à temps partagé vous aide à chiffrer ces décisions."
      primaryLabel="Demander un devis" primaryHref={request} whatsappMessage={message}/>
    <div className="container">
      <section className={styles.value}>
        <div className={styles.example}>
          <span>Cas illustratif · Distribution</span>
          <h2>Une commande rentable peut-elle attendre ?</h2>
          <p>Un distributeur à Marrakech doit verser un acompte de 60 000 DH cette semaine. Il attend 90 000 DH d’un client, mais la date de paiement reste incertaine. Son solde disponible après les autres dépenses est de 40 000 DH.</p>
        </div>
        <div className={styles.details}>
          <h2>La décision à prendre</h2>
          <p>Si le client paie en retard, il manque 20 000 DH pour verser l’acompte en entier. Le dirigeant peut négocier un paiement fractionné avant de s’engager.</p>
          <h2>Le rôle du DAF externalisé</h2>
          <p>Il distingue les règlements confirmés des échéances incertaines, vérifie la marge de la commande et chiffre chaque scénario. Le dirigeant garde la décision finale.</p>
        </div>
      </section>
      <div className={styles.sample}>
        <table>
          <caption>Solde après acompte dans cet exemple, en DH</caption>
          <thead><tr><th scope="col">Flux</th><th scope="col">Client à l’heure</th><th scope="col">Client en retard</th></tr></thead>
          <tbody>
            <tr><th scope="row">Disponible</th><td>40 000</td><td>40 000</td></tr>
            <tr><th scope="row">Encaissement</th><td>+90 000</td><td>0</td></tr>
            <tr><th scope="row">Acompte</th><td>−60 000</td><td>−60 000</td></tr>
            <tr><th scope="row">Solde final</th><td>70 000</td><td>−20 000</td></tr>
          </tbody>
        </table>
      </div>
      <section className={styles.process}>
        <h2>Que recevez-vous chaque mois ?</h2>
        <div>
          <article><span>01 · Trésorerie</span><h3>Une prévision à 13 semaines</h3><p>Les échéances clients et fournisseurs, les dépenses fixes et les semaines où le solde devient insuffisant.</p>
            <Link className="text-link text-link-blue" href="/prestations/tresorerie">Suivre la trésorerie →</Link></article>
          <article><span>02 · Rentabilité</span><h3>Un tableau des marges</h3><p>Un comparatif du budget et du réalisé par activité, avec les écarts à examiner en priorité.</p>
            <Link className="text-link text-link-blue" href="/prestations/couts-rentabilite">Analyser les coûts →</Link></article>
          <article><span>03 · Décisions</span><h3>Une revue avec la direction</h3><p>Une liste des arbitrages retenus, avec la personne chargée de chaque action et la prochaine date de suivi.</p>
            <Link className="text-link text-link-blue" href="/realisations#indicateurs">Voir un cas de pilotage →</Link></article>
        </div>
      </section>
      <section className={styles.faq}>
        <h2>Préparer la première réunion</h2>
        <details><summary>Quand faire appel à un DAF à temps partagé ?</summary>
          <p>Lorsque vos décisions nécessitent un suivi financier régulier sans justifier un recrutement à plein temps. Si le besoin se limite à un investissement précis, une étude de faisabilité peut suffire.</p></details>
        <details><summary>Quels éléments préparer ?</summary>
          <p>Choisissez une décision concrète à examiner. Pour démarrer la mission, rassemblez ensuite les échéances à venir, les ventes récentes et les principaux coûts. Le formulaire de contact ne demande aucun document financier.</p></details>
        <details><summary>Comment le DAF travaille-t-il avec votre cabinet comptable ?</summary>
          <p>Il utilise les données disponibles pour établir les prévisions et suivre les écarts. NOVALIDA intervient sur le pilotage de gestion. La tenue et la certification des comptes restent hors du périmètre de cette mission.</p></details>
      </section>
    </div>
    <CTASection title="Quelle décision préparez-vous ?" text="Décrivez votre activité et la décision à prendre. Nous préciserons ensemble la fréquence des réunions et les livrables à inclure dans le devis." primaryLabel="Demander un devis" primaryHref={request} whatsappMessage={message}/>
  </main>;
}
