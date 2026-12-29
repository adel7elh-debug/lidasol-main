import Link from "next/link";
import {sectors} from "../_data/sectors";
import css from "./sector.module.css";
export function SectorList({index=false}:{index?:boolean}){
 const Heading=index?"h1":"h2";
 return <section className={css.block} id="secteurs"><div className="container">
  <p className="eyebrow eyebrow-dark">NOVALIDA · Maroc</p>
  <Heading>Quel est votre secteur ?</Heading>
  <div className={css.grid}>{sectors.map((s,i)=><Link href={"/secteurs/"+s.slug} key={s.slug}>
   <small>0{i+1} ↗</small><h3>{s.name}</h3><p>{s.title}</p>
  </Link>)}</div>
 </div></section>
}
