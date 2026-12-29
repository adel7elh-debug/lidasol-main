"use client";
import Link from "next/link";
import {useState} from "react";
import styles from "./benefits.module.css";

export function Diagnostic({questions,contact}:{questions:string[][];contact:string}){
  const [chosen,setChosen]=useState<number[]>([]);
  return <section className={styles.quiz} id="priorites">
    <div><span>Auto-évaluation</span><h2>Que constatez-vous chez vous ?</h2>
    <p>Cochez les situations qui vous concernent pour obtenir des pistes d’action. Vos réponses restent sur cet écran.</p></div>
    <div>{questions.map(([q],i)=><label key={q}><input type="checkbox" checked={chosen.includes(i)} onChange={()=>setChosen(current=>current.includes(i)?current.filter(v=>v!==i):[...current,i])}/>{q}</label>)}
    <div aria-live="polite">{chosen.length>0 && <div className={styles.advice}><h3>Vos premières actions</h3>
    <ol>{chosen.map(i=><li key={i}>{questions[i][1]}</li>)}</ol>
    <Link href={contact}>Parler de cette priorité avec NOVALIDA →</Link>
    <button type="button" onClick={()=>setChosen([])}>Effacer mes choix</button></div>}</div></div>
  </section>
}
