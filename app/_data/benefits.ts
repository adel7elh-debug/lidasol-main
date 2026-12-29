import { poles } from "./poles";

const offers = [
  {
    slug:"gestion-comptable-fiscale-sociale", image:"conseil-comptable",
    gain:"Vous savez quelles pièces manquent, qui doit les fournir et quand les transmettre à votre cabinet. Vous pouvez intervenir avant qu’un dossier incomplet ne retarde une déclaration.",
    delivery:"Un calendrier des échéances, une liste des justificatifs attendus et un suivi des transmissions au cabinet.",
    example:"Avant la clôture du mois, le responsable repère les factures fournisseurs absentes et les réclame en une seule relance. Le cabinet reçoit un dossier classé avec les points en attente.",
    metric:"Comparez le nombre de pièces manquantes à la date de transmission, d’un mois à l’autre.",
    labels:["Gestion administrative","Conseil ponctuel"],
  },
  {
    slug:"couts-rentabilite", image:"kpi",
    gain:"Vous identifiez les missions qui rapportent réellement et connaissez la remise que vous pouvez accorder sans sacrifier votre marge.",
    delivery:"Une fiche de coût par mission, un comparatif prévu et réalisé et une grille de prix intégrant votre objectif de marge.",
    example:"Une intervention vendue 10 000 DH HT mobilise 6 000 DH de main-d’œuvre et 2 000 DH de frais directs. Il reste 2 000 DH pour couvrir les charges fixes. Une remise de 10 % réduirait ce montant de moitié.",
    metric:"Suivez la marge sur coûts directs en pourcentage du chiffre d’affaires HT. Dans cet exemple, elle passe de 20 % à 11,1 % après remise.",
    labels:["Contrôle de gestion","Diagnostic d’entreprise"],
  },
  {
    slug:"tresorerie", image:"pilotage",
    gain:"Vous voyez à quelle date la trésorerie risque de manquer. Vous pouvez choisir les clients à relancer et négocier un délai fournisseur avant l’échéance.",
    delivery:"Un plan de trésorerie glissant sur 13 semaines, un échéancier des paiements et une liste de relances prioritaires.",
    example:"Avec 25 000 DH en banque et 32 000 DH à régler vendredi, il manque 7 000 DH. Un règlement client attendu lundi arrive trop tard. Vous savez quel montant sécuriser avant vendredi.",
    metric:"Chaque semaine, relevez le solde minimum prévu et comparez les encaissements reçus aux montants attendus.",
    labels:["Direction financière externalisée"],
  },
  {
    slug:"organisation-pilotage", image:"organisation-gestion-reunion",
    gain:"Chaque dossier a un responsable et une prochaine échéance. Vous voyez où le travail bloque et quelles décisions nécessitent votre intervention.",
    delivery:"Une répartition des rôles, des procédures courtes et un tableau de suivi des actions avec responsables et délais.",
    example:"À la fin d’un chantier, le chef d’équipe transmet le bon signé. Le chargé de facturation vérifie les pièces et signale le document manquant avant la réunion de suivi.",
    metric:"Mesurez le délai entre la fin de la prestation et l’émission de la facture, puis suivez le nombre de dossiers en retard.",
    labels:["Conseil en management","Pilotage de projets"],
  },
  {
    slug:"applications-gestion", image:"erp",
    gain:"Vos équipes travaillent sur le même dossier, de la commande à la livraison. Vous évitez les versions contradictoires et retrouvez qui a validé chaque étape.",
    delivery:"Une application adaptée au circuit de validation, des droits par profil et une vue des demandes en attente.",
    example:"Dans une société de location, l’agent consulte les disponibilités avant de confirmer une réservation. Le responsable voit les véhicules à préparer et les retours prévus.",
    metric:"Relevez le nombre de doubles réservations et le temps nécessaire pour confirmer une demande.",
    labels:["Application en ligne","Application sur mesure"],
  },
  {
    slug:"excel-tableaux-de-bord", image:"tableaux-bord",
    gain:"Vous passez des lignes de ventes aux décisions à prendre. Vous repérez les produits qui perdent en marge et les clients dont les règlements tardent.",
    delivery:"Un classeur Excel avec contrôles de saisie, indicateurs filtrables et mode d’emploi pour actualiser les données.",
    example:"Une école importe ses règlements du mois. La direction filtre par classe et obtient la liste des soldes à relancer sans reprendre chaque fiche élève.",
    metric:"Chronométrez la préparation du rapport mensuel et comptez les écarts à corriger avant diffusion.",
    labels:["Excel et tableaux de bord","Modèle Excel prêt à utiliser"],
  },
  {
    slug:"automatisation", image:"digitalisation-automatisation-connectee",
    gain:"Vous saisissez les informations une seule fois. Les documents répétitifs se préparent automatiquement et les anomalies restent visibles pour validation.",
    delivery:"Un processus automatisé, des règles de contrôle et une procédure de reprise en cas de donnée manquante.",
    example:"À partir d’un devis accepté, l’équipe génère le bon de commande. Si la référence client manque, une alerte demande de compléter le dossier avant validation.",
    metric:"Multipliez le temps économisé par dossier par le volume mensuel. À titre d’exemple, 6 minutes gagnées sur 80 dossiers représentent 8 heures par mois.",
    labels:["Automatisation des processus"],
  },
  {
    slug:"sites-e-commerce", image:"digitalisation",
    gain:"Vos visiteurs comprennent votre offre et peuvent demander un devis ou passer commande depuis leur téléphone. Vous savez quelles pages génèrent des demandes utiles.",
    delivery:"Un site adapté au mobile, des fiches de services ou de produits et un parcours de contact ou de commande testé.",
    example:"Un traiteur reçoit des demandes précisant la date, le lieu et le nombre de convives. Il peut vérifier ses disponibilités et chiffrer la prestation dès le premier échange.",
    metric:"Divisez le nombre de demandes qualifiées par le nombre de visites sur la même période pour suivre le taux de conversion.",
    labels:["Site vitrine","Boutique en ligne"],
  },
  {
    slug:"business-plans", image:"conseil",
    gain:"Vous connaissez le volume de ventes nécessaire pour couvrir vos charges avant d’investir. Vous pouvez ajuster la taille du projet si les ventes démarrent plus lentement que prévu.",
    delivery:"Une étude de faisabilité, des prévisions financières modifiables et une comparaison de scénarios.",
    example:"Avec 30 000 DH de charges fixes mensuelles et 150 DH de marge sur coûts variables par vente, il faut 200 ventes par mois pour atteindre l’équilibre. Une capacité de 160 ventes invite à revoir le projet.",
    metric:"Comparez le seuil de rentabilité à votre capacité de vente et suivez le besoin de trésorerie au démarrage.",
    labels:["Business plan et faisabilité","Création d’entreprise"],
  },
  {
    slug:"financements-subventions", image:"documents",
    gain:"Vous ciblez les dispositifs compatibles avec votre investissement et estimez ce qui restera à financer, même si une aide est versée après les dépenses.",
    delivery:"Une comparaison des dispositifs étudiés, un plan de financement et une liste des pièces à réunir avant dépôt.",
    example:"Pour acheter une machine, l’entreprise compare les dates de paiement du fournisseur et de versement éventuel de l’aide. Elle identifie le financement temporaire à prévoir.",
    metric:"Suivez le montant restant à couvrir avec les seules ressources confirmées. Une aide demandée reste séparée des fonds acquis.",
    labels:["Financements et subventions"],
  },
  {
    slug:"marches-publics", image:"organisation-gestion-documents",
    gain:"Vous décidez plus tôt si un appel d’offres mérite votre temps. Vous repérez les exigences bloquantes et estimez la marge avant de mobiliser votre équipe.",
    delivery:"Une grille de décision, une liste des pièces administratives et techniques et un calendrier de préparation de l’offre.",
    example:"Une entreprise de maintenance vérifie les références exigées, la disponibilité de ses techniciens et les frais de déplacement avant de fixer son prix et de déposer son offre.",
    metric:"Suivez la part des offres recevables parmi les dossiers déposés et comparez la marge prévue à la marge réalisée sur les marchés obtenus.",
    labels:["Marchés publics 360°"],
  },
  {
    slug:"formation", image:"formation",
    gain:"Vos collaborateurs s’exercent sur des situations de travail proches de leur quotidien. Vous pouvez vérifier les tâches qu’ils savent ensuite réaliser en autonomie.",
    delivery:"Un programme ciblé, des exercices corrigés, un support réutilisable et une évaluation pratique des acquis.",
    example:"Après un atelier de contrôle de gestion, chaque participant actualise un tableau de marge, explique un écart et propose une action corrective à partir d’un nouveau dossier.",
    metric:"Faites réaliser une tâche comparable avant et après la formation. Comparez les erreurs, le temps passé et le besoin d’assistance.",
    labels:["Formation intra • 10 pers. maximum","Formation interentreprises","Formation individuelle","Classe en direct","Parcours étudiant","Parcours entrepreneur","Formation à votre rythme"],
  },
];

export const benefits = offers.map(offer=>{
  const href="/prestations/"+offer.slug;
  const pole=poles.find(p=>p.objectives.some(([,url])=>url===href))!;
  const index=pole.objectives.findIndex(([,url])=>url===href);
  return {...offer,href,title:pole.menu[index],pole,related:pole.objectives[index][2].split("#")[0]};
});
