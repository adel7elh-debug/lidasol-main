export const families = [
  {
    slug: "marge-tresorerie", title: "Marge et trésorerie", page: 2,
    image: "/photos/services/kpi.webp",
    text: "Identifiez les missions rentables et anticipez les semaines où les décaissements dépasseront les encaissements.",
    example: "Une mission se vend bien mais sa marge baisse. Nous rapprochons le temps passé, les achats et les montants facturés pour calculer son coût réel et revoir le prochain devis.",
    related: [{href:"/prestations/daf-externalise",label:"DAF externalisé"},{href:"/conseil-accompagnement",label:"Suivi comptable et fiscal"}],
  },
  {
    slug: "organisation-marches-publics", title: "Organisation et marchés publics", page: 3,
    image: "/photos/services/organisation-gestion-documents.webp",
    text: "Répartissez les responsabilités et préparez vos dossiers de réponse aux appels d’offres.",
    example: "Avant un dépôt, chaque pièce du dossier est associée à un responsable, à une date limite et à un contrôle. Les justificatifs manquants restent visibles jusqu’à validation.",
    related: [{href:"/gestion-organisation",label:"Organisation et pilotage"},{href:"/iso",label:"Préparation à la certification ISO"}],
  },
  {
    slug: "projets-financement", title: "Projets et financement", page: 4,
    image: "/photos/services/organisation-gestion-reunion.webp",
    text: "Évaluez la faisabilité d’un projet, préparez votre dossier de financement et suivez le budget engagé.",
    example: "Pour ouvrir un deuxième point de vente, comparez deux hypothèses de chiffre d’affaires. Le business plan précise les investissements, le seuil de rentabilité et le besoin de financement pour chacune.",
    related: [],
  },
  {
    slug: "excel-automatisation", title: "Excel et automatisation", page: 5,
    image: "/photos/services/tableaux-bord.webp",
    text: "Regroupez vos données dans Excel et automatisez les contrôles et les rapports récurrents.",
    example: "Un tableau rapproche les factures des règlements, calcule le solde par client et affiche les échéances dépassées pour préparer les relances.",
    related: [{href:"/digitalisation",label:"Solutions de digitalisation"}],
  },
  {
    slug: "applications-sites-web", title: "Applications et sites web", page: 6,
    image: "/photos/services/digitalisation-automatisation-connectee.webp",
    text: "Présentez vos services en ligne, ouvrez une boutique ou créez une application adaptée à votre activité.",
    example: "Sur un site vitrine, le visiteur choisit une prestation et précise son besoin. Votre équipe reçoit une demande de devis qui indique déjà le service concerné.",
    related: [],
  },
  {
    slug: "formation-professionnelle", title: "Formation professionnelle", page: 7,
    image: "/photos/formation.jpg",
    text: "Choisissez un atelier en entreprise, une session individuelle ou un parcours en ligne selon vos objectifs.",
    example: "Pendant un atelier Excel, les participants partent d’un fichier de ventes, corrigent les données et construisent un tableau de bord qu’ils peuvent actualiser le mois suivant.",
    related: [{href:"/formation",label:"Catalogue des formations"},{href:"/formation/inscription",label:"Inscription"}],
  },
].map(item => ({...item, href: "/services/" + item.slug}));
