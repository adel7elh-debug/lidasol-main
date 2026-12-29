"use client";

import {Prism} from "./Prism";
import {useEffect, useRef, useState} from "react";
import Link from "next/link";
import styles from "./DecisionExamples.module.css";

const cases = [
  {
    name:"Rentabilité", question:"Puis-je accorder cette remise ?",
    context:"Pour une mission à 10 000 DH HT, vos coûts directs sont de 8 000 DH. Quel montant reste-t-il pour couvrir vos charges fixes ?",
    presets:[0,10,20,25], labels:["Vente HT","Coûts directs","Marge"],
    bars:(n:number,result:number)=>[10000-100*n,8000,result],
    limits:[-500,10000],
    input:"Remise sur le devis", unit:"%", initial:10, max:25, step:1,
    result:(n:number)=>2000-100*n, suffix:"DH", caption:"Marge sur coûts directs",
    formula:"Prix HT après remise − 8 000 DH de coûts directs",
    advice:(n:number)=> n>20 ? "La mission ne couvre plus ses coûts directs. Revoyez le prix ou le contenu du devis." : n===20 ? "Toute la marge est absorbée. Il ne reste rien pour les charges fixes." : n===0 ? "Vous conservez toute la marge initiale. Vérifiez aussi votre part de charges fixes." : "La remise absorbe "+(n*5)+" % de votre marge initiale. Comparez ce coût à la contrepartie proposée par le client.",
    link:"Calculer mes coûts et mes marges", slug:"couts-rentabilite"
  },
  {
    name:"Automatisation", question:"Combien de temps puis-je récupérer ?",
    context:"Votre équipe traite 80 dossiers par mois. Estimez le nombre de minutes que vous pourriez économiser par dossier après vérification.",
    presets:[0,6,15,30], labels:["20 dossiers","40 dossiers","80 dossiers"],
    bars:(_:number,result:number)=>[result/4,result/2,result],
    limits:[0,40],
    input:"Temps gagné par dossier", unit:"min", initial:6, max:30, step:1,
    result:(n:number)=>80*n/60, suffix:"h / mois", caption:"Temps potentiellement disponible",
    formula:"80 dossiers × minutes économisées ÷ 60",
    advice:(n:number)=>n===0 ? "Si vous ne gagnez pas de temps, vérifiez si la réduction des erreurs justifie le projet." : "Chronométrez quelques dossiers réels, contrôle compris. Comparez ensuite la valeur de ces heures au coût de l’outil.",
    link:"Identifier les tâches à automatiser", slug:"automatisation"
  },
  {
    name:"Faisabilité", question:"Combien de ventes pour atteindre l’équilibre ?",
    context:"Votre projet supporte 30 000 DH de charges fixes par mois. Chaque vente laisse 150 DH après les coûts variables. Le seuil est de 200 ventes.",
    presets:[0,160,200,320], labels:["Marge totale","Charges fixes","Résultat"],
    bars:(n:number,result:number)=>[n*150,30000,result],
    limits:[-30000,48000],
    input:"Ventes par mois",unit:"ventes",initial:160,max:320,step:10,
    result:(n:number)=>n*150-30000, suffix:"DH", caption:"Résultat mensuel dans cette simulation",
    formula:"Ventes × 150 DH − 30 000 DH de charges fixes",
    advice:(n:number)=>n<200 ? "Il manque "+(200-n)+" ventes par mois. Votre équipe peut-elle traiter ce volume supplémentaire ?" : n===200 ? "Vous couvrez exactement vos charges. Testez une baisse des ventes avant d’investir." : "Vous dépassez le seuil de "+(n-200)+" ventes. Vérifiez si la capacité de production et la demande le permettent.",
    link:"Étudier la faisabilité de mon projet", slug:"business-plans"
  }
];

const amount = new Intl.NumberFormat("fr-FR",{maximumFractionDigits:1});

function Counter({total,unit}:{total:number;unit:string}){
  const [initial]=useState(total);
  const visual=useRef<HTMLSpanElement>(null);
  const last=useRef(total);
  useEffect(()=>{
    const node=visual.current;
    if(!node) return;
    const from=last.current;
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    if(motion.matches || from===total){
      last.current=total;
      node.textContent=amount.format(total);
      return;
    }
    const start=performance.now();
    let frame=0;
    function advance(now:number){
      const p=motion.matches?1:Math.min(1,Math.max(0,(now-start)/240));
      last.current=p===1?total:total+(from-total)*(1-p)**3;
      node!.textContent=amount.format(last.current);
      if(p<1)frame=requestAnimationFrame(advance);
    }
    frame=requestAnimationFrame(advance);
    return ()=>cancelAnimationFrame(frame);
  },[total]);
  return <output htmlFor="hypothese" aria-label={amount.format(total)+" "+unit}
    data-negative={total<0}><span aria-hidden="true" ref={visual}>{amount.format(initial)}</span> {unit}</output>;
}

export function DecisionExamples(){
  const [active,select]=useState(0);
  const [values,update]=useState(cases.map(c=>c.initial));
  const item=cases[active], value=values[active], total=item.result(value);
  const [low,high]=item.limits, scale=high-low, zero=-low/scale;
  const bars=item.bars(value,total);
  const setValue=(n:number)=>update(old=>old.map((v,i)=>i===active?n:v));
  return <section className={styles.demo} id="simulations" aria-labelledby="demo-title">
    <div className="container">
      <p className={styles.kicker}>Simulations interactives</p>
      <h2 id="demo-title">Testez une décision avant de la prendre.</h2>
      <div className={styles.choices} role="group" aria-label="Choisir un exemple">
        {cases.map((c,i)=><button key={c.slug} type="button" aria-pressed={active===i} onClick={()=>select(i)}>{c.name}</button>)}
      </div>
      <div className={styles.panel}>
        <div className={styles.controls}>
          <div>
          <h3>{item.question}</h3><p>{item.context}</p>
          <label htmlFor="hypothese">{item.input}<strong>{value} {item.unit}</strong></label>
          <input id="hypothese" type="range" min="0" max={item.max} step={item.step} value={value} aria-valuetext={value+" "+item.unit} onChange={e=>setValue(Number(e.target.value))}/>
          <div className={styles.presets} role="group" aria-label="Hypothèses rapides">
            {item.presets.map(n=><button key={n} type="button" aria-pressed={value===n} onClick={()=>setValue(n)}>
              {n}{active===0?" %":active===1?" min":""}
            </button>)}
          </div>
          <small>Exemple fictif. Déplacez le curseur ou choisissez une valeur.</small>
          </div>
          <p className={styles.advice}>{item.advice(value)}</p>
        </div>
        <div className={styles.result}>
          <span>{item.caption}</span>
          <Counter key={item.slug} total={total} unit={item.suffix}/>
          <small>{item.formula}</small>
          <div className={styles.comparison} key={"chart-"+item.slug} role="group" aria-label={"Comparaison en "+(active===1?"heures par mois":"dirhams")}>
            <div className={styles.baseline} style={{bottom:zero*100+"%"}} aria-hidden="true"/>
            {bars.map((n,i)=><div key={item.labels[i]} className={styles.column}>
              <span>{item.labels[i]}</span>
              <b data-negative={n<0}>{amount.format(n)} {active===1?"h":"DH"}</b>
              <Prism ratio={n/scale} zero={zero} tone={n<0?"coral":i===2?"gold":i===1?"ice":"blue"}/>
            </div>)}
          </div>
          <Link href={"/prestations/"+item.slug}>{item.link}&nbsp;→</Link>
        </div>
      </div>
    </div>
  </section>;
}
