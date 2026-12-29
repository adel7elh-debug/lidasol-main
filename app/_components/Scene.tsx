"use client";
import { useEffect, useRef } from "react";
import css from "./Scene.module.css";

type Props = { model:string; label:string; place:"pole"|"tile"|"hero" };

export function Scene({model,label,place}:Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas = ref.current;
    if (!canvas) return;
    const wrapper = canvas.parentElement!;
    const target = place==="tile" ? wrapper.closest("a")! : wrapper;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const scale = Math.min(2,window.devicePixelRatio || 1);
    canvas.width = Math.round(200*scale);
    canvas.height = Math.round(166*scale);
    ctx.scale(scale,scale);
    let render:typeof import("./models").draw | undefined;
    let disposed=false, visible=false, frame=0, played=false;
    function stop(){
      cancelAnimationFrame(frame);
      frame=0;
    }
    function paint(t:number) {
      render?.(ctx!,model,t);
    }
    function play(){
      if (!render || !visible || frame || document.hidden || reduced.matches) return;
      const start=performance.now();
      let last=-100;
      function tick(now:number){
        const t=Math.min(1,(now-start)/2300);
        if (t>=1) {
          paint(1);
          frame=0;
          return;
        }
        if(now-last>=32) {
          paint(Math.max(0,t));
          last=now;
        }
        frame=requestAnimationFrame(tick);
      }
      frame=requestAnimationFrame(tick);
    }
    function refresh(){
      if (wrapper instanceof HTMLButtonElement) wrapper.disabled = reduced.matches;
      if(!visible || document.hidden){stop();return}
      if(!render) return;
      stop();
      paint(1);
      if (!played) play();
      played=true;
    }
    function hover(e:PointerEvent){if(e.pointerType==="mouse")play()}
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      if(!visible || render) { refresh(); return; }
      import("./models").then(module=>{
        if(disposed) return;
        render=module.draw;
        refresh();
      }).catch(()=>{wrapper.hidden=true});
    });
    observer.observe(canvas);
    target.addEventListener("pointerenter",hover);
    target.addEventListener("focus",play);
    if(place!=="tile")target.addEventListener("click",play);
    document.addEventListener("visibilitychange",refresh);
    reduced.addEventListener("change",refresh);
    return ()=>{
      disposed=true;
      observer.disconnect();
      stop();
      target.removeEventListener("pointerenter",hover);
      target.removeEventListener("focus",play);
      target.removeEventListener("click",play);
      document.removeEventListener("visibilitychange",refresh);
      reduced.removeEventListener("change",refresh);
    };
  },[model,place]);
  const art=<canvas ref={ref} width="200" height="166" data-model={model} aria-hidden="true"/>;
  if(place==="tile")return <div className={css.tile} aria-hidden="true">{art}</div>;
  return <button className={css[place]} type="button" aria-label={"Rejouer l’animation 3D · "+label}>
    {art}
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/></svg>
  </button>;
}
