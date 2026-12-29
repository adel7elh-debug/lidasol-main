import css from "./Prism.module.css";

// The front face starts at the shared zero line, even for negative values.
export function Prism({ratio,zero=0,tone="blue"}:{
  ratio:number;zero?:number;tone?:"blue"|"gold"|"coral"|"ice"
}){
  return <span className={css.volume} data-tone={tone} data-zero={ratio===0} aria-hidden="true"
    style={{height:Math.abs(ratio)*100+"%",bottom:(zero+Math.min(0,ratio))*100+"%"}}>
    <span className={css.solid}><i/><i/></span>
  </span>;
}
