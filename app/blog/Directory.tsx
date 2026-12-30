"use client";
import { Children, useState, type ReactNode } from "react";
import { Search } from "lucide-react";

function normalize(s: string) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
}

export function Directory({ items, children }: {
  items: { slug: string, sector: boolean, keywords: string }[], children: ReactNode,
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(0);
  const words = normalize(query).split(" ");
  const cards = Children.toArray(children);
  const matches = items.map((item,i)=>({...item, card:cards[i]}))
    .filter(item=>(filter===0 || item.sector===(filter===1)) && words.every(word=>normalize(item.keywords).includes(word)));
  const home = !normalize(query) && !filter;
  return <>
    <div className="journal-tools" id="articles">
      <div role="group" aria-label="Filtrer les publications">
        {["Tous", "Par secteur", "Méthodes PME"].map((label,i)=><button type="button" key={label} aria-pressed={filter===i} onClick={()=>setFilter(i)}>{label}</button>)}
      </div>
      <label><Search size={18} aria-hidden="true"/><input type="search" aria-label="Rechercher un article" placeholder="Chercher un sujet ou un secteur" value={query} onChange={e=>setQuery(e.target.value)}/></label>
    </div>
    <p className="journal-count" role="status">{home ? "À la une" : matches.length+" article"+(matches.length===1 ? "" : "s")}</p>
    {home && <div className="lead-story">{cards[0]}</div>}
    {!matches.length && <div className="journal-empty">Aucun résultat pour cette recherche. <button type="button" onClick={()=>{setQuery("");setFilter(0)}}>Afficher tous les articles</button></div>}
    <div className="article-grid">{matches.slice(home?1:0).map(m=><div key={m.slug}>{m.card}</div>)}</div>
  </>;
}
