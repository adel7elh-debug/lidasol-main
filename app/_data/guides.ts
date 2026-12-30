import type { BlogPost } from "./blog";
import { sectors } from "./sectors";

export type SectorGuide = BlogPost & { sector: string };

function guide(sector: string, article: Pick<BlogPost, "slug" | "title" | "excerpt" | "introduction" | "sections" | "takeaway">): SectorGuide {
  const info = sectors.find(s => s.slug === sector);
  if (!info) throw new Error("Secteur inconnu " + sector);
  return {
    ...article, sector, category: info.name, thumbnail: "/photos/blog/" + sector + ".webp", image: info.image, imageAlt: info.alt,
    publishedAt: "2026-12-30", readingTime: "3 min de lecture",
  };
}

export const guides = [
  guide("btp", {
    slug: "btp-marge-fin-chantier",
    title: "BTP au Maroc : quelle marge restera-t-il en fin de chantier ?",
    excerpt: "Une situation de travaux validée ne dit pas ce que coûtera le dernier mois. Recalculez la marge du chantier à partir des dépenses engagées et des travaux restants.",
    introduction: "Le gros œuvre est terminé. Le chef de chantier prévoit encore trois semaines de location d’engins et deux reprises de maçonnerie. Le comptable, lui, attend les factures. Que présenter à la réunion de lundi pour que la direction puisse décider à temps ?",
    sections: [
      {
        title: "Fixer une date d’arrêté commune",
        paragraphs: [
          "Arrêtez les quantités et les coûts au même jour. Par lot, partez des travaux prévus au marché et ajoutez les modifications dont le montant a été accepté. Gardez les travaux supplémentaires en discussion dans une colonne séparée. Un supplément espéré peut masquer une perte déjà probable.",
          "Sur une deuxième feuille, rapprochez les bons de livraison, les pointages et les factures. Si les matériaux livrés jeudi sont déjà valorisés dans les coûts à date, la facture du lundi suivant remplacera cette estimation. L’ajouter une seconde fois ferait artificiellement baisser la marge.",
        ],
      },
      {
        title: "Chiffrer le travail restant, lot par lot",
        paragraphs: [
          "Pour chaque lot ouvert, demandez au responsable la quantité restante, le rendement observé et les ressources à maintenir. À 30 m² posés par jour, les 180 m² restants représentent six journées d’équipe. Ajoutez les installations qui restent sur place, y compris pendant les jours sans production.",
          "Exemple en DH HT. Sur un marché de 800 000 DH, les coûts directs à date atteignent 510 000 DH. Le reste à faire est estimé à 210 000 DH. Le coût direct final prévu est donc de 720 000 DH et la marge sur coûts directs de 80 000 DH, soit 10 % du marché. Les frais de structure restent à couvrir.",
        ],
      },
      {
        title: "Choisir une action avant la prochaine situation",
        paragraphs: [
          "Passez le reste à faire à 242 000 DH dans le calculateur. La marge tombe à 48 000 DH, soit 6 %. L’écart de 32 000 DH doit pouvoir se lire dans les lignes du chantier.",
        ],
        bullets: [
          "Travaux — faire confirmer les quantités à reprendre et le temps d’équipe par le conducteur de travaux.",
          "Location — comparer le coût du maintien des engins à celui du retrait puis du retour sur site.",
          "Direction — dater la décision, nommer un responsable et conserver la prévision précédente pour expliquer l’écart.",
        ],
      },
    ],
    takeaway: "À chaque arrêté, conservez trois chiffres par lot. Le montant accepté, le coût déjà supporté et le coût restant permettent de repérer le lot qui consomme la marge.",
  }),
  guide("enseignement-prive", {
    slug: "ecole-privee-suivi-impayes-scolarite",
    title: "École privée : combien reste-t-il à encaisser ce mois-ci ?",
    excerpt: "Isolez les échéances du mois, les anciens impayés et les avances pour obtenir une liste de relances fiable avant la paie.",
    introduction: "Une école voit 170 000 DH de règlements sur son relevé. Les échéances du mois s’élèvent à 180 000 DH. Il serait tentant de relancer pour 10 000 DH. Pourtant, une partie des virements solde le mois précédent et plusieurs familles ont payé d’avance.",
    sections: [
      {
        title: "Une ligne par échéance",
        paragraphs: [
          "Dans le fichier de scolarité, donnez une référence distincte à chaque échéance. Conservez le mois, la rubrique, le montant net après remise validée et la date prévue. Séparez transport, cantine et scolarité si leurs calendriers diffèrent. Un enfant qui arrête le transport en février ne doit plus apparaître dans les relances de mars pour ce service.",
          "Dans le journal des règlements, rattachez chaque montant à la bonne référence. Pour un virement couvrant deux enfants ou plusieurs mois, ventilez le paiement sur plusieurs lignes. La somme ventilée doit correspondre au virement. Placez tout versement non identifié dans une liste à rapprocher avant les appels.",
        ],
      },
      {
        title: "Reconstituer le taux du mois",
        paragraphs: [
          "Dans cet exemple, les 170 000 DH comprennent 12 000 DH d’arriérés et 8 000 DH d’avances. Sur les échéances du mois, l’école a donc encaissé 150 000 DH. Pour 180 000 DH nets échus, le taux de recouvrement atteint 83,33 % et le solde à suivre est de 30 000 DH.",
          "Un règlement partiel de 900 DH sur une échéance de 1 400 DH laisse 500 DH à suivre. Si une famille a versé un acompte le mois précédent sur cette même échéance, comptez-le aussi parmi les sommes affectées. Il a déjà alimenté la banque à sa date de réception.",
        ],
      },
      {
        title: "Préparer les relances et la paie",
        paragraphs: [
          "Deux jours avant la revue de trésorerie, triez les soldes par ancienneté. Le tableau partagé en réunion peut rester agrégé par classe. Réservez les coordonnées des familles aux personnes qui assurent les relances.",
        ],
        bullets: [
          "Écarter les échéances futures et clarifier les versements en attente d’affectation.",
          "Pour chaque solde confirmé, noter la dernière prise de contact, la prochaine action et la date convenue.",
          "Pour la prévision de paie, tester le solde bancaire sans les promesses encore incertaines.",
        ],
      },
    ],
    takeaway: "Le relevé bancaire mesure les entrées d’argent. Le rapprochement par échéance précise quelles familles recontacter et pour quel montant.",
  }),
  guide("maintenance-industrielle", {
    slug: "maintenance-interventions-non-facturees",
    title: "Maintenance industrielle : où se bloque la facturation ?",
    excerpt: "Du rapport d’intervention à la facture, repérez les travaux en attente de validation et chiffrez ce que l’équipe peut préparer dès cette semaine.",
    introduction: "Le technicien clôture trois interventions vendredi. Lundi, le service administratif ne peut préparer qu’une facture. Pour comprendre le décalage, suivez les pièces du dossier au même niveau de détail que les travaux.",
    sections: [
      {
        title: "Relier chaque ligne à une intervention",
        paragraphs: [
          "Créez une ligne par prestation identifiable. Renseignez la référence de commande, le site, l’équipement, le numéro d’intervention, la quantité et l’unité du bordereau. Rattachez le rapport et les justificatifs demandés par le client. Une photo de la machine ne permet pas à elle seule de retrouver la ligne à facturer.",
          "Prenons un dépannage avec diagnostic, remplacement d’une pièce et essai final. Si la commande prévoit un forfait unique après remise en service, conservez les trois étapes dans le suivi technique. Pour le tableau de facturation, gardez une seule ligne au forfait. Si le diagnostic fait l’objet d’une ligne indépendante, suivez sa validation séparément.",
        ],
      },
      {
        title: "Séparer le travail réalisé du dossier prêt",
        paragraphs: [
          "Sur une période donnée, les prestations terminées représentent 86 000 DH HT au bordereau. Sur ce même ensemble, 52 000 DH HT ont déjà été facturés. Parmi les 34 000 DH HT restants, 21 000 DH HT attendent une pièce ou un accord prévu à la commande. Il reste donc 13 000 DH HT à contrôler avant émission.",
          "Les deux catégories doivent être exclusives. Si un rapport manque et que la réception client est aussi en attente pour la même ligne, indiquez les deux motifs mais ne comptez le montant bloqué qu’une fois. Écartez les travaux inachevés et les suppléments dont le montant reste à convenir.",
        ],
      },
      {
        title: "Répartir les actions du lundi",
        paragraphs: ["Ajoutez une date de prochaine action et une personne responsable à chaque ligne. En réunion, commencez par les dossiers les plus anciens."],
        bullets: [
          "Terrain — compléter le rapport, les heures et les références des pièces réellement utilisées.",
          "Responsable du contrat — vérifier la réception ou l’attachement requis et relancer avec la référence précise de la ligne.",
          "Administration — rapprocher les montants de la commande et des factures antérieures, puis reporter le numéro émis.",
        ],
      },
    ],
    takeaway: "Chaque montant en attente doit avoir un motif, un interlocuteur et une échéance. Après émission, basculez la facture dans le suivi des règlements.",
  }),
  guide("distribution", {
    slug: "distribution-calcul-point-commande-stock",
    title: "Distribution : quand faut-il réapprovisionner un article ?",
    excerpt: "Calculez un point de commande à partir des sorties réelles et du délai fournisseur, puis vérifiez si une livraison en route couvre le besoin.",
    introduction: "Le dépôt affiche encore 150 cartons et le fournisseur annonce cinq jours de délai. Le commercial souhaite attendre la prochaine tournée pour commander. La décision dépend des sorties pendant ces cinq jours et de ce qui arrivera réellement à temps.",
    sections: [
      {
        title: "Mesurer le délai jusqu’au rayon",
        paragraphs: [
          "Relevez les dates de commande et de mise à disposition sur les dernières livraisons comparables. Le camion peut arriver le jeudi alors que les produits ne seront contrôlés et disponibles que le vendredi. Ce jour supplémentaire compte dans le délai à couvrir.",
          "Utilisez la même unité de temps pour la consommation et le délai. Si le dépôt fonctionne six jours par semaine et expédie 144 cartons par semaine, la moyenne est de 24 cartons par jour d’ouverture. Comptez ensuite les jours d’ouverture jusqu’à la mise à disposition du prochain lot.",
        ],
      },
      {
        title: "Fixer un seuil de déclenchement",
        paragraphs: [
          "Pour une référence suivie en continu, multipliez les sorties moyennes par le délai et ajoutez un stock de sécurité. Avec 24 cartons par jour, cinq jours de délai et une réserve choisie de 36 cartons, le point de commande est de 156 cartons. La réserve de cet exemple représente un jour et demi de ventes moyennes.",
          "À 150 cartons utilisables, sans autre mouvement prévu, le seuil est atteint. Si 60 cartons sont déjà confirmés pour demain et 20 sont réservés à une commande exceptionnelle hors prévision, la position ajustée atteint 190 cartons. Vérifiez jour par jour que la livraison arrive avant toute rupture.",
        ],
      },
      {
        title: "Revoir la règle après un incident",
        paragraphs: [
          "Essayez un délai de sept jours dans le simulateur. À demande constante, le seuil passe à 204 cartons. Avant d’augmenter durablement la réserve, examinez les causes du retard et le coût d’une commande plus fréquente.",
        ],
        bullets: [
          "Repérer les jours de rupture. Une journée sans vente faute de stock peut faire sous-estimer la demande.",
          "Traiter séparément les promotions et les commandes inhabituelles pour éviter de les compter deux fois.",
          "Si les achats se font à dates fixes, intégrer aussi le temps jusqu’à la prochaine revue dans la couverture.",
        ],
      },
    ],
    takeaway: "Le point de commande indique quand lancer la vérification. La quantité à commander dépend ensuite du conditionnement, de la place disponible et des ventes attendues.",
  }),
  guide("location-automobile", {
    slug: "location-voitures-seuil-rentabilite",
    title: "Location auto : combien de jours faut-il louer chaque voiture ?",
    excerpt: "Calculez le seuil mensuel par véhicule en tenant compte des commissions, des coûts de rotation et des journées d’immobilisation.",
    introduction: "À Marrakech, deux voitures d’une même catégorie peuvent afficher vingt jours loués dans le mois et dégager des résultats très différents. Le canal de réservation, les trajets de livraison et le nombre de retours changent la marge de chaque journée.",
    sections: [
      {
        title: "Retrouver la recette par jour facturé",
        paragraphs: [
          "Travaillez par immatriculation et par mois. Rattachez à la période les journées réellement facturées, même si le contrat traverse deux mois. Pour une location de dix jours dont quatre en juin, affectez à juin le produit des quatre journées concernées selon le contrat.",
          "Divisez le revenu locatif HT après remises par les jours facturés. Isolez les cautions et les remboursements. Si une plateforme verse déjà un montant net de commission, reconstituez le montant brut ou retirez cette commission des coûts à déduire. La compter deux fois fausserait la comparaison entre canaux.",
        ],
      },
      {
        title: "Calculer le nombre de jours à couvrir",
        paragraphs: [
          "Dans cet exemple, le revenu moyen est de 340 DH HT par jour. Les commissions et autres coûts variables représentent 80 DH par jour, nettoyage inclus. Chaque journée apporte donc 260 DH pour couvrir les charges fixes du véhicule.",
          "Avec 4 680 DH de charges fixes mensuelles, le seuil est de 18 jours. Intégrez l’assurance mensualisée et le loyer du véhicule, ou l’amortissement retenu pour un véhicule détenu en propre. Gardez le remboursement du capital d’un emprunt dans le suivi de trésorerie pour éviter de le confondre avec une charge.",
        ],
      },
      {
        title: "Comparer le seuil aux jours disponibles",
        paragraphs: [
          "Sur un mois de 30 jours, quatre jours d’atelier laissent 26 jours disponibles. Il faut donc louer environ 69,2 % de ces jours pour couvrir les charges retenues. Si le seuil dépasse les jours disponibles, remplir le planning ne suffira pas.",
        ],
        bullets: [
          "Ventiler les frais de remise en état par retour. Une location longue et cinq contrats courts n’impliquent pas le même nombre de nettoyages.",
          "Tester séparément les réservations directes et celles des plateformes.",
          "Ajouter une quote-part des frais d’agence pour mesurer un seuil incluant la structure.",
        ],
      },
    ],
    takeaway: "Chaque mois, comparez le seuil de chaque véhicule aux journées encore commercialisables avant d’accepter une remise ou de prolonger une immobilisation.",
  }),
  guide("evenementiel", {
    slug: "evenementiel-budget-tresorerie-acomptes",
    title: "Événementiel : quel acompte couvre les dépenses avant le jour J ?",
    excerpt: "Placez les règlements du client et des prestataires sur un calendrier pour repérer le besoin de trésorerie maximal avant une réception.",
    introduction: "Une agence doit réserver la salle et confirmer le traiteur avant de recevoir le solde du client. Le devis dégage une marge, mais le compte bancaire peut passer dans le rouge entre deux échéances. Une chronologie des paiements permet de repérer ce passage.",
    sections: [
      {
        title: "Dater les engagements des deux côtés",
        paragraphs: [
          "Ouvrez une feuille par événement. Pour chaque prestataire, indiquez le montant à payer, la date limite, la personne qui valide et la partie déjà réglée. Notez les conditions de modification du nombre d’invités. Une hausse d’effectif peut entraîner un deuxième versement au traiteur avant que le client ait réglé le supplément.",
          "En face, inscrivez les versements du client à leur date d’encaissement attendue. Travaillez avec les sommes qui passent réellement en banque, taxes comprises lorsqu’elles sont dues dans le règlement. Réservez à part la trésorerie affectée à d’autres événements.",
        ],
      },
      {
        title: "Trouver le point bas du calendrier",
        paragraphs: [
          "L’agence dispose de 8 000 DH pour la réception. À J−30, elle reçoit 20 000 DH d’acompte puis verse 12 000 DH à la salle. Le solde passe à 16 000 DH. À J−10, un règlement de 22 000 DH au traiteur crée un besoin de 6 000 DH. À J−3, la technique réclame 9 000 DH supplémentaires. Le besoin atteint alors 15 000 DH.",
          "En supposant que le prochain versement client arrive après l’événement, les dépenses avant le jour J totalisent 43 000 DH. La couverture nécessaire par les versements du client est de 35 000 DH, dont 20 000 DH déjà encaissés. L’écart à couvrir reste de 15 000 DH. Le calcul ci-dessous suppose que l’acompte est disponible avant la première sortie.",
        ],
      },
      {
        title: "Négocier les dates utiles",
        paragraphs: ["Un complément de 15 000 DH reçu à J−5 arrive trop tard pour le traiteur. Dans ce cas, il faut déjà avoir dégagé 6 000 DH à J−10."],
        bullets: [
          "Proposer au client un règlement par étapes lié aux réservations à confirmer.",
          "Comparer le calendrier obtenu aux dates de débit convenues avec les fournisseurs.",
          "Simuler un retard du client et consolider les différents événements sans affecter deux fois la même réserve.",
        ],
      },
    ],
    takeaway: "Conservez à la fois le montant du besoin maximal et la date du premier manque. Ces deux informations déterminent le calendrier à négocier.",
  }),
];
