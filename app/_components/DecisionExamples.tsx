"use client";

import {useState} from "react";
import Link from "next/link";
import styles from "./DecisionExamples.module.css";

const cases = [
  {
    name:"Rentabilité", question:"Puis-je accorder cette remise ?",
    context:"Pour une mission à 10 000 DH HT, vos coûts directs sont de 8 000 DH. Quel montant reste-t-il pour couvrir vos charges fixes ?",
    input:"Remise sur le devis", unit:"%", initial:10, max:25, step:1,
    result:(n:number)=>2000-100*n, suffix:"DH", caption:"Marge sur coûts directs",
    formula:"Prix HT après remise − 8 000 DH de coûts directs",
    advice:(n:number)=> n>20 ? "La mission ne couvre plus ses coûts directs. Revoyez le prix ou le contenu du devis." : n===20 ? "Toute la marge est absorbée. Il ne reste rien pour les charges fixes." : n===0 ? "Vous conservez toute la marge initiale. Vérifiez aussi votre part de charges fixes." : "La remise absorbe "+(n*5)+" % de votre marge initiale. Comparez ce coût à la contrepartie proposée par le client.",
    link:"Calculer mes coûts et mes marges", slug:"couts-rentabilite"
  },
  {
    name:"Automatisation", question:"Combien de temps puis-je récupérer ?",
    context:"Votre équipe traite 80 dossiers par mois. Estimez le nombre de minutes que vous pourriez économiser par dossier après vérification.",
    input:"Temps gagné par dossier", unit:"min", initial:6, max:30, step:1,
    result:(n:number)=>80*n/60, suffix:"h / mois", caption:"Temps potentiellement disponible",
    formula:"80 dossiers × minutes économisées ÷ 60",
    advice:(n:number)=>n===0 ? "Si vous ne gagnez pas de temps, vérifiez si la réduction des erreurs justifie le projet." : "Chronométrez quelques dossiers réels, contrôle compris. Comparez ensuite la valeur de ces heures au coût de l’outil.",
    link:"Identifier les tâches à automatiser", slug:"automatisation"
  },
  {
    name:"Faisabilité", question:"Combien de ventes pour atteindre l’équilibre ?",
    context:"Votre projet supporte 30 000 DH de charges fixes par mois. Chaque vente laisse 150 DH après les coûts variables. Le seuil est de 200 ventes.",
    input:"Ventes par mois",unit:"ventes",initial:160,max:320,step:10,
    result:(n:number)=>n*150-30000, suffix:"DH", caption:"Résultat mensuel dans cette simulation",
    formula:"Ventes × 150 DH − 30 000 DH de charges fixes",
    advice:(n:number)=>n<200 ? "Il manque "+(200-n)+" ventes par mois. Votre équipe peut-elle traiter ce volume supplémentaire ?" : n===200 ? "Vous couvrez exactement vos charges. Testez une baisse des ventes avant d’investir." : "Vous dépassez le seuil de "+(n-200)+" ventes. Vérifiez si la capacité de production et la demande le permettent.",
    link:"Étudier la faisabilité de mon projet", slug:"business-plans"
  }
];

export function DecisionExamples(){
  const [active,select]=useState(0);
  const [values,update]=useState(cases.map(c=>c.initial));
  const item=cases[active], value=values[active], total=item.result(value);
  return <section className={styles.demo} id="simulations" aria-labelledby="demo-title">
    <div className="container">
      <p className={styles.kicker}>Simulations interactives</p>
      <h2 id="demo-title">Testez une décision avant de la prendre.</h2>
      <div className={styles.choices} role="group" aria-label="Choisir un exemple">
        {cases.map((c,i)=><button key={c.slug} type="button" aria-pressed={active===i} onClick={()=>select(i)}>{c.name}</button>)}
      </div>
      <div className={styles.panel}>
        <div>
          <h3>{item.question}</h3><p>{item.context}</p>
          <label htmlFor="hypothese">{item.input}<strong>{value} {item.unit}</strong></label>
          <input id="hypothese" type="range" min="0" max={item.max} step={item.step} value={value} aria-valuetext={value+" "+item.unit} onChange={e=>update(values.map((v,i)=>i===active?Number(e.target.value):v))}/>
          <small>Exemple chiffré à titre indicatif. Ajustez le curseur pour comparer les scénarios.</small>
        </div>
        <div className={styles.result}>
          <span>{item.caption}</span>
          <output htmlFor="hypothese">{total.toLocaleString("fr-FR",{maximumFractionDigits:1})} {item.suffix}</output>
          <small>{item.formula}</small>
          <p>{item.advice(value)}</p>
          <Link href={"/prestations/"+item.slug}>{item.link} →</Link>
        </div>
      </div>
    </div>
  </section>;
}
