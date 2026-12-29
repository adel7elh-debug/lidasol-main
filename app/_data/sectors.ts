export const sectors = [
  {
    slug:"enseignement-prive",name:"Enseignement privé",image:"/photos/secteurs/enseignement-prive.webp",alt:"Cours dans une salle de classe",
    title:"Anticipez les encaissements de votre école",
    intro:"Distinguez les frais de scolarité attendus des règlements reçus et préparez la rentrée selon les effectifs confirmés.",
    need:"Les inscriptions progressent, mais pourrez-vous couvrir les salaires du prochain trimestre ?",
    steps:["Rapprocher les échéanciers et les paiements par classe, en isolant remises et règlements partiels.","Préparer une liste de relances par ancienneté, avec responsable et date de rappel.","Simuler plusieurs effectifs et comparer les recettes aux charges de chaque niveau."],
    result:"Un échéancier par classe et un budget de rentrée. Avant d’ouvrir un groupe, la direction peut tester l’effet de quelques inscriptions supplémentaires sur le budget.",
    kpis:["Taux de recouvrement","Impayés par ancienneté","Effectif au seuil de rentabilité"],
    links:["tresorerie","excel-tableaux-de-bord","business-plans"]
  },{
    slug:"maintenance-industrielle",name:"Maintenance industrielle",image:"/photos/secteurs/maintenance-industrielle.webp",alt:"Technicien au travail sur un équipement industriel",
    title:"Suivez chaque intervention jusqu’au règlement",
    intro:"Reliez les ordres de travail, les heures, les pièces et les validations du client pour connaître la marge de chaque contrat de maintenance.",
    need:"Quelles interventions terminées attendent encore un bon signé avant facturation ?",
    steps:["Associer chaque intervention au contrat, à la machine et au bon de commande.","Affecter les heures, déplacements, pièces et travaux sous-traités au bon dossier.","Distinguer travaux en cours, réception en attente, factures à émettre et échéances dépassées."],
    result:"Un registre des interventions et un état de facturation par site. En réunion, le responsable identifie les rapports à faire signer et mesure le coût des retours sur machine.",
    kpis:["Marge par contrat","Travaux terminés non facturés","Délai de validation"],
    links:["couts-rentabilite","applications-gestion","marches-publics"]
  },{
    slug:"btp",name:"BTP",image:"/photos/secteurs/btp.webp",alt:"Deux professionnels consultent un plan sur un chantier",
    title:"Protégez la marge de chaque chantier",
    intro:"Rapprochez le budget initial, les engagements et les situations de travaux pour anticiper le coût final et les besoins de trésorerie.",
    need:"Un lot dépasse son budget. Quel sera l’impact sur la marge à la livraison ?",
    steps:["Ventiler le marché par lot et distinguer les avenants approuvés des travaux en discussion.","Rapprocher achats livrés, commandes ouvertes, main-d’œuvre et reste à engager sans double comptage.","Planifier les encaissements des situations validées et les dates de libération des retenues."],
    result:"Une fiche de chantier actualisée par lot. Avant une commande supplémentaire, le conducteur de travaux peut comparer le coût prévu à terminaison au montant contractuel validé.",
    kpis:["Écart au budget","Marge à terminaison","Retenues à récupérer"],
    links:["couts-rentabilite","tresorerie","marches-publics"]
  },{
    slug:"distribution",name:"Distribution",image:"/photos/secteurs/distribution.webp",alt:"Préparation de commandes dans un entrepôt",
    title:"Arbitrez entre stock, marge et trésorerie",
    intro:"Repérez les références qui immobilisent du capital et les ventes dont la marge baisse après remises, retours et transport.",
    need:"Faut-il recommander un article très vendu si les clients règlent après l’échéance fournisseur ?",
    steps:["Rapprocher les mouvements de stock et les ventes nettes par référence et par dépôt.","Calculer la marge en intégrant les frais d’approche et les remises commerciales.","Comparer les délais de livraison, la couverture du stock et les échéances de règlement."],
    result:"Un tableau de réapprovisionnement par famille. L’acheteur distingue les ruptures imminentes des articles à écouler avant de lancer une nouvelle commande.",
    kpis:["Couverture en jours","Marge par référence","Créances échues"],
    links:["applications-gestion","automatisation","tresorerie"]
  },{
    slug:"location-automobile",name:"Location automobile",image:"/photos/secteurs/location-automobile.webp",alt:"Véhicules alignés dans un parc automobile",
    title:"Mesurez la rentabilité de chaque véhicule",
    intro:"Reliez réservations, contrats et immobilisations aux dépenses du parc pour choisir les véhicules à conserver ou à renouveler.",
    need:"Une voiture souvent louée reste-t-elle rentable après les entretiens et les jours d’arrêt ?",
    steps:["Séparer les jours loués, disponibles et immobilisés dans un planning par véhicule.","Rattacher les recettes et les coûts de financement, d’assurance et d’entretien à chaque immatriculation.","Comparer les catégories sur la même période en tenant compte de la saisonnalité."],
    result:"Une fiche de gestion par voiture et un calendrier du parc. Avant la haute saison, l’agence peut positionner les révisions sur les périodes les moins demandées.",
    kpis:["Taux d’utilisation","Jours d’immobilisation","Résultat par véhicule"],
    links:["applications-gestion","couts-rentabilite","financements-subventions"]
  },{
    slug:"evenementiel",name:"Événementiel",image:"/photos/secteurs/evenementiel.webp",alt:"Salle de réception aménagée pour une conférence",
    title:"Sécurisez le budget avant le jour J",
    intro:"Du premier acompte au solde client, suivez les dépenses par événement et mesurez l’impact des changements de dernière minute.",
    need:"L’acompte client couvre-t-il les avances à verser au traiteur et aux prestataires techniques ?",
    steps:["Construire un budget par poste en distinguant coûts fixes et dépenses par invité.","Placer les acomptes, soldes et engagements fournisseurs sur un même calendrier.","Chiffrer les changements d’effectif et faire apparaître les options restant à valider."],
    result:"Un budget évolutif et une feuille de clôture par événement. Si le nombre d’invités change, le chef de projet voit les postes à renégocier avant de confirmer.",
    kpis:["Coût par invité","Besoin de trésorerie avant événement","Marge finale"],
    links:["business-plans","tresorerie","excel-tableaux-de-bord"]
  }
];
