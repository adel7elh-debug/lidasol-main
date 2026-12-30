"use client";
import Link from "next/link";
import { useEffect,useState } from "react";
import { ArrowRight,ArrowLeft,Download,Check,RotateCcw } from "lucide-react";
import { axes,assess,choices,level,offsets,point,total,type Answer,type Result } from "./model";
import css from "./diagnostic.module.css";

const key="novalida-180-v1";
const initial=()=>Array<Answer>(total).fill(null);
const appointment="/contact?rdv=adil#diagnostic-form";
const sample=[80,50,90,60,40,70];

function Radar({scores}:{scores:number[]}){
  const vertices=(values:number[])=>values.map((v,i)=>point(i,1.12*v).join(",")).join(" ");
  return <svg viewBox="-190 -157 380 314" className={css.radar} aria-hidden="true">
    {[100,75,50,25].map(n=><polygon key={n} points={vertices(axes.map(()=>n))} fill="#a0dcff09" stroke="#7298af" strokeOpacity=".54"/>)}
    {scores.map((v,i)=>{
      const [x,y]=point(i,112);
      const [lx,ly]=point(i,144);
      return <g key={i}>
        <line x1="0" y1="0" x2={x} y2={y} stroke="#7298af" strokeOpacity=".6"/>
        <text textAnchor="middle" x={lx} y={ly-2} fill="#e2edf6" fontSize="14">{axes[i].short}</text>
        <text textAnchor="middle" x={lx} y={ly+13} fontWeight="700" fontSize="14" fill="#ffd489">{v}%</text>
      </g>;
    })}
    <polygon points={vertices(scores)} fill="#e9b34e42" stroke="#ffcb73" strokeWidth="2.5" strokeLinejoin="round"/>
    {scores.map((v,i)=>{const [cx,cy]=point(i,1.12*v);return <circle key={i} cx={cx} cy={cy} r="4.2" fill="#ffdb91" stroke="#102e46" strokeWidth="1.5"/>})}
  </svg>;
}
function Results({report,change,reset}:{report:Result;change:(n:number)=>void;reset:()=>React.ReactNode}){
  const [busy,setBusy]=useState(false);
  const [failed,setFailed]=useState(false);
  const [company,setCompany]=useState("");
  async function download(){
    setBusy(true);setFailed(false);
    try{
      const {saveReport}=await import("./report");
      await saveReport(report,company.trim());
    }catch{setFailed(true)}
    finally{setBusy(false)}
  }
  const strong=report.rows.filter(r=>r.score>=80);
  const weak=report.rows.filter(r=>r.score<60);
  return <>
    <p className={css.tag}>Diagnostic 180° · Résultats</p>
    <div className={css.resultTitle}>
      <h1>Votre bilan de gestion</h1>
      <a href="#rapport-pdf" className={css.secondary}><Download size={17} aria-hidden="true"/>Accéder au PDF</a>
    </div>
    <div className={css.layout}>
      <div className={css.dark}>
        <div className={css.score}><strong>{report.score}</strong> / 100</div>
        <div className={css.status}>{report.score>=80?"Pratiques bien établies":report.score>=60?"Pratiques à consolider":"Pratiques à structurer"}</div>
        <Radar scores={report.rows.map(r=>r.score)}/>
        <p>Le centre représente 0 %, le contour 100 %. Chaque axe a le même poids.</p>
      </div>
      <div className={css.panel}>
        <h2>Vos six axes</h2>
        <ul className={css.rows}>{report.rows.map(({axis,i,score})=><li key={i}>
          <div><strong>{axis.title}</strong><small>{level(score)}</small></div>
          <b>{score} %</b>
          <button type="button" onClick={()=>change(i)} aria-label={"Revoir "+axis.title}>Revoir</button>
        </li>)}</ul>
        <p>Vous avez obtenu {report.points} points sur {total*2}. Le score est ramené sur 100 et arrondi à l’entier le plus proche.</p>
        <details><summary>Comment lire ce bilan ?</summary>
          <p>Non = 0, En partie = 1, Oui = 2. Chaque axe rapporte jusqu’à 10 points. Sous 60 %, la pratique est à renforcer. De 60 à 79 %, elle est à consolider. À partir de 80 %, c’est un point fort.</p>
          <p>Ces repères indicatifs reposent sur vos déclarations. Ils ne constituent ni un audit ni une comparaison avec d’autres entreprises.</p>
        </details>
      </div>
    </div>
    <section className={css.plan}>
      <p className={css.tag}>Votre plan d’action</p>
      <h2>Trois actions pour les 30 prochains jours</h2>
      <p>{strong.length?"Points forts : "+strong.map(r=>r.axis.title).join(", ")+". ":"Aucun axe n’atteint encore 80 %. "}
        {weak.length?"À renforcer en priorité : "+weak.map(r=>r.axis.title).join(", ")+".":"Tous vos axes atteignent au moins 60 %."}</p>
      <ol>{report.actions.map((a,i)=><li key={i}><span>0{i+1}</span><div><strong>{a.title}</strong><small>{a.ref?"Question "+a.ref:"Suivi des acquis"}</small><p>{a.text}</p></div></li>)}</ol>
    </section>
    <section id="rapport-pdf" className={css.export}>
      <div><h2>Votre rapport PDF</h2><p>Votre bilan, les trois actions et le détail des 30 réponses. Le PDF est créé dans votre navigateur.</p></div>
      <div><label>Nom de l’entreprise (facultatif)<input autoComplete="off" maxLength={65} value={company} onChange={e=>setCompany(e.target.value)} dir="auto"/></label>
        <button className={css.primary} type="button" disabled={busy} onClick={download}><Download size={18} aria-hidden="true"/>{busy?"Préparation…":"Télécharger mon PDF"}</button>
        {failed&&<p role="alert">Le PDF n’a pas pu être créé. Réessayez depuis ce navigateur ou utilisez la fonction Imprimer.</p>}
      </div>
    </section>
    <div className={css.follow}><div><h2>Quelle action lancer en premier ?</h2>
      <p>Échangez avec Adil pendant 30 minutes, sans engagement. Vos réponses ne sont pas jointes à la demande.</p></div>
      <Link className={css.secondary} href={appointment}>Proposer un rendez-vous <ArrowRight size={17}/></Link></div>
    {reset()}
  </>;
}

export default function Diagnostic(){
  const [page,setPage]=useState(-1);
  const [answers,setAnswers]=useState<Answer[]>(initial);
  const [error,setError]=useState(false);
  const [confirm,setConfirm]=useState(false);
  const count=answers.filter(v=>v!==null).length;
  const axis=axes[page];
  const offset=offsets[page];
  const complete=count===total;
  useEffect(()=>{
    try{
      const saved=JSON.parse(sessionStorage.getItem(key)||"null");
      if(Array.isArray(saved)&&saved.length===total&&saved.every(v=>[null,0,1,2].includes(v))){
        const id=requestAnimationFrame(()=>setAnswers(current=>current.some(v=>v!==null)?current:saved));
        return ()=>cancelAnimationFrame(id);
      }
    }catch{/* Browsers may disable storage. */}
  },[]);
  function save(next:Answer[]){
    setAnswers(next);
    try{sessionStorage.setItem(key,JSON.stringify(next))}catch{/* Keep in memory only. */}
  }
  function jump(n:number){
    setPage(n);setError(false);setConfirm(false);
    requestAnimationFrame(()=>{
      document.getElementById("bilan-panel")?.focus({preventScroll:true});
      document.getElementById("bilan-panel")?.scrollIntoView({behavior:"instant",block:"start"});
    });
  }
  function reset(){
    if(!confirm)return <button className={css.reset} onClick={()=>setConfirm(true)}><RotateCcw size={15}/> Effacer mes réponses</button>;
    return <div className={css.confirm}><strong>Effacer les réponses de cet onglet ?</strong>
      <button onClick={()=>{save(initial());try{sessionStorage.removeItem(key)}catch{}jump(-1)}}>Oui, effacer</button>
      <button onClick={()=>setConfirm(false)}>Annuler</button></div>;
  }
  function next(){
    const missing=axis.items.findIndex((_,i)=>answers[offset+i]===null);
    if(missing>=0){
      setError(true);
      const first=document.getElementById("q"+(offset+missing));
      first?.scrollIntoView({block:"center",behavior:"instant"});
      first?.querySelector("input")?.focus({preventScroll:true});
      return;
    }
    jump(complete?axes.length:page+1);
  }
  return <div className={css.root}><div id="bilan-panel" tabIndex={-1} className={css.wrap}>
    {page===-1?<div className={css.intro}>
      <div>
        <p className={css.tag}>NOVALIDA · Auto-évaluation offerte</p>
        <h1>Diagnostic 180°</h1>
        <h2>Vos priorités pour ce mois</h2>
        <p>Répondez à 30 questions sur votre entreprise. Obtenez votre score sur 100, trois actions prioritaires et un rapport PDF.</p>
        <button className={css.primary} onClick={()=>jump(complete?axes.length:offsets.findIndex((start,i)=>answers.slice(start,start+axes[i].items.length).includes(null)))}>
          {complete?"Retrouver mon bilan":count?"Reprendre · "+count+"/30":"Commencer le diagnostic"} <ArrowRight size={19}/>
        </button>
        <p className={css.note}>Sans inscription. Vos réponses restent dans cet onglet. Vous pouvez les effacer à tout moment.</p>
        {count>0&&reset()}
        <Link href={appointment} className={css.alternative}>Échanger avec Adil · 30 min offertes →</Link>
      </div>
      <div className={css.dark}><div className={css.badge}>Exemple de bilan · Données fictives</div><Radar scores={sample}/><p>Du centre vers l’extérieur, le graphique indique les pratiques à renforcer et les points forts.</p></div>
    </div>:page===axes.length&&complete?<Results report={assess(answers)} change={jump} reset={reset}/>:<>
    <p className={css.tag}>Diagnostic 180° · Axe {page+1} sur 6</p>
    <h1>{axis.title}</h1>
    <div className={css.progress}><progress value={count} max={total} aria-label="Questions renseignées"/><strong aria-live="polite">{count} / {total}</strong></div>
    <p>Répondez selon vos pratiques actuelles. Choisissez « En partie » si la pratique est irrégulière ou incomplète.</p>
    <div className={css.steps}>
      <div className={css.panel}>
        {axis.items.map(([question],i)=>{
          const id=offset+i;
          return <fieldset key={id} id={"q"+id} data-missing={error&&answers[id]===null}>
            <legend><span>{String(id+1).padStart(2,"0")}</span> {question.replace(" ?", " ?")}</legend>
            <div className={css.options}>{choices.map((choice,j)=><label key={j}>
              <input type="radio" name={"answer"+id} checked={answers[id]===j} onChange={()=>{
                const updated=[...answers];updated[id]=j as Answer;save(updated);
              }}/><span>{choice}</span>
            </label>)}</div>
          </fieldset>;
        })}
        {error&&axis.items.some((_,i)=>answers[offset+i]===null)&&<p role="alert" className={css.error}>Répondez aux questions signalées pour continuer.</p>}
        <div className={css.actions}><button className={css.secondary} onClick={()=>jump(page-1)}><ArrowLeft size={16}/>{page?"Précédent":"Accueil"}</button>
          <button className={css.primary} onClick={next}>{complete||page===5?"Voir mon bilan":"Continuer"}<ArrowRight size={17}/></button></div>
      </div>
      <aside className={css.guide}>
        <h2>Votre parcours</h2>
        {axes.map((a,i)=>{
          const done=a.items.every((_,j)=>answers[offsets[i]+j]!==null);
          return <button key={i} disabled={!done||page===i} aria-current={page===i?"step":undefined} onClick={()=>jump(i)}>
            <span>{done?<Check size={16}/>:i+1}</span>{a.title}
          </button>;
        })}
        <p>Un « Oui » vaut 2 points, « En partie » 1 point et « Non » 0. Les six axes comptent à parts égales.</p>
      </aside>
    </div>{reset()}</>}
  </div></div>;
}
