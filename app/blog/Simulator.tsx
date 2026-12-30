"use client";

import { useState } from "react";

const amount = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 });
const dh = (n: number) => amount.format(n / 100) + " DH";
const pct = (n: number) => amount.format(n * 100) + " %";
type Scenario = {
  fields: [string, number][];
  formula: string;
  solve: (a: number, b: number, c: number) => string[];
};
const models: Record<string, Scenario> = {
  btp: {
    fields: [["Marché accepté (DH HT)", 800000], ["Coûts directs à date (DH HT)", 510000], ["Reste à faire (DH HT)", 210000]],
    formula: "Marge directe = marché accepté − coûts à date − reste à faire.",
    solve: (a,b,c) => a ? [dh(a-b-c), "Marge directe prévue", pct((a-b-c)/a) + " du marché. Coût final estimé à " + dh(b+c) + " HT."] : ["Indiquez un montant de marché positif."],
  },
  "enseignement-prive": {
    fields: [["Échéances nettes (DH)", 180000], ["Règlements affectés au mois (DH)", 150000]],
    formula: "Solde à suivre = échéances nettes − règlements affectés à ces échéances.",
    solve: (a,b) => !a ? ["Indiquez un montant échu positif."] : b>a ? ["Isolez les avances qui dépassent les échéances."] : [dh(a-b), "Reste à encaisser", "Taux de recouvrement du mois de " + pct(b/a) + "."],
  },
  "maintenance-industrielle": {
    fields: [["Travaux terminés (DH HT)", 86000], ["Déjà facturés (DH HT)", 52000], ["Bloqués, non facturés (DH HT)", 21000]],
    formula: "Montant à contrôler = travaux terminés − déjà facturés − dossiers bloqués.",
    solve: (a,b,c) => b+c>a ? ["Le total facturé et bloqué dépasse les travaux terminés."] : [dh(a-b-c), "À contrôler avant émission", dh(a-b) + " HT restent à facturer, dont " + dh(c) + " HT en attente."],
  },
  distribution: {
    fields: [["Sorties par jour (cartons)", 24], ["Délai (jours d’ouverture)", 5], ["Réserve (cartons)", 36]],
    formula: "Point de commande = sorties par jour × délai + réserve, arrondi au carton supérieur.",
    solve: (a,b,c) => {
      const n = Math.ceil((a*b+c*100)/10000);
      return [amount.format(n) + (n>1 ? " cartons" : " carton"), "Point de commande", "Comparez ce seuil à la position de stock et aux dates de livraison."];
    },
  },
  "location-automobile": {
    fields: [["Recette par jour (DH HT)", 340], ["Coûts variables par jour (DH HT)", 80], ["Charges fixes mensuelles (DH)", 4680]],
    formula: "Jours à louer = charges fixes ÷ (recette par jour − coût variable par jour), arrondis au jour supérieur.",
    solve: (a,b,c) => {
      if (b>=a) return ["La marge journalière est nulle ou négative. Elle ne peut pas couvrir de charges fixes."];
      const days = Math.ceil(c/(a-b));
      return [amount.format(days) + (days>1 ? " jours" : " jour"), "Seuil mensuel de location", days>31 ? "Ce seuil dépasse la durée d’un mois." : dh(a-b) + " de marge par jour. Comparez le seuil aux jours disponibles."];
    },
  },
  evenementiel: {
    fields: [["Dépenses avant le jour J (DH)", 43000], ["Réserve disponible au départ (DH)", 8000], ["Acompte initial reçu (DH)", 20000]],
    formula: "Besoin supplémentaire = dépenses − réserve − acompte reçu, avec un minimum de zéro.",
    solve: (a,b,c) => [dh(Math.max(0,a-b-c)), "Besoin restant avant le jour J", "Versements clients nécessaires au total, acompte inclus, si disponibles avant les dépenses : " + dh(Math.max(0,a-b)) + "."],
  },
};

export function Simulator({ sector }: { sector: string }) {
  const model = models[sector];
  const defaults = () => model.fields.map(([,n])=>String(n));
  const [values,setValues] = useState(defaults);
  // Integer hundredths avoid rounding errors at thresholds (e.g. a full rental day).
  const nums = values.map(value => {
    const raw = value.trim().replace(/[ \u00a0\u202f]/g,"").replace(",",".");
    return /^\d{1,10}(\.\d{1,2})?$/.test(raw) ? Math.round(Number(raw)*100) : NaN;
  });
  const [result,label,note] = nums.some(isNaN) ? ["Indiquez des valeurs positives ou nulles, avec deux décimales au maximum."] :
    sector==="distribution" && nums.some(n=>n>10000000) ? ["Indiquez des valeurs inférieures ou égales à 100 000."] :
    model.solve(nums[0],nums[1],nums[2]);
  return <section id="simulation" className="guide-sim" aria-labelledby="sim-title">
    <h2 id="sim-title">Testez vos chiffres</h2>
    <p>Exemple illustratif. Les calculs restent sur votre appareil.</p>
    <div className="guide-fields">
      {model.fields.map(([name],i)=><label key={name}>{name}
        <input type="text" inputMode="decimal" autoComplete="off" maxLength={18} value={values[i]}
          onChange={e=>setValues(values.map((v,j)=>j===i?e.target.value:v))}/>
      </label>)}
    </div>
    <output aria-live="polite" aria-atomic="true">
      {label ? <><span>{label}</span><strong>{result}</strong>{note}</> : result}
    </output>
    <p>{model.formula}</p>
    <button type="button" onClick={()=>setValues(defaults())}>Rétablir l’exemple</button>
  </section>;
}
