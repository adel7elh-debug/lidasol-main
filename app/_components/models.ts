// Orthographic projection of small solid models. x/y are the floor, z is height.
// Draw back to front. Only visible faces of boxes and extrusions are painted.
type Point = [number,number,number];
type Pair = [number,number];
type Paint = string | CanvasGradient;
const {sin,cos,PI}=Math, tau=PI*2;
const navy=["#386687","#153c5c","#0b2848"];
const blue=["#86c9ed","#4186b3","#205784"];
const glass=["#c6f6ff","#67d4ec","#2b94c6"];
const gold=["#ffea9f","#efb34b","#af661d"];
const ivory=["#ffffff","#e6f1fb","#99b9d1"];
const ink="#071d36", light="#ffde91", aqua="#7af2ff";

export function draw(c:CanvasRenderingContext2D, model:string, t:number){
  c.clearRect(0,0,200,166);
  const ease=(v:number)=>.5-.5*cos(PI*Math.max(0,Math.min(v,1)));
  const cycle=ease(t), wave=sin(PI*t), pulse=sin(t*tau);
  const yaw=model==="location-automobile"?-.62+tau*cycle:-.46+.16*pulse;
  const ax=cos(yaw),ay=sin(yaw), pitch=model==="location-automobile"?.31:.4;
  const lift=cos(pitch), tilt=sin(pitch);
  const project=([x,y,z]:Point):Pair=>[100+x*ax-y*ay,119+(x*ay+y*ax)*tilt-z*lift];
  function path(points:Point[],color:Paint,stroke=0){
    c.beginPath();
    for(const p of points)c.lineTo(...project(p));
    if(stroke){
      c.strokeStyle=color;c.lineWidth=stroke;c.lineCap="round";c.lineJoin="round";c.stroke();
    } else {
      c.closePath();c.fillStyle=color;c.fill();
    }
  }
  function gradient(a:string,b:string,x=25,y=15,end=172,bottom=146){
    const g=c.createLinearGradient(x,y,end,bottom);
    g.addColorStop(0,a);g.addColorStop(1,b);return g;
  }
  function box(x:number,y:number,z:number,w:number,d:number,h:number,p:string[]){
    const l=x-w/2,r=x+w/2,b=y-d/2,f=y+d/2,u=z+h;
    const side=ay<0?l:r,front=ax>0?f:b;
    path([[side,b,z],[side,f,z],[side,f,u],[side,b,u]],p[2]);
    path([[l,front,z],[r,front,z],[r,front,u],[l,front,u]],p[1]);
    path([[l,b,u],[r,b,u],[r,f,u],[l,f,u]],gradient(p[0],p[1]));
    path([[l,front,u],[r,front,u]],p[0],.85);
  }
  function oval(x:number,y:number,rx:number,ry:number,paint:Paint){
    c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);c.fillStyle=paint;c.fill();
  }
  function circle(x:number,y:number,z:number,r:number,paint:Paint,vertical=false){
    const [u,v]=project([x,y,z]);
    c.beginPath();
    c.ellipse(u,v,vertical?r*Math.abs(ax):r,vertical?r*lift:r*tilt,vertical?Math.atan(ay*tilt/ax):0,0,tau);
    c.fillStyle=paint;c.fill();
  }
  // Extrude a profile in the depth direction, e.g. a car body or a toothed wheel.
  function solid(profile:Pair[],depth:number,p:string[],offset=0){
    const side=ax>0?depth:-depth;
    const face=(y:number):Point[]=>profile.map(([x,z])=>[x,y+offset,z]);
    path(face(-side),p[2]);
    profile.forEach(([x,z],i)=>{
      const [u,v]=profile[(i+1)%profile.length];
      if(tilt*(u-x)>lift*ay*(v-z)) path([[x,offset-side,z],[u,offset-side,v],[u,offset+side,v],[x,offset+side,z]],u>x?p[0]:p[2]);
    });
    path(face(side),gradient(p[0],p[1]));
  }
  const shadow=c.createRadialGradient(100,129,10,100,129,98);
  shadow.addColorStop(0,"#00193680");shadow.addColorStop(1,"#00193600");
  oval(100,129,98,36,shadow);
  const rim=gradient("#204865","#0b213a",28,110,170,110);
  for(const dy of [9,6,4,2])oval(100,119+dy,79,79*tilt,dy===6?gold[1]:rim);
  oval(100,119,79,79*tilt,"#6598b2");
  oval(100,119,77,77*tilt,gradient("#397092","#0d2e4f",68,85,130,143));
  oval(100,117,59,48*tilt,"#04193255");

  if(model==="conseil-performance"){
    for(let i=3;i>=0;i--){
      const h=[23,42,57,79][i]*(.2+.8*ease(t*2.4-i*.32));
      box(i*30-45,0,0,21,30,h,i===3?gold:blue);
      box(i*30-45,0,h,21,30,2,i===3?ivory:glass);
    }
    const k=ease((t-.18)*1.7);
    c.globalAlpha=k;
    const arrow:Point[]=[[-64,-9,42],[-23,-9,74],[4,-9,69],[54,-9,99]];
    path(arrow,light,4);
    path([[37,-9,98],[61,-9,105],[51,-9,83]],light);
    c.globalAlpha=1;
  }
  if(model==="digitalisation-technologie"){
    box(0,0,0,66,33,5,blue);box(0,0,5,18,10,22,ivory);
    box(0,0,23,121,10,76,navy);box(0,6,29,111,2,64,ivory);
    box(0,8,82,107,1,9,blue);
    for(let i=0;i<3;i++)circle(-45+6*i,9,86,1.6,light,true);
    for(let i=0;i<6;i++)box(-43+i*9,8,39,6,2,(14+i*4)*(1-.52*wave*cos(i+tau*t)),i===5?gold:blue);
    path([[-48,10,38],[7,10,38]],navy[0],1);
    circle(30,9,60,15,blue[1],true);
    for(let i=0;i<14;i++){
      const a=i*.1+cycle*tau;
      path([[30,10,60],[30+15*cos(a),10,60+15*sin(a)],[30+15*cos(a+.12),10,60+15*sin(a+.12)]],gold[1]);
    }
    circle(30,11,60,8,ivory[1],true);
    box(30,9,36,26,1,3,blue);
    circle(0,5.2,26,1.5,aqua,true);
  }
  if(model==="developpement-formation"){
    for(let i=4;i>=0;i--){
      const h=(i+1)*15*(.18+.82*ease(t*2.8-i*.35));
      box(i*24-48,0,0,24,54,h,i===4?gold:blue);
      box(i*24-48,0,h,25,56,3,i===4?gold:ivory);
    }
    const height=75*(.18+.82*ease(t*2.8-1.4))+3;
    box(47,-10,height,2.5,2.5,31,ivory);
    path([[47,-10,height+31],[19,-10,height+27+pulse*4],[27,-10,height+21],[19,-10,height+15+pulse*4],[47,-10,height+17]],gold[1]);
  }
  if(model==="enseignement-prive"){
    for(let i=0;i<3;i++){
      const z=16*i+wave*i*4,x=i===1?-6:0,p=[gold,blue,navy][i];
      box(x,0,z,88,58,3,p);box(x,0,z+3,84,55,10,ivory);
      box(x-42,0,z+2,4,58,12,p);box(x,0,z+13,88,58,3,p);
      path([[x-39,28,z+8],[x+39,28,z+8]],"#93b1c9",.9);
    }
    const z=49+wave*15;
    box(0,-4,z,52,38,18,navy);box(0,-4,z+17,76,62,4,blue);
    path([[0,-4,z+22],[31,20,z+22],[31,26,z+5]],light,2);
    circle(0,-4,z+23,4,gold[1]);
    box(31,26,z-2,5,4,9,gold);
    // Rolled diploma with a gold band.
    for(let x=37;x>=-37;x-=2){
      const [a,b]=project([x,39,10]);
      oval(a,b,9,10,Math.abs(x)<6?gold[1]:ivory[1]);
    }
    const [a,b]=project([-38,39,10]);oval(a,b,5,10,ivory[0]);oval(a,b,3,7,blue[2]);
  }
  if(model==="maintenance-industrielle"){
    function gear(x:number,z:number,n:number,a:number,p:string[]){
      const r=2.9*n;
      const contour:Pair[]=[];
      for(let i=0;i<n;i++)for(const [f,h] of [[0,-4],[.14,4],[.46,4],[.6,-4]]){
        const th=tau*(i+f)/n+a;
        contour.push([x+cos(th)*(r+h),z+sin(th)*(r+h)]);
      }
      solid(contour,10,p);
      circle(x,11,z,r*.66,p[2],true);
      circle(x,12,z,r*.56,p[1],true);
      circle(x,13,z,r*.34,ivory[0],true);
      circle(x,14,z,r*.24,ink,true);
    }
    gear(32,74,10,-cycle*1.2*PI-.09,blue);
    gear(-24,43,12,cycle*PI+.27,gold);
  }
  if(model==="btp"){
    const floors=(x:number,y:number,n:number)=>{
      for(let i=0;i<n;i++){
        const z=i*18,k=ease(t*2.6-i*.32);
        if(!k)continue;
        box(x,y,z,47,45,16*k,blue);
        for(const offset of [-14,0,14]){
          box(x+offset,y+23,z+3*k,9,1,10*k,glass);
          box(x-24,y+offset,z+3*k,1,10,10*k,navy);
        }
        box(x,y,z+16*k,51,49,2*k,i===n-1?gold:ivory);
      }
    };
    floors(18,-7,5);floors(-26,8,3);
    box(-48,-30,0,5,6,93,gold);
    box(-15,-30,92,101,6,5,gold);
    path([[-64,-30,97],[-48,-30,109],[27,-30,97]],light,1.6);
    box(-59,-30,84,13,9,8,navy);
    const x=32-wave*18;
    path([[x,-30,94],[x,-30,83+8*wave]],ivory[0],1.6);
  }
  if(model==="distribution"){
    box(0,-12,0,104,61,58,ivory);
    box(0,19,0,76,2,43,navy);
    box(0,21,45,98,2,6,gold);
    for(let i=-1;i<=1;i++)box(i*27,22,0,3,3,42,blue);
    solid([[-57,58],[0,83],[57,58]],34,blue,-12);
    path([[-57,23,58],[0,23,83],[57,23,58]],light,3);
    box(0,-12,82,4,69,2,navy);
    const parcel=(x:number,y:number,z:number)=>{
      box(x,y,z,25,24,22,gold);
      box(x,y,z+22,5,24,1,ivory);
      box(x,y+12,z+15,5,1,7,ivory);
    };
    parcel(19,34,0);parcel(19,34,23+wave*12);parcel(-11,41,0);parcel(-40,34+17*wave,0);
  }
  if(model==="location-automobile"){
    const s=ax>0?1:-1;
    const wheel=(x:number,y:number)=>{
      circle(x,y,15,15,"#051625",true);
      circle(x,y+s,15,10,ivory[1],true);
      circle(x,y+s*2,15,7,navy[1],true);
      circle(x,y+s*3,15,3,gold[1],true);
    };
    for(const x of [-40,40])wheel(x,-s*24);
    solid([[-68,12],[-66,29],[-38,36],[-18,55],[23,55],[44,36],[65,31],[68,12]],26,gold);
    const y=26.4*s;
    path([[-33,y,36],[-16,y,52],[0,y,52],[0,y,36]],navy[1]);
    path([[4,y,52],[21,y,52],[39,y,36],[4,y,36]],navy[1]);
    if(tilt*20>ay*lift*19)path([[-36,-23,38],[-20,-23,54],[-20,23,54],[-36,23,38]],navy[0]);
    if(tilt*21>-ay*lift*19)path([[25,-23,54],[42,-23,38],[42,23,38],[25,23,54]],navy[1]);
    path([[-66,y,29],[-40,y,32],[43,y,32],[64,y,29]],light,1.7);
    path([[-8,y,29],[-2,y,29]],ink,2);
    path([[23,y,29],[28,y,29]],ink,2);
    if(ay<0){
      path([[-68,-14,23],[-68,14,23],[-68,12,16],[-68,-12,16]],ink);
      for(const a of [-18,18])path([[-68,a-5,26],[-68,a+5,26]],ivory[0],4);
    } else {
      path([[67,-21,25],[67,21,25]],"#be4030",5);
    }
    for(const x of [-40,40])wheel(x,y+s);
  }
  if(model==="evenementiel"){
    box(0,-5,0,118,68,9,navy);box(0,-5,9,120,70,3,blue);
    box(0,-22,12,91,5,60,[navy[0],ink,navy[2]]);
    for(let i=0;i<11;i++){
      const h=7+34*Math.abs(sin(i*.8+t*tau));
      box((i-5)*7,-18,18,4,2,h,i%3===0?gold:glass);
    }
    for(const x of [-54,54]){
      box(x,-20,12,5,7,74,ivory);box(x,14,12,15,17,33,navy);
      for(const z of [21,35])circle(x,23,z,5,ink,true);
    }
    box(0,-20,86,118,8,6,ivory);
    for(const i of [-1,0,1]){
      const x=i*40, end=i*20+pulse*22;
      box(x,-14,77,12,14,9,gold);
      const [u,v]=project([x,-12,77]),[a,b]=project([end,14,13]);
      const g=c.createLinearGradient(u,v,a,b);
      g.addColorStop(0,i?"#ffdb8de6":"#affafff0");g.addColorStop(1,i?"#ffe68915":"#70faff30");
      path([[x-4,-12,77],[x+4,-12,77],[end+17,14,13],[end-17,14,13]],g);
      circle(end,14,13,13,i?"#ffdb8d85":"#affaff90");
    }
  }
}
