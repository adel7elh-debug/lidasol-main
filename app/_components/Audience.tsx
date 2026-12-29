"use client";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
import css from "./audience.module.css";
const id="G-GYS3XHS9NB",key="novalida-audience";
type MetricsWindow=Window & {dataLayer?:unknown[];gtag?:(...args:unknown[])=>void;"ga-disable-G-GYS3XHS9NB"?:boolean};
function preference(){
 try{return localStorage.getItem(key)}catch{return null}
}
let active=false,last="";
function start(path:string){
 const w=window as MetricsWindow;
 w["ga-disable-G-GYS3XHS9NB"]=false;
 if(!w.gtag){
  w.dataLayer=w.dataLayer||[];
  w.gtag=function(){
   // Google reads the native arguments object from dataLayer.
   // eslint-disable-next-line prefer-rest-params
   w.dataLayer!.push(arguments);
  };
  w.gtag("js",new Date());
  w.gtag("config",id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+path,page_referrer:""});
  const script=document.createElement("script");
  script.async=true;
  script.src="https://www.googletagmanager.com/gtag/js?id="+id;
  document.head.appendChild(script);
 }
 active=true;
 if(last!==path){
  w.gtag("event","page_view",{page_location:location.origin+path,page_referrer:last?location.origin+last:"",page_title:document.title});
  last=path;
 }
}
function stop(){
 active=false;
 last="";
 (window as MetricsWindow)["ga-disable-G-GYS3XHS9NB"]=true;
 for(const part of document.cookie.split(";")){
  const name=part.trim().split("=")[0];
  if(/^_ga(_|$)/.test(name))for(const scope of ["","; Domain="+location.hostname,"; Domain=lidasol.com"])document.cookie=name+"=; Max-Age=0; Path=/"+scope;
 }
}
export function track(name:"generate_lead"|"whatsapp_click"|"quote_click",kind?:string){
 if(active)(window as MetricsWindow).gtag?.("event",name,{page_location:location.origin+location.pathname,lead_type:kind});
}
export function Audience(){
 const path=usePathname();
 const [open,setOpen]=useState(false);
 useEffect(()=>{
  const init=()=>{
   const saved=preference();
   if(saved==="yes"||(!saved&&active))start(path);
   else if(saved==="no")stop();
   else setOpen(true);
  };
  init();
  function watch(e:MouseEvent){
   const a=e.target instanceof Element?e.target.closest("a"):null;
   if(!a)return;
   if(a.hostname==="wa.me")track("whatsapp_click");
   else if(a.pathname==="/contact"&&new URL(a.href).searchParams.has("devis"))track("quote_click");
  }
  document.addEventListener("click",watch,true);
  window.addEventListener("storage",init);
  return ()=>{document.removeEventListener("click",watch,true);window.removeEventListener("storage",init)};
 },[path]);
 function choose(yes:boolean){
  try{localStorage.setItem(key,yes?"yes":"no")}catch{}
  if(yes)start(path);else stop();
  setOpen(false);
 }
 return <><button className={css.settings} onClick={()=>setOpen(true)}>Cookies</button>
 {open&&<aside className={css.panel} aria-label="Mesure d’audience"><strong>Mesure d’audience</strong>
 <p>Avec votre accord, Google Analytics utilise des cookies pour mesurer les visites, les clics et les demandes. Modifiez votre choix en bas de page via « Cookies ».</p>
 <button onClick={()=>choose(false)}>Refuser</button><button onClick={()=>choose(true)}>Accepter</button></aside>}</>;
}
