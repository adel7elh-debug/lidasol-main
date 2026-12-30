export const choices = ["Non", "En partie", "Oui"] as const;
export type Answer = 0 | 1 | 2 | null;
type Axis = {
  title: string;
  short: string;
  items: [string,string][];
  sustain: string;
};
export const axes: Axis[] = [
  {
    title:"Finance et trésorerie", short:"Finance",
    items:[
      ["Préparez-vous une prévision de trésorerie pour les prochaines semaines ?", "Listez les entrées et sorties attendues sur 13 semaines. Mettez le solde à jour chaque lundi."],
      ["Connaissez-vous la marge dégagée par chaque produit ou mission ?", "Reprenez trois ventes récentes et déduisez les coûts directs, y compris le temps de travail."],
      ["Relancez-vous les clients dès qu’une échéance de paiement est dépassée ?", "Classez les factures échues par ancienneté et fixez une date de relance pour chacune."],
      ["Comparez-vous les dépenses réelles au budget chaque mois ?", "Comparez le dernier mois au budget. Pour les trois plus grands écarts, notez la cause et une mesure corrective."],
      ["Connaissez-vous le niveau de ventes nécessaire pour couvrir vos charges ?", "Chiffrez les charges fixes mensuelles et la marge par vente pour estimer le volume minimal à vendre."],
    ],
    sustain:"Testez votre prévision de trésorerie en décalant le règlement de votre plus gros client de deux semaines."
  },
  {
    title:"Organisation",short:"Organisation",
    items:[
      ["Chaque activité essentielle a-t-elle un responsable clairement identifié ?", "Pour chaque activité essentielle, désignez la personne qui décide et celle qui prend le relais en cas d’absence."],
      ["Les tâches récurrentes sont-elles décrites dans des consignes à jour ?", "Documentez une tâche fréquente sur une page et faites tester la consigne par un collègue."],
      ["Les décisions prises en réunion sont-elles suivies jusqu’à leur réalisation ?", "Tenez un registre des décisions avec responsable et échéance. Revoyez les retards à la prochaine réunion."],
      ["Les règles de validation des achats sont-elles connues et appliquées ?", "Précisez qui valide les achats selon leur montant et vérifiez le circuit sur trois commandes."],
      ["Retrouvez-vous rapidement la dernière version des documents de travail ?", "Regroupez les documents de référence dans un espace commun et archivez les versions remplacées."],
    ],
    sustain:"Faites exécuter une procédure par une personne qui la pratique rarement et corrigez les étapes ambiguës."
  },
  {
    title:"Développement commercial",short:"Commercial",
    items:[
      ["Chaque prospect a-t-il une prochaine action et une date de suivi ?", "Recensez les prospects actifs et attribuez une prochaine action datée à chacun."],
      ["Suivez-vous les devis en attente jusqu’à la réponse du client ?", "Triez les devis sans réponse et planifiez les cinq prochaines relances."],
      ["Mesurez-vous la part des devis qui aboutissent à une commande ?", "Pour les devis clôturés le mois dernier, divisez les devis acceptés par le total des devis clôturés."],
      ["Identifiez-vous les canaux qui apportent des clients payants ?", "Notez la source de chaque nouveau client et comparez les ventes par canal en fin de mois."],
      ["Recueillez-vous les retours des clients après la livraison ?", "Contactez trois clients après livraison. Notez une amélioration à tester et désignez son responsable."],
    ],
    sustain:"Analysez les cinq dernières affaires perdues et testez une modification ciblée de vos prochaines offres."
  },
  {
    title:"Ressources humaines",short:"Équipe",
    items:[
      ["Chaque membre de l’équipe connaît-il les résultats attendus de son poste ?", "Définissez avec chaque collaborateur les trois résultats attendus de son poste pour le mois à venir."],
      ["Anticipez-vous les périodes de surcharge de travail ?", "Comparez la charge prévue aux heures disponibles par personne pour les quatre prochaines semaines."],
      ["Une autre personne peut-elle assurer chaque tâche critique en cas d’absence ?", "Choisissez une tâche sans remplaçant et organisez une séance de transmission suivie d’un essai."],
      ["Identifiez-vous les compétences à renforcer pour vos prochains projets ?", "Listez les compétences nécessaires au prochain projet et planifiez une mise en pratique sur le besoin principal."],
      ["Faites-vous régulièrement le point sur les difficultés de chaque collaborateur ?", "Prévoyez un échange individuel court et convenez d’une action à revoir à une date précise."],
    ],
    sustain:"Vérifiez la polyvalence de votre équipe en simulant une journée d’absence sur un poste clé."
  },
  {
    title:"Digitalisation",short:"Digital",
    items:[
      ["Les informations utiles sont-elles saisies une seule fois, puis réutilisées ?", "Suivez une commande du devis à la facture et supprimez une double saisie grâce à une référence commune."],
      ["Avez-vous déjà automatisé les tâches répétitives les plus chronophages ?", "Chronométrez une tâche répétitive sur cinq dossiers et testez un modèle automatisé sur une copie."],
      ["Les droits d’accès aux outils sont-ils adaptés au rôle de chaque personne ?", "Passez en revue les utilisateurs de vos outils et faites valider les accès nécessaires par chaque responsable."],
      ["Testez-vous la restauration de vos sauvegardes ?", "Restaurez un fichier de test dans un dossier séparé et notez le temps nécessaire pour le récupérer."],
      ["Votre équipe sait-elle utiliser les outils sans aide extérieure au quotidien ?", "Faites réaliser une opération courante sans assistance et rédigez une fiche sur les étapes qui bloquent."],
    ],
    sustain:"Mesurez le temps et les erreurs sur dix dossiers traités avec votre automatisation pour vérifier son utilité."
  },
  {
    title:"Pilotage et performance",short:"Pilotage",
    items:[
      ["Avez-vous défini des objectifs chiffrés pour le trimestre en cours ?", "Fixez trois objectifs pour le trimestre, avec une valeur de départ et une cible pour chacun."],
      ["Chaque indicateur a-t-il une formule et une source de données connues ?", "Documentez la formule, la source et le responsable de vos trois principaux indicateurs."],
      ["Votre tableau de bord est-il mis à jour à des dates convenues ?", "Fixez la date de la prochaine revue et attribuez la mise à jour de chaque chiffre à une personne."],
      ["Une action est-elle décidée quand un indicateur s’écarte de sa cible ?", "Choisissez un indicateur en retard et fixez une mesure corrective, un responsable et une échéance."],
      ["Vérifiez-vous que les mesures prises ont produit l’effet attendu ?", "Reprenez une décision du mois dernier et comparez l’indicateur avant et après sa mise en œuvre."],
    ],
    sustain:"Retirez du prochain tableau de bord un indicateur qui ne déclenche aucune décision et mesurez le temps gagné."
  }
];
export const total = axes.reduce((n,a)=>n+a.items.length,0);
export const offsets = axes.map((_,i)=>axes.slice(0,i).reduce((n,a)=>n+a.items.length,0));
export function level(score:number) {
  return score>=80?"Point fort":score>=60?"À consolider":"À renforcer";
}
export function assess(answers:Answer[]) {
  if(answers.length!==total || !answers.every(v=>v===0||v===1||v===2)) throw new Error("Réponses incomplètes");
  const rows = axes.map((axis,i)=>{
    const values=answers.slice(offsets[i],offsets[i]+axis.items.length) as number[];
    const score=100*values.reduce((s,v)=>s+v,0)/(2*values.length);
    return {axis,score,i,values};
  });
  const sorted=[...rows].sort((a,b)=>a.score-b.score||a.i-b.i);
  // First cover distinct areas with gaps, then any remaining gaps in the same area.
  const gaps=sorted.flatMap(r=>r.values.map((v,j)=>({r,v,j})).filter(g=>g.v<2).sort((a,b)=>a.v-b.v));
  const first=gaps.filter((g,k)=>gaps.findIndex(o=>o.r===g.r)===k);
  const actions=[...first,...gaps.filter(g=>!first.includes(g))]
    .map(({r,j})=>({title:r.axis.title,ref:offsets[r.i]+j+1,text:r.axis.items[j][1]}));
  for(const r of sorted.filter(r=>r.score===100)){
    actions.push({title:r.axis.title,ref:0,text:r.axis.sustain});
  }
  const score=Math.round(rows.reduce((s,r)=>s+r.score,0)/rows.length);
  return {score,rows,actions:actions.slice(0,3),points:answers.reduce<number>((s,v)=>s+(v??0),0)};
}
export type Result = ReturnType<typeof assess>;
export function point(i:number,r:number){
  const angle=i*Math.PI/3;
  return [Math.sin(angle)*r,-Math.cos(angle)*r];
}
