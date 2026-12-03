(function(){
const VW=1000,VH=690,HZ=265,VX=500,F=640,CH=1.25,CX=1.55;
let seed=1;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const P=(X,Z)=>[VX+(X-CX)*F/Z,HZ+CH*F/Z];
const poly=(pts,fill,extra='')=>`<polygon points="${pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" fill="${fill}" ${extra}/>`;
function ground(X1,X2,Z1,Z2,fill){return poly([P(X1,Z1),P(X2,Z1),P(X2,Z2),P(X1,Z2)],fill)}
function tree(X,Z,k){const s=F/Z,[x,y]=P(X,Z);const h=(5+k*3)*s,w=(2.4+k)*s;
 return {z:Z,svg:`<rect x="${x-0.18*s}" y="${y-h*0.4}" width="${0.36*s}" height="${h*0.4}" fill="#5b3d22"/><ellipse cx="${x}" cy="${y-h*0.68}" rx="${w}" ry="${h*0.38}" fill="${k>.5?'#2f7a3a':'#3f8f45'}"/><ellipse cx="${x-w*.3}" cy="${y-h*0.78}" rx="${w*.6}" ry="${h*.26}" fill="#52a557" opacity=".7"/>`}}
function house(X,Z,w,h,col,roof){const s=F/Z,[x,y]=P(X,Z);const W=w*s,Hh=h*s;
 const l=X<0?x-W:x;return {z:Z,svg:`<rect x="${l}" y="${y-Hh}" width="${W}" height="${Hh}" fill="${col}"/><polygon points="${l-W*.05},${y-Hh} ${l+W*1.05},${y-Hh} ${l+W*.8},${y-Hh-Hh*.38} ${l+W*.2},${y-Hh-Hh*.38}" fill="${roof}"/>`+[0,1].map(i=>`<rect x="${l+W*(.14+i*.5)}" y="${y-Hh*.72}" width="${W*.22}" height="${Hh*.28}" fill="#9fc3df" stroke="#fff" stroke-width="${Math.max(1,.05*s)}"/>`).join('')+`<rect x="${l+W*.4}" y="${y-Hh*.38}" width="${W*.2}" height="${Hh*.38}" fill="#7a4b2a"/>`}}
function building(X,Z,w,h,col){const s=F/Z,[x,y]=P(X,Z);const W=w*s,Hh=h*s;const l=X<0?x-W:x;let win='';
 for(let r=0;r<Math.floor(h/3);r++)for(let c=0;c<Math.floor(w/2.6);c++)win+=`<rect x="${l+W*(.1+c*(.9/Math.floor(w/2.6)))}" y="${y-Hh+ (r*3+1)*s}" width="${W*.5/Math.floor(w/2.6)}" height="${1.6*s}" fill="#bcd9ee"/>`;
 return {z:Z,svg:`<rect x="${l}" y="${y-Hh}" width="${W}" height="${Hh}" fill="${col}"/>${win}`}}
function carObj(X,Z,col,o={}){const s=F/Z,[x,y]=P(X,Z);const w=1.8*s,h=1.45*s;const front=o.front;
 const lights=front?`<rect x="${x-w*.46}" y="${y-h*.5}" width="${w*.2}" height="${h*.12}" fill="#fff6c0"/><rect x="${x+w*.26}" y="${y-h*.5}" width="${w*.2}" height="${h*.12}" fill="#fff6c0"/>`:`<rect x="${x-w*.48}" y="${y-h*.55}" width="${w*.2}" height="${h*.14}" fill="${o.brake?'#ff1d1d':'#a31212'}"/><rect x="${x+w*.28}" y="${y-h*.55}" width="${w*.2}" height="${h*.14}" fill="${o.brake?'#ff1d1d':'#a31212'}"/>`;
 const blink=o.blink?`<rect x="${x+w*.28}" y="${y-h*.55}" width="${w*.2}" height="${h*.14}" fill="#ffa200"/>`:'';
 return {z:Z,svg:`<ellipse cx="${x}" cy="${y}" rx="${w*.6}" ry="${h*.06}" fill="rgba(0,0,0,.3)"/><rect x="${x-w/2}" y="${y-h*.78}" width="${w}" height="${h*.62}" rx="${w*.08}" fill="${col}"/><path d="M${x-w*.4} ${y-h*.78} L${x-w*.3} ${y-h} L${x+w*.3} ${y-h} L${x+w*.4} ${y-h*.78}Z" fill="${col}"/><path d="M${x-w*.33} ${y-h*.8} L${x-w*.26} ${y-h*.97} L${x+w*.26} ${y-h*.97} L${x+w*.33} ${y-h*.8}Z" fill="#26384d"/><rect x="${x-w/2}" y="${y-h*.3}" width="${w}" height="${h*.16}" fill="rgba(0,0,0,.28)"/>${lights}${blink}${o.siren?`<rect x="${x-w*.3}" y="${y-h*1.04}" width="${w*.25}" height="${h*.08}" fill="#2a6bff"/><rect x="${x+w*.05}" y="${y-h*1.04}" width="${w*.25}" height="${h*.08}" fill="#ff2a2a"/>`:''}<rect x="${x-w*.46}" y="${y-h*.16}" width="${w*.2}" height="${h*.16}" fill="#111"/><rect x="${x+w*.26}" y="${y-h*.16}" width="${w*.2}" height="${h*.16}" fill="#111"/>`}}
function busObj(X,Z,o={}){const s=F/Z,[x,y]=P(X,Z);const w=2.5*s,h=3.2*s;
 const red=o.red?`<circle cx="${x-w*.34}" cy="${y-h*.96}" r="${w*.07}" fill="#ff1d1d"/><circle cx="${x+w*.34}" cy="${y-h*.96}" r="${w*.07}" fill="#ff1d1d"/>`:'';
 return {z:Z,svg:red+`<ellipse cx="${x}" cy="${y}" rx="${w*.6}" ry="${h*.04}" fill="rgba(0,0,0,.3)"/><rect x="${x-w/2}" y="${y-h}" width="${w}" height="${h*.92}" rx="${w*.05}" fill="#f2b705"/><rect x="${x-w*.44}" y="${y-h*.9}" width="${w*.88}" height="${h*.34}" fill="#26384d"/><rect x="${x-w*.4}" y="${y-h*.46}" width="${w*.8}" height="${h*.1}" fill="#fff" opacity=".85"/><rect x="${x-w*.46}" y="${y-h*.2}" width="${w*.16}" height="${h*.1}" fill="#a31212"/><rect x="${x+w*.3}" y="${y-h*.2}" width="${w*.16}" height="${h*.1}" fill="${o.blink?'#ffa200':'#a31212'}"/><rect x="${x-w*.46}" y="${y-h*.08}" width="${w*.2}" height="${h*.08}" fill="#111"/><rect x="${x+w*.26}" y="${y-h*.08}" width="${w*.2}" height="${h*.08}" fill="#111"/>`}}
function person(X,Z,o={}){const s=F/Z,[x,y]=P(X,Z);const h=1.75*s,w=.55*s;const col=o.col||'#e0407f';const leg=o.walk?w*.18:0;
 let extra='';if(o.child){}
 return {z:Z,svg:`<ellipse cx="${x}" cy="${y}" rx="${w*.9}" ry="${h*.025}" fill="rgba(0,0,0,.28)"/><rect x="${x-w*.28-leg}" y="${y-h*.48}" width="${w*.24}" height="${h*.48}" fill="#2b3a55"/><rect x="${x+w*.04+leg}" y="${y-h*.48}" width="${w*.24}" height="${h*.48}" fill="#2b3a55"/><rect x="${x-w*.4}" y="${y-h*.82}" width="${w*.8}" height="${h*.38}" rx="${w*.14}" fill="${col}"/><circle cx="${x}" cy="${y-h*.9}" r="${h*.085}" fill="#f1c9a5"/><path d="M${x-h*.085} ${y-h*.93} a${h*.085} ${h*.085} 0 0 1 ${h*.17} 0z" fill="#3b2a1d"/>`}}
function cyclist(X,Z,o={}){const s=F/Z,[x,y]=P(X,Z);const r=.36*s;
 return {z:Z,svg:`<ellipse cx="${x}" cy="${y}" rx="${r*1.1}" ry="${r*.1}" fill="rgba(0,0,0,.28)"/><circle cx="${x}" cy="${y-r}" r="${r}" fill="none" stroke="#222" stroke-width="${r*.16}"/><line x1="${x}" y1="${y-r}" x2="${x}" y2="${y-r*3}" stroke="#555" stroke-width="${r*.14}"/><rect x="${x-r*.5}" y="${y-r*4.4}" width="${r}" height="${r*1.9}" rx="${r*.3}" fill="#1769e0"/><circle cx="${x}" cy="${y-r*4.9}" r="${r*.42}" fill="#f1c9a5"/><path d="M${x-r*.46} ${y-r*4.95} a${r*.46} ${r*.46} 0 0 1 ${r*.92} 0z" fill="#ff5a1f"/><rect x="${x-r*.45}" y="${y-r*2.5}" width="${r*.9}" height="${r*1.5}" fill="#2b3a55"/><rect x="${x-r*.18}" y="${y-r*1.2}" width="${r*.36}" height="${r*.3}" fill="#ff1d1d"/>`}}
function signObj(X,Z,id){const s=F/Z,[x,y]=P(X,Z);const sg=(typeof beSigns!=="undefined"?beSigns:[]).find(a=>a.id===id);let inner='';
 if(sg){const m=sg.svg.match(/<svg[\s\S]*<\/svg>/);if(m){const sz=1.0*s;inner=m[0].replace('<svg',`<svg x="${x-sz/2}" y="${y-2.5*s}" width="${sz}" height="${sz}" preserveAspectRatio="xMidYMid meet" `)}}
 return {z:Z,svg:`<rect x="${x-.04*s}" y="${y-2.5*s}" width="${.08*s}" height="${2.5*s}" fill="#8a8f98"/>${inner}`}}
function lightObj(X,Z,st){const s=F/Z,[x,y]=P(X,Z);const h=2.6*s,w=.55*s;const c=(k,col)=>`<circle cx="${x}" cy="${y-h+ (k+1)*w*.8}" r="${w*.3}" fill="${st===col?({red:'#ff2a2a',amber:'#ffb400',green:'#27d36a'})[col]:'#2a2f38'}"/>`;
 return {z:Z,svg:`<rect x="${x-.05*s}" y="${y-h}" width="${.1*s}" height="${h}" fill="#555"/><rect x="${x-w/2}" y="${y-h-w*.1}" width="${w}" height="${w*3}" rx="${w*.15}" fill="#111"/>${c(0,'red')}${c(1,'amber')}${c(2,'green')}`}}
function zebra(Z1,Z2){let o='';for(let i=0;i<9;i++){const X=-3+i*0.75;o+=poly([P(X,Z1),P(X+.42,Z1),P(X+.42,Z2),P(X,Z2)],'#fff')}return {z:Z2+.01,svg:o,flat:true}}
function stopline(Z,w=.3){return {z:Z+.01,flat:true,svg:poly([P(0,Z),P(3,Z),P(3,Z+w),P(0,Z+w)],'#fff')}}
function barrier(Z,down){const s=F/Z;const a=P(0,Z),b=P(3,Z);const hh=down?1.0:2.6;const ytop=HZ+(CH-hh)*s;
 const L=a[0],R=b[0];let st='';const n=8;for(let i=0;i<n;i++){st+=`<rect x="${L+(R-L)*i/n}" y="${ytop-.12*s}" width="${(R-L)/n}" height="${.12*s}" fill="${i%2?'#fff':'#e11d1d'}"/>`}
 const lamp=(cx)=>`<circle cx="${cx}" cy="${HZ+(CH-2.2)*s}" r="${.2*s}" fill="#ff2a2a"/><rect x="${cx-.04*s}" y="${HZ+(CH-2.2)*s}" width="${.08*s}" height="${2.2*s}" fill="#444" opacity=".6"/>`;
 return {z:Z,svg:`<rect x="${a[0]-.08*s}" y="${a[1]-3*s}" width="${.16*s}" height="${3*s}" fill="#fff"/>${st}${lamp(R+.4*s)}${lamp(L-.4*s)}`}}
function rails(Z){return {z:Z+.01,flat:true,svg:poly([P(-8,Z),P(8,Z),P(8,Z+1.2),P(-8,Z+1.2)],'#3a3a3a')+poly([P(-8,Z+.2),P(8,Z+.2),P(8,Z+.3),P(-8,Z+.3)],'#aaa')+poly([P(-8,Z+.9),P(8,Z+.9),P(8,Z+1),P(-8,Z+1)],'#aaa')}}
function sideRoad(side,Z1,Z2){const X1=side>0?3:-3,X2=side>0?12:-12;return {z:Z2+.02,flat:true,svg:poly([P(X1,Z1),P(X2,Z1),P(X2,Z2),P(X1,Z2)],'#5d636d')}}
function render(sc){
 seed=sc.seed||7;const env=sc.env||'country';let o='';
 const skyTop=sc.sky||'#6fb4f5';
 o+=`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${skyTop}"/><stop offset="1" stop-color="#e6f3ff"/></linearGradient><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f9a50"/><stop offset="1" stop-color="#3a7d3f"/></linearGradient><linearGradient id="db" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2f38"/><stop offset="1" stop-color="#0d0f13"/></linearGradient></defs>`;
 o+=`<rect width="${VW}" height="${VH}" fill="url(#sk)"/>`;
 // clouds
 o+=`<ellipse cx="170" cy="90" rx="110" ry="26" fill="#fff" opacity=".8"/><ellipse cx="250" cy="76" rx="70" ry="22" fill="#fff" opacity=".8"/><ellipse cx="760" cy="130" rx="130" ry="24" fill="#fff" opacity=".7"/>`;
 // hills
 if(env!=='city'){o+=`<polygon points="0,${HZ} 0,${HZ-70} 140,${HZ-105} 300,${HZ-60} 460,${HZ-30} 460,${HZ}" fill="#6e8f6a"/><polygon points="360,${HZ} 560,${HZ-60} 760,${HZ-120} 1000,${HZ-70} 1000,${HZ}" fill="#7fa079"/><polygon points="0,${HZ} 220,${HZ-30} 420,${HZ-18} 700,${HZ-36} 1000,${HZ-22} 1000,${HZ}" fill="#58875a"/>`}
 o+=`<rect x="0" y="${HZ}" width="${VW}" height="${VH-HZ}" fill="url(#gr)"/>`;
 if(env==='city')o+=`<rect x="0" y="${HZ}" width="${VW}" height="${VH-HZ}" fill="#8a8f98"/>`;
 // sidewalks (city/village)
 if(env!=='country'){[[-3.2,-6.2],[3.2,6.2]].forEach(a=>{o+=ground(a[0],a[1],2.2,260,'#b9bec7')});}
 // road
 const Z0=2.2,Z1=260;
 o+=poly([P(-3.2,Z0),P(3.2,Z0),P(3.2,Z1),P(-3.2,Z1)],'#4a4f58');
 // road texture near
 o+=poly([P(-3.2,Z0),P(3.2,Z0),P(3.2,9),P(-3.2,9)],'#454a53');
 // edge lines & centre
 const dashes=(X,w,len,gap,col)=>{let r='';for(let z=7;z<150;z+=len+gap){const z2=z+len;r+=poly([P(X-w/2,z),P(X+w/2,z),P(X+w/2,z2),P(X-w/2,z2)],col)}return r};
 const solidL=(X,w,col)=>poly([P(X-w/2,Z0),P(X+w/2,Z0),P(X+w/2,Z1),P(X-w/2,Z1)],col);
 if(sc.centre==='wsolid')o+=solidL(0,.14,'#fff');else if(sc.centre==='ysolid')o+=solidL(-.1,.1,'#f2c200')+solidL(.1,.1,'#f2c200');else if(sc.noCentre!==true)o+=dashes(0,.12,3,7,'#fff');
 o+=solidL(-3.0,.1,'#e8e8e8')+solidL(3.0,.1,'#e8e8e8');
 if(env!=='country')o+=poly([P(3.2,Z0),P(3.35,Z0),P(3.35,Z1),P(3.2,Z1)],'#9ea3ac')+poly([P(-3.35,Z0),P(-3.2,Z0),P(-3.2,Z1),P(-3.35,Z1)],'#9ea3ac');
 // scenery + objects, far to near
 const items=[];
 const add=(x)=>items.push(x);
 for(let Z=14;Z<200;Z+=9+rnd()*10){
  if(env==='country'){add(tree(-(4.5+rnd()*5),Z,rnd()));add(tree(4.5+rnd()*6,Z+3,rnd()))}
  if(env==='village'){ if(rnd()>.35)add(house(-(5.2+rnd()*2),Z,7+rnd()*3,4.5+rnd()*1.5,['#e9dcc3','#f0e6d2','#d9c7a5'][Math.floor(rnd()*3)],'#9c4a32'));
    if(rnd()>.35)add(house(5.2+rnd()*2,Z+2,7+rnd()*3,4.5+rnd()*1.5,['#efe3cc','#e6d3b3','#f4ecdc'][Math.floor(rnd()*3)],'#8d3f2b'));
    if(rnd()>.5)add(tree(-(8+rnd()*3),Z+5,rnd()));}
  if(env==='city'){add(building(-(6.5),Z,8+rnd()*3,9+rnd()*10,['#c9b79c','#b9c2cc','#d8cbb6','#a9b3c0'][Math.floor(rnd()*4)]));add(building(6.5,Z+3,8+rnd()*3,9+rnd()*10,['#d4c4aa','#b7bfca','#c8b69a','#9faab8'][Math.floor(rnd()*4)]))}
 }
 
 const mk={light:o=>lightObj(o.X,o.Z,o.st),car:o=>carObj(o.X,o.Z,o.col||'#c0392b',o),bus:o=>busObj(o.X,o.Z,o),person:o=>person(o.X,o.Z,o),cyclist:o=>cyclist(o.X,o.Z,o),sign:o=>signObj(o.X,o.Z,o.id),zebra:o=>zebra(o.Z1,o.Z2),stop:o=>stopline(o.Z),barrier:o=>barrier(o.Z,o.down),rails:o=>rails(o.Z),side:o=>sideRoad(o.side,o.Z1,o.Z2),tree:o=>tree(o.X,o.Z,o.k||.5),house:o=>house(o.X,o.Z,o.w||8,o.h||5,o.col||'#e9dcc3','#9c4a32')};
 (sc.objs||[]).forEach(d=>add(mk[d.t](d)));
 // flat objects first (on the ground), then by distance far -> near
 items.sort((a,b)=>(b.flat?1:0)-(a.flat?1:0)||b.z-a.z);
 const flats=items.filter(x=>x.flat),vert=items.filter(x=>!x.flat).sort((a,b)=>b.z-a.z);
 flats.forEach(x=>o+=x.svg);vert.forEach(x=>o+=x.svg);
 // dashboard + wheel + mirror
 o+=`<path d="M0 ${VH-95} Q500 ${VH-135} 1000 ${VH-95} L1000 ${VH} L0 ${VH}Z" fill="url(#db)"/>`;
 o+=`<path d="M300 ${VH} Q500 ${VH-185} 700 ${VH}" fill="none" stroke="#0a0a0a" stroke-width="40" stroke-linecap="round"/>`;
 o+=`<rect x="640" y="0" width="230" height="62" rx="16" fill="#1d2128"/><rect x="650" y="8" width="210" height="46" rx="10" fill="#9ec5e6" opacity=".55"/>`;
 return `<svg viewBox="0 0 ${VW} ${VH}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${o}</svg>`;
}

window.beScene=render;
})();
