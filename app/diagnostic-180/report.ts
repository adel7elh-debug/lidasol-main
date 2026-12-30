import { CONTACT_EMAIL } from "@/app/_lib/site";
import { choices,level,point,type Result } from "./model";

// A4 in points. Only the logo and optional free-form company name are rasterized.
// The questions, scores, recommendations and radar remain searchable text or vector paths.
const H=842, navy="082745", muted="425C74", gold="895813", ink="103759", pale="F0F5F9", white="FFFFFF";
const num=(v:number)=>String(Math.round(v*100)/100);
const rgb=(hex:string)=>[0,2,4].map(i=>num(parseInt(hex.slice(i,i+2),16)/255)).join(" ");
const cp:Record<string,number>={"’":146,"‘":145,"–":150,"—":151,"œ":156,"Œ":140,"…":133," ":32};
const literal=(s:string)=>Array.from(s,c=>cp[c]??c.charCodeAt(0)).map(code=>
  (code>126||code<32||[40,41,92].includes(code))?"\\"+(code>255?63:code).toString(8).padStart(3,"0"):String.fromCharCode(code)).join("");

function makePage(){
  let data="";
  function box(x:number,y:number,w:number,h:number,color:string){
    data+=rgb(color)+" rg "+[x,H-y-h,w,h].map(num).join(" ")+" re f\n";
  }
  function text(s:string,x:number,y:number,size=10,bold=false,color=navy){
    data+="BT /"+(bold?"B":"R")+" "+size+" Tf "+rgb(color)+" rg "+num(x)+" "+num(H-y)+" Td ("+literal(s)+") Tj ET\n";
  }
  function wrap(s:string,x:number,y:number,max:number,size=10,color=muted){
    // Budget wide glyphs conservatively for Helvetica.
    let line="",w=0;
    for(const word of s.split(" ")){
      const dw=Array.from(word).reduce((a,c)=>a+(/[mwMW@%]/.test(c)?.9:/[iljI'.,’]/.test(c)?.27:/[A-ZÀ-Ü]/.test(c)?.73:.55),0)*size;
      if(line&&w+dw>max){text(line,x,y,size,false,color);line="";w=0;y+=size+3}
      line+=(line?" ":"")+word;w+=dw+.29*size;
    }
    if(line)text(line,x,y,size,false,color);
  }
  function line(points:number[][],color:string,width:number,fill?:string){
    data+=rgb(color)+" RG "+width+" w "+(fill?rgb(fill)+" rg ":"")
      +points.map(([x,y],i)=>num(x)+" "+num(H-y)+(i?" l":" m")).join(" ")+(fill?" h B\n":" S\n");
  }
  function brand(){
    data+="q 515 0 0 40 40 790 cm /Brand Do Q\n";
  }
  return {box,text,line,wrap,brand,content:()=>data};
}
type Page=ReturnType<typeof makePage>;

function radar(p:Page,result:Result){
  const pos=(i:number,r:number)=>{const [x,y]=point(i,r);return [431+x,226+y]};
  for(const r of [69,51.75,34.5,17.25]){
    const path=result.rows.map((_,i)=>pos(i,r));
    p.line([...path,path[0]],"AFBFCC",.55);
  }
  result.rows.forEach(({i})=>p.line([[431,226],pos(i,69)],"A6B8C9",.5));
  const series=result.rows.map(({score,i})=>pos(i,score*.69));
  p.line(series,"9C670D",1.6,"FCE5B0");
  series.forEach(([x,y])=>p.box(x-2.1,y-2.1,4.2,4.2,navy));
  result.rows.forEach(({i})=>{
    const [x,y]=pos(i,81);p.text("0"+(i+1),x-6,y+3,9,true);
  });
}

function pages(report:Result){
  const date=new Intl.DateTimeFormat("fr-FR",{timeZone:"Africa/Casablanca"}).format(new Date());
  const output=Array.from({length:3},(_,index)=>{
    const p=makePage();
    p.brand();p.box(40,59,515,1,"D5AA5B");
    p.text("DIAGNOSTIC 180°    /    "+(index?"DÉTAIL DES RÉPONSES":"BILAN DE GESTION"),40,82,10,true,gold);
    p.text(date,493,82,10,false,muted);
    p.box(40,793,515,1,"CEDAE4");
    p.text("NOVALIDA Conseil & Management",40,811,9,true);
    p.text("www.novalida.com     /     +212 663 667 848",235,811,9,false,muted);
    p.text("0"+(index+1)+" / 03",518,811,9,true);
    return p;
  });
  const p=output[0];
  p.text("Votre entreprise en six axes",40,114,23,true);
  p.box(40,131,219,74,navy);
  p.text("SCORE GLOBAL",54,152,9,true,"FFDA89");
  p.text(report.score+" / 100",54,186,26,true,white);
  p.text(report.points+" pts sur 60",171,184,10,false,white);
  radar(p,report);
  p.text("Centre 0 %    /    Contour 100 %",362,331,9,false,muted);
  report.rows.forEach(({axis,i,score})=>{
    const y=227+i*19;
    p.text("0"+(i+1),40,y,9,true,gold);p.text(axis.title,61,y,10,true);
    p.text(score+" %",215,y,10,true);p.text(level(score),259,y,9.5,false,muted);
  });
  p.box(40,347,515,65,pale);
  p.text("Lecture du bilan",52,365,10,true);
  p.text("Moins de 60 % : à renforcer    /    60 à 79 % : à consolider    /    80 % et plus : point fort",52,382,10,false,ink);
  p.text("Chaque axe compte pour un sixième du score. La moyenne est arrondie à l’entier le plus proche.",52,398,10,false,muted);
  p.text("Trois actions pour les 30 prochains jours",40,448,18,true);
  report.actions.forEach((action,i)=>{
    const y=464+i*78;
    p.box(40,y,3,64,"D9AB58");
    p.text("0"+(i+1)+"    "+action.title,54,y+14,11,true);
    p.text(action.ref?"Question "+action.ref:"Suivi des acquis",467,y+14,9,true,gold);
    p.wrap(action.text,54,y+32,489,10.5);
  });
  p.box(40,703,515,57,navy);
  p.text("Pour choisir une première action avec Adil Elhaddioui",54,724,11,true,white);
  p.text(`Échange offert de 30 minutes   /   www.novalida.com/contact   /   ${CONTACT_EMAIL}`,54,744,10,false,"FFE0A0");
  p.text("Auto-évaluation indicative fondée sur vos réponses. Ce bilan ne remplace pas un audit.",40,779,9.5,false,muted);
  for(const idx of [1,2]){
    const page=output[idx],start=(idx-1)*3;
    page.text("Questions "+(start*5+1)+" à "+(start*5+15),40,115,21,true);
    page.text("Non = 0 point     /     En partie = 1 point     /     Oui = 2 points",40,137,10,false,muted);
    report.rows.slice(start,start+3).forEach(({axis,i,score,values},k)=>{
      const y=154+208*k;
      page.box(40,y,515,28,navy);
      page.text("0"+(i+1)+"     "+axis.title,51,y+18,11,true,white);
      page.text(score+" %",500,y+18,11,true,"FFDA89");
      axis.items.forEach(([q],j)=>{
        const line=y+28+j*33;
        if(j%2===0)page.box(40,line,515,33,pale);
        page.text(String(i*5+j+1).padStart(2,"0"),50,line+15,9,true,gold);
        page.wrap(q,72,line+13,393,9.65,ink);
        page.text(choices[values[j]],477,line+19,9.5,true);
      });
    });
    page.text("Score par axe = points obtenus sur les cinq questions ÷ 10 × 100.",40,782,9.5,false,muted);
  }
  return output.map(pg=>pg.content());
}

async function letterhead(company:string){
  const canvas=document.createElement("canvas");
  canvas.width=1545;canvas.height=120;
  const c=canvas.getContext("2d");
  if(!c)throw new Error("Canvas");
  c.fillStyle="white";c.fillRect(0,0,1545,120);
  c.fillStyle="#082745";c.font="bold 40px Arial";
  const logo=new Image();
  logo.src="/novalida.webp";
  try{await logo.decode();c.drawImage(logo,0,0,186,120)}catch{c.fillText("NOVALIDA",0,75)}
  c.textAlign="right";c.font="bold 35px Arial";
  c.fillText(company||"Conseil & Management",1540,75,1220);
  return atob(canvas.toDataURL("image/jpeg",.94).split(",")[1]);
}

export async function saveReport(report:Result,company:string){
  const logo=await letterhead(company);
  const objects=[
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Count 3 /Kids [6 0 R 8 0 R 10 0 R] >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
    "<< /Type /XObject /Subtype /Image /Width 1545 /Height 120 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+logo.length+" >>\nstream\n"+logo+"\nendstream"
  ];
  for(const stream of pages(report)){
    objects.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /R 3 0 R /B 4 0 R >> /XObject << /Brand 5 0 R >> >> /Contents "+(objects.length+2)+" 0 R >>",
      "<< /Length "+stream.length+" >>\nstream\n"+stream+"endstream");
  }
  let pdf="%PDF-1.4\n%âãÏÓ\n";
  const offsets:string[]=[];
  objects.forEach((obj,i)=>{
    offsets.push(String(pdf.length).padStart(10,"0")+" 00000 n \n");
    pdf+=(i+1)+" 0 obj\n"+obj+"\nendobj\n";
  });
  const start=pdf.length,count=objects.length+1;
  pdf+="xref\n0 "+count+"\n0000000000 65535 f \n"+offsets.join("")+"trailer\n<< /Size "+count+" /Root 1 0 R >>\nstartxref\n"+start+"\n%%EOF\n";
  const bytes=Uint8Array.from(pdf,c=>c.charCodeAt(0));
  const link=document.createElement("a");
  const url=URL.createObjectURL(new Blob([bytes],{type:"application/pdf"}));
  link.href=url;link.download="NOVALIDA-Diagnostic-180.pdf";
  document.body.appendChild(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}
