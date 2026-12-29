"use client";

import { useState, type PointerEvent } from "react";
import {Prism} from "./Prism";
import css from "./FinanceHero.module.css";

const months = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin"];
const shortMonths = ["Janv.", "Févr.", "Mars", "Avr.", "Mai", "Juin"];
// Illustrative monthly figures, not company accounts.
const sales = [46000, 68000, 55000, 86000, 79000, 112000];
const costs = [39000, 51000, 48000, 62000, 56000, 76000];
const series = [
  { name: "Chiffre d’affaires", data: sales, max: 120000 },
  { name: "Charges", data: costs, max: 80000 },
  { name: "Résultat", data: sales.map((sale, i) => sale - costs[i]), max: 40000 },
];
const format = (n: number) => n.toLocaleString("fr-FR", {maximumFractionDigits: 1});
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Brand() {
  function tilt(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== "mouse" || still()) return;
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    button.style.setProperty("--turn", (x * 46 - 23).toFixed(1) + "deg");
    button.style.setProperty("--lift", (16 - y * 32).toFixed(1) + "deg");
  }
  return <div className={css.stage}>
    <div className={css.orbit} aria-hidden="true"><i/><i/></div>
    <button type="button" className={css.logo} aria-label="Animer le logo NOVALIDA Conseil & Management"
      onPointerMove={tilt}
      onPointerLeave={({currentTarget})=>{currentTarget.style.removeProperty("--turn");currentTarget.style.removeProperty("--lift")}}
      onClick={({currentTarget})=>{
        const model = currentTarget.firstElementChild;
        if (!model || still()) return;
        model.getAnimations().forEach(a=>a.cancel());
        model.animate([{transform:"rotateY(-11deg)"},{transform:"rotateY(26deg) rotateX(9deg)"},{transform:"rotateY(-25deg) rotateX(-6deg)"},{}],{duration:1350,easing:"ease-in-out"});
      }}>
      <span className={css.model} aria-hidden="true">
        {Array.from({length:12},(_,i)=><i key={i} style={{transform:"translateZ("+(i-11)+"px)"}}/>)}
        <span className={css.face}/>
      </span>
    </button>
  </div>;
}

export function FinanceHero(){
  const [columns,setColumns]=useState(false);
  const [metric, setMetric] = useState(0);
  const [month, setMonth] = useState(5);
  const current = series[metric];
  const previous = current.data[month-1];
  const value = current.data[month];
  const delta = previous ? (value-previous)*100/previous : 0;
  const change = month ? (delta>0?"+":"")+format(delta)+" % par rapport à "+months[month-1].toLowerCase() : "Premier mois de la période";
  const heights = current.data.map(n=>100-100*n/current.max);
  const line = heights.reduce((path,y,i)=>i===0 ? "M 0 "+y :
    path+" C "+(i*100-60)+" "+heights[i-1]+" "+(i*100-40)+" "+y+" "+(i*100)+" "+y,"");
  return <div className={css.visual}>
    <Brand/>
    <section data-interactive-board="" className={css.board} aria-label="Tableau de bord financier interactif">
      <div className={css.head}>
        <strong><svg viewBox="0 0 18 18" width="17" height="17" fill="currentColor" aria-hidden="true"><rect y="9" width="4" height="8" rx="1"/><rect x="7" y="4" height="13" width="4" rx="1"/><rect x="14" width="4" height="17" rx="1"/></svg>Tableau de bord interactif</strong>
        <span>Exemple en DH</span>
      </div>
      <div className={css.metrics} role="group" aria-label="Choisir l’indicateur à afficher">
        {series.map((s,i)=><button type="button" key={s.name} aria-pressed={metric===i}
          onClick={()=>setMetric(i)}><span>{s.name}</span><b>{format(s.data[month])}</b></button>)}
      </div>
      <div className={css.graph}>
        <div className={css.plot} aria-hidden="true">
          {[0,1,2].map(i=><span key={i} className={css.tick} style={{top:i*50+"%"}} data-label={format(current.max*(1-i/2))}/>)}
          {!columns && <><svg key={metric} viewBox="0 0 500 100" preserveAspectRatio="none" fill="none">
            <defs><linearGradient id="nv-area" x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#ffcc74" stopOpacity=".35"/><stop offset="1" stopColor="#ebb565" stopOpacity=".01"/>
            </linearGradient></defs>
            <path d={line+" V 100 H 0 Z"} fill="url(#nv-area)"/>
            <path d={line} stroke="#f7c572" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke"/>
          </svg>
          <i className={css.cursor} style={{left:month*20+"%",top:heights[month]+"%"}}/></>}
        </div>
        <div className={css.months} role="group" aria-label="Choisir le mois">
          {months.map((label,i)=><button type="button" key={label} aria-pressed={month===i}
            aria-label={label+" • "+current.name+" "+format(current.data[i])+" DH"}
            onClick={()=>setMonth(i)} onPointerEnter={e=>{if(e.pointerType==="mouse")setMonth(i)}}>
            {columns ? <Prism ratio={current.data[i]/current.max} tone={month===i?"gold":"blue"}/> : <i style={{top:heights[i]+"%"}}/>}<span>{shortMonths[i]}</span></button>)}
        </div>
      </div>
      <div className={css.summary}>
      <div className={css.note} aria-live="polite" aria-atomic="true">
        <span className={css.sr}>{current.name} {format(value)} DH. </span>
        <b>{months[month]}</b><span>{change}</span>
      </div>
      <button type="button" className={css.toggle} aria-label={columns?"Afficher la courbe":"Afficher les barres 3D"} onClick={()=>setColumns(!columns)}>
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
          <path d={columns?"M1 13L6 6L10 9L15 2":"M3 15V9M8 15V5M13 15V1"}/>
        </svg>
        {columns?"Courbe":"Barres 3D"}
      </button>
      </div>
    </section>
  </div>;
}
