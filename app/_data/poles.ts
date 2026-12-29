export const poles = [
  {
    id: "conseil-performance", title: "Conseil & Performance",
    question: "Mon entreprise est-elle réellement rentable ?",
    text: "Une vision complète. Une gestion maîtrisée.",
    image: "/photos/services/organisation-gestion-reunion.webp",
    menu: ["Gestion comptable, fiscale et sociale", "Coûts et rentabilité", "Suivi de trésorerie", "Organisation et pilotage"],
    objectives: [
      ["Maîtrisez vos obligations comptables, fiscales et sociales", "/prestations/gestion-comptable-fiscale-sociale", "/conseil-accompagnement"],
      ["Réduisez vos coûts et améliorez vos marges", "/prestations/couts-rentabilite", "/services/marge-tresorerie"],
      ["Gardez le contrôle de votre trésorerie", "/prestations/tresorerie", "/services/marge-tresorerie#formules"],
      ["Clarifiez les responsabilités et maîtrisez vos délais", "/prestations/organisation-pilotage", "/gestion-organisation"],
    ],
  },
  {
    id: "digitalisation-technologie", title: "Digitalisation & Technologie",
    question: "Comment gagner du temps et réduire les tâches répétitives ?",
    text: "Du temps gagné. Des clients mieux servis.",
    image: "/photos/services/digitalisation-automatisation-connectee.webp",
    menu: ["Applications de gestion", "Excel et tableaux de bord", "Automatisation des processus", "Sites web et e-commerce"],
    objectives: [
      ["Simplifiez la gestion de votre activité", "/prestations/applications-gestion", "/digitalisation"],
      ["Accédez à vos chiffres en quelques clics", "/prestations/excel-tableaux-de-bord", "/services/excel-automatisation"],
      ["Libérez-vous des tâches répétitives", "/prestations/automatisation", "/services/excel-automatisation#formules"],
      ["Développez votre présence en ligne", "/prestations/sites-e-commerce", "/services/applications-sites-web"],
    ],
  },
  {
    id: "developpement-formation", title: "Développement & Formation",
    question: "Comment financer mes projets et développer mon activité ?",
    text: "De nouvelles opportunités. Une croissance rentable.",
    image: "/photos/formation-nv.webp",
    menu: ["Business plans et faisabilité", "Financements et subventions", "Marchés publics", "Formation professionnelle"],
    objectives: [
      ["Investissez en toute connaissance de cause", "/prestations/business-plans", "/services/projets-financement"],
      ["Facilitez l’accès aux financements et subventions", "/prestations/financements-subventions", "/services/projets-financement#formules"],
      ["Augmentez vos chances de remporter de nouveaux marchés", "/prestations/marches-publics", "/services/organisation-marches-publics#formules"],
      ["Renforcez les compétences et l’autonomie de vos équipes", "/prestations/formation", "/services/formation-professionnelle"],
    ],
  },
] as const;
