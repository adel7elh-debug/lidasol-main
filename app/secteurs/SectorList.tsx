import { Scene } from "../_components/Scene";
import Link from "next/link";
import {sectors} from "../_data/sectors";
import css from "./sector.module.css";
export function SectorList({index=false}:{index?:boolean}){
 const Heading=index?"h1":"h2";
 return <section className={css.block} id="secteurs"><div className="container">
  <p className="eyebrow eyebrow-dark">NOVALIDA · Maroc</p>
  <Heading>Quel est votre secteur ?</Heading>
  <div className={css.grid}>{sectors.map((s,i)=><Link data-lift="" href={"/secteurs/"+s.slug} key={s.slug} className={css.card}>
   <div className={css.art}><small>0{i+1}</small><Scene model={s.slug} place="tile" label={s.name}/><span aria-hidden="true">↗</span></div><h3>{s.name}</h3><p>{s.title}</p>
  </Link>)}</div>
 </div></section>
}
