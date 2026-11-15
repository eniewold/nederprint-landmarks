import {union,hull,prism,rect,circle,ring3,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Jozefkerk Waubach (Landgraaf, Kerkstraat 31; rijksmonument 23865): neogotische bakstenen kruisbasiliek uit 1868-1877 naar
// ontwerp van F.F. van Schoubroeck. Westtoren in drie geledingen: onder haakse steunberen met portaal en roosvensters, daarboven
// een geleding met overhoekse steunberen en blinde spitsboognissen, een balustrade, de klokkenverdieping met hoekpijlers, galmgaten
// en een wimperg met wijzerplaat op elke zijde, en een ingesnoerde achtkante naaldspits. Driebeukig schip van vier traveeën met
// lessenaarsdaken over de zijbeuken, een lichtbeuk met spitsboogvensters en steunberen, een transept met topgevels en roosvensters
// gelijk met de zijbeukmuren, lage zijkapellen met afgeschuinde hoek naast het koor, een koor met driezijdige sluiting, een
// schoorsteen tegen de koorsluiting, een plat tussenlid en een achtkante sacristie onder een schilddak.
// Stelsel: u langs de nok van schip en koor van de toren naar het koor (azimut 73,3° vanaf het noorden, ofwel 16,7° boven de
// RD-x-as; AHN-nokken van schip, koor en transept), v haaks naar het noordnoordwesten; (0, 0) op RD 201796,73 / 325385,82 op de
// kruising van de nokken van schip en transept. z boven NAP +136,6 (AHN-DTM: +136,2 aan de noordwestkant tot +137,2 aan de
// zuidkant en voor de toren; het kerkhof rondom ligt op +136,7 tot +137,1).
const slug='sint-josephkerk-landgraaf',G=136.6,B=-1.0,O=[201796.73,325385.82],TH=16.7*Math.PI/180;
const axis=[+Math.cos(TH).toFixed(6),+Math.sin(TH).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=60,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op hoogte E op de muurlijn door p (uitwendige normaal n) begint en met k per meter naar binnen stijgt.
const pl=(p,n,E,k)=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l];return [-k*m[0],-k*m[1],E+k*(p[0]*m[0]+p[1]*m[1])]};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const sq=(c,h)=>rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h);
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0];
const unit=([x,y])=>{const l=Math.hypot(x,y);return [x/l,y/l]};
// Kroonlijst langs de muur p0→p1 met uitwendige normaal n: bovenkant E+0,1, uitkraging o op een kraag van iets steiler dan 45°.
const cor=(p0,p1,n,E,o=.25)=>{const pts=[];for(const e of [p0,p1]){const P=(d,z)=>[e[0]+n[0]*d,e[1]+n[1]*d,z];
  pts.push(P(-.05,E-o-.2),P(0,E-o-.2),P(o,E-.1),P(o,E+.1),P(-.05,E+.1))}return hull(pts)};
// Lijstband om een vierkante schacht (middelpunt c, halve breedte h): bovenkant z+0,05, uitkraging o op een kraag van iets steiler
// dan 45°.
const band=(c,h,z,o=.25)=>hull([...at(sq(c,h-.05),z-o-.2),...at(sq(c,h+o),z-.1),...at(sq(c,h+o),z+.05),...at(sq(c,h-.05),z+.05)]);
// Steunbeer tegen de muur door p (uitwendige normaal n), breedte w; steps = [[diepte, bovenkant], ...] van onder naar boven, elke
// trede met een waterlijst van 45° naar de volgende diepte (de laatste naar de muur).
const buttress=(p,n,w,steps,z0=B)=>{const m=unit(n),t=[-m[1],m[0]],parts=[];let zb=z0;
  steps.forEach(([d,zt],i)=>{const dn=i+1<steps.length?steps[i+1][0]:0,pts=[];
    for(const s of [-w/2,w/2]){const P=(dd,z)=>[p[0]+t[0]*s+m[0]*dd,p[1]+t[1]*s+m[1]*dd,z];
      pts.push(P(-.3,zb),P(d,zb),P(d,zt),P(dn,zt+d-dn),P(-.3,zt+d-dn))}
    parts.push(hull(pts));zb=zt});return union(parts)};
// Pinakel: vierkante schacht (halve breedte h) van z0 tot z1 met een piramide tot z2.
const pinnacle=(c,h,z0,z1,z2)=>union([prism(sq(c,h),z0,z1),hull([...at(sq(c,h),z1-.01),[c[0],c[1],z2]])]);

// ---------- Schip, transept en koor ----------
// Schip en koor onder één zadeldak (AHN-DSM: nok NAP +159,55, helling 53° (1,33 per m), lichtbeukmuren v ±4,25, goot +153,9).
// Het koor sluit driezijdig (BAG: schuine zijden van u 14,1 naar 16,6, oostzijde v ±1,76) onder steilere schilden (AHN: de nok
// loopt tot u 14 door, 2,0 per m).
const RW=4.25,RE=nap(153.9),RR=nap(159.55),RK=(RR-RE)/RW,CU=14.1,CE=16.6,CH=1.76;
const vessel=roofed([[-20.4,-RW],[CU,-RW],[CE,-CH],[CE,CH],[CU,RW],[-20.4,RW]],
  [pl([0,RW],N,RE,RK),pl([0,-RW],S,RE,RK),pl([CE,0],E,RE,2.0),pl([CU,RW],[RW-CH,CE-CU],RE,2.0),pl([CU,-RW],[RW-CH,-(CE-CU)],RE,2.0)]);
// Transept van gelijke breedte en nokhoogte, met de kopgevels gelijk met de zijbeukmuren (BAG en AHN: v ±8,6).
const TV=8.6;
const transept=roofed(rect(-RW,-TV,RW,TV),[pl([RW,0],E,RE,RK),pl([-RW,0],W,RE,RK)]);
// Topgevels: de gevelmuur steekt 0,35 m boven het dak uit, met een pinakel op de top (foto's).
const gableWalls=[1,-1].map(sg=>roofed(rect(-RW,sg>0?TV-.9:-TV,RW,sg>0?TV:-TV+.9),[pl([RW,0],E,RE+.35,RK),pl([-RW,0],W,RE+.35,RK)]));
const gableTops=[1,-1].map(sg=>pinnacle([0,sg*(TV-.45)],.45,RR-.5,RR+1.2,RR+2.2));
// Zijbeuken onder lessenaarsdaken (AHN: +148,6 tegen de lichtbeuk, +145,9 aan de buitenmuur, 32°) van de westmuur op u -20,9
// tot het transept.
const AE=nap(145.9),AK=(nap(148.6)-AE)/(TV-RW),AU0=-20.9;
const aisles=[1,-1].map(sg=>roofed(rect(AU0,sg>0?RW-.25:-TV,-RW+.1,sg>0?TV:-RW+.25),[pl([0,sg*TV],[0,sg],AE,AK)]));
// Zijkapellen naast het koor (BAG: tot u 9,95 met een afgeschuinde buitenhoek van (7,4; ±8,6) naar (9,95; ±7,1)): het lessenaarsdak
// van de zijbeuken loopt door, met een schild naar het oosten (53°) en een flauw schild op de afschuining (34°; 3D BAG).
const KU=9.95,KC=[7.4,7.1];
const chapels=[1,-1].map(sg=>roofed([[RW-.1,sg*(RW-.25)],[KU,sg*(RW-.25)],[KU,sg*KC[1]],[KC[0],sg*TV],[RW-.1,sg*TV]],
  [pl([0,sg*TV],[0,sg],AE,AK),pl([KU,0],E,AE,1.33),pl([KC[0],sg*TV],[TV-KC[1],sg*(KU-KC[0])],AE,.67)]));
// Schoorsteen tegen de oostzijde van de koorsluiting (AHN-piek +157,4 op u 16,5, v 1,2; foto's van het zuiden en zuidoosten).
const chimney=prism(rect(16.45,.55,17.45,1.55),B,nap(158.0));
// Plat tussenlid tussen koor en sacristie (BAG, AHN +142,5).
const link=prism(rect(CE-.2,-1.6,19.95,1.6),B,nap(142.5));
// Achtkante sacristie (BAG: u 19,8 .. 28,1, v ±3,05, schuine hoeken van 1,55 m) onder een schilddak: goot +144,2, nok +148,1 van
// u 22,4 tot 25,5 (AHN), zijschilden 52°, kopschilden 56°.
const SU0=19.8,SU1=28.1,SV=3.05,SC=1.55,SE_=nap(144.2);
const SAC=[[SU0,-SV+SC],[SU0+SC,-SV],[SU1-SC,-SV],[SU1,-SV+SC],[SU1,SV-SC],[SU1-SC,SV],[SU0+SC,SV],[SU0,SV-SC]];
const sacristy=roofed(SAC,[pl([0,SV],N,SE_,1.29),pl([0,-SV],S,SE_,1.29),pl([SU1,0],E,SE_,1.5),pl([SU0,0],W,SE_,1.5),
  pl([SU1,SV-SC],[1,1],SE_,1.4),pl([SU1,-SV+SC],[1,-1],SE_,1.4),pl([SU0,SV-SC],[-1,1],SE_,1.4),pl([SU0,-SV+SC],[-1,-1],SE_,1.4)]);

// ---------- Westtoren ----------
// Onderste geleding (BAG: westgevel u -27,37, v ±3,98; vierkant tot in het schip) tot NAP +154,3, met haakse steunberen op de
// westelijke hoeken (BAG: westwaarts 1,5 m, 0,5 m van de hoek; foto's: ook naar noord en zuid) in drie treden.
const TC=[-23.39,0],TL=3.98,T1=nap(154.3);
const towerLow=prism(sq(TC,TL),B,T1);
const tb=(p,n,d0)=>buttress(p,n,1.0,[[d0,nap(143.0)],[d0-.4,nap(148.5)],[d0-.8,nap(153.3)]]);
const towerButtresses=[tb([TC[0]-TL,2.98],W,1.5),tb([TC[0]-TL,-2.98],W,1.5),tb([TC[0]-TL+.5,TL],N,1.2),tb([TC[0]-TL+.5,-TL],S,1.2)];
// Middelste geleding (vierkant van 7,0 m) tot de balustrade (+162,2), met overhoekse steunberen op de hoeken die op een kraag van
// 45° uit de onderste geleding komen en eindigen in een topje tot +160,6 (foto's, geschaald op de AHN-hoogtes).
const TM=3.5,T2=nap(162.2);
const towerMid=prism(sq(TC,TM),T1-.1,T2);
const diag=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([a,b])=>{const c=[TC[0]+a*(TM+.25),TC[1]+b*(TM+.25)],r=.64,
  top=[[c[0]+r,c[1]],[c[0],c[1]+r],[c[0]-r,c[1]],[c[0],c[1]-r]],
  foot=top.map(([x,y])=>[TC[0]+Math.max(-TL+.05,Math.min(TL-.05,x-TC[0])),TC[1]+Math.max(-TL+.05,Math.min(TL-.05,y-TC[1]))]);
  return union([hull([...at(foot,T1-.2),...at(top,T1+.6)]),prism(top,T1+.5,nap(159.5)),hull([...at(top,nap(159.49)),[c[0],c[1],nap(160.6)]])])});
const balustrade=band(TC,TM,T2,.15);
// Klokkenverdieping (vierkant van 6,3 m; AHN-schouders +170,0) met hoekpijlers die in een topje eindigen (+166,3), een
// kroonlijst onder de spits en op elke zijde een wimperg met wijzerplaat tot +172,4.
const TB=3.15,T3=nap(170.0);
const belfry=prism(sq(TC,TB),T2-.1,T3);
const piers=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([a,b])=>pinnacle([TC[0]+a*(TB-.2),TC[1]+b*(TB-.2)],.55,T2-.1,nap(165.3),nap(166.4)));
const cornice=band(TC,TB,T3,.3);
// Wimperg: gevelvlak 0,35 m voor de muur, 3,4 m breed, onderkant op een kraag van 45° vanaf +166,0, top +172,4.
const wimperg=(n)=>{const t=[-n[1],n[0]],f=(s,d,z)=>[TC[0]+n[0]*(TB+d)+t[0]*s,TC[1]+n[1]*(TB+d)+t[1]*s,z],pts=[];
  for(const s of [-1.7,1.7])pts.push(f(s,-.3,nap(165.6)),f(s,.35,nap(166.0)+.65),f(s,.35,T3+.4),f(s,-.3,T3+.4));
  pts.push(f(0,.35,nap(172.4)),f(0,-.3,nap(172.4)));return hull(pts)};
const wimpergs=[N,S,E,W].map(wimperg);
// Ingesnoerde spits: een lage voet van de kroonlijst tot een achtkant van straal 1,3 op +174,0, daarop een achtkante naald tot
// +189,5 (AHN: +170 op 3,5 m, +172,9 op 1,4 m en +188,0 vlak naast de top; kruis en haan niet).
const oct=(r,z)=>ring3(circle(TC,r,8,Math.PI/8),z);
const spireFoot=hull([...at(sq(TC,TB+.25),T3-.05),...oct(1.3,nap(174.0))]);
const needle=hull([...oct(1.3,nap(174.0)-.01),[TC[0],TC[1],nap(189.5)]]);

// ---------- Steunberen ----------
// Zijbeuken: vier traveeën van 4,16 m (u -20,9 .. -4,25), steunberen tussen de traveeën en op de westhoeken (foto's).
const BAYS=[-18.82,-14.66,-10.5,-6.34],BDIV=[-16.74,-12.58,-8.42];
const ab=(p,n)=>buttress(p,n,.9,[[.9,nap(141.0)],[.6,nap(144.6)]]);
const aisleButtresses=[1,-1].flatMap(sg=>[...BDIV.map(u=>ab([u,sg*TV],[0,sg])),ab([AU0+.45,sg*TV],[0,sg]),ab([AU0,sg*(TV-.45)],W)]);
// Lichtbeuk: lisenen tussen de vensters tot onder de goot, 0,45 m reliëf (foto's).
const clereButtresses=[1,-1].flatMap(sg=>BDIV.map(u=>buttress([u,sg*RW],[0,sg],.9,[[.45,nap(153.0)]],nap(147.0))));
// Transeptgevels: zware hoeksteunberen in drie treden met een pinakel aan de voet van de topgevel.
const tr=(p,n)=>buttress(p,n,1.0,[[1.2,nap(143.0)],[.9,nap(148.5)],[.6,nap(153.0)]]);
const transeptButtresses=[1,-1].flatMap(sg=>[-1,1].flatMap(su=>[tr([su*(RW-.5),sg*TV],[0,sg]),pinnacle([su*(RW-.5),sg*(TV+.15)],.45,nap(152.5),nap(155.0),nap(156.6))]));
// Koor: een steunbeer ten oosten van de zijkapel en op de hoeken van de driezijdige sluiting.
const cb=(p,n)=>buttress(p,n,.9,[[1.0,nap(141.5)],[.7,nap(147.0)],[.5,nap(152.6)]]);
const choirButtresses=[1,-1].flatMap(sg=>[cb([KU+.45,sg*RW],[0,sg]),cb([CU,sg*RW],[.383,sg*.924]),cb([CE,sg*CH],[.924,sg*.383])]);

// ---------- Kroonlijsten en dakkapel ----------
const cornices=[1,-1].flatMap(sg=>[cor([-19.4,sg*RW],[-RW,sg*RW],[0,sg],RE),cor([RW,sg*RW],[CU,sg*RW],[0,sg],RE),
  cor([AU0,sg*TV],[-RW,sg*TV],[0,sg],AE,.2),cor([RW,sg*TV],[KC[0],sg*TV],[0,sg],AE,.2)]);
// Eén kleine dakkapel op het zuidelijke dakvlak van het schip (foto van het zuidwesten), 1,0 m breed.
const dormer=(p0,d,zf,w=1.0,len=1.6)=>{const t=[-d[1],d[0]],pts=[];for(const dd of [0,len]){const b=[p0[0]+d[0]*dd,p0[1]+d[1]*dd];
  for(const s of [-w/2,w/2])pts.push([b[0]+t[0]*s,b[1]+t[1]*s,zf-.15],[b[0]+t[0]*s,b[1]+t[1]*s,zf+.9]);pts.push([b[0],b[1],zf+1.3])}return hull(pts)};
const DZ=nap(155.6),DD=(DZ-RE)/RK;
const dormers=[dormer([-10.5,-RW+DD],[0,1],DZ)];

let solid=union([vessel,transept,...gableWalls,...gableTops,...aisles,...chapels,chimney,link,sacristy,
  towerLow,...towerButtresses,towerMid,...diag,balustrade,belfry,...piers,cornice,...wimpergs,spireFoot,needle,
  ...aisleButtresses,...clereButtresses,...transeptButtresses,...choirButtresses,...cornices,...dormers]);

// ---------- Blinde nissen ----------
// c op de gevel, n uitwendige normaal, w breedte, z0..z1; spitsboog (gelijkzijdig), rondboog of recht, met een plafond dat onder
// 45° de muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch='pointed'}={})=>{const m=unit(n),t=[-m[1],m[0]],r=w/2;let prof;
  if(arch==='pointed'){const zs=z1-1.732*r,arc=[];for(let k=0;k<=6;k++){const a=Math.PI/3*k/6;arc.push([-r+2*r*Math.cos(a),zs+2*r*Math.sin(a),1])}
    prof=[[-r,z0,0],[r,z0,0],...arc,...arc.map(([x,z])=>[-x,z,1])]}
  else if(arch==='round')prof=[[-r,z0,0],[r,z0,0],...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [r*Math.cos(a),z1-r+r*Math.sin(a),1]})];
  else prof=[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  const pts=[];for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-m[0]*dd,c[1]+t[1]*s-m[1]*dd,up?z+dz:z]);return hull(pts)};
// Rond venster (roos of wijzerplaat): middelpunt zc, straal R; de bovenhelft loopt onder 45° de muur in.
const rose=(c,n,R,zc,depth=.3,out=.1)=>{const m=unit(n),t=[-m[1],m[0]],pts=[];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(let k=0;k<24;k++){const a=2*Math.PI*k/24,s=R*Math.cos(a),z=zc+R*Math.sin(a);
    pts.push([c[0]+t[0]*s-m[0]*dd,c[1]+t[1]*s-m[1]*dd,Math.sin(a)>1e-9?z+dz:z])}return hull(pts)};
const cuts=[];
for(const sg of [1,-1]){const n=[0,sg];
  // Zijbeuken: één spitsboogvenster per travee; lichtbeuk: één venstergroep (twee lancetten en een roos) per travee.
  for(const u of BAYS){cuts.push(opening([u,sg*TV],n,1.4,nap(139.2),nap(144.9)),opening([u,sg*RW],n,1.9,nap(149.4),nap(153.2)))}
  // Transeptgevels: drie lancetten, een roosvenster en drie getrapte blinde lancetten in de topgevel.
  for(const u of [-1.8,0,1.8])cuts.push(opening([u,sg*TV],n,1.1,nap(143.8),nap(150.2),{depth:.35}));
  cuts.push(rose([0,sg*TV],n,1.6,nap(152.6),.4));
  for(const [u,z1] of [[-1.3,157.0],[0,158.0],[1.3,157.0]])cuts.push(opening([u,sg*TV],n,.8,nap(155.3),nap(z1)));
  // Koor: venstergroep boven de zijkapel, een hoog venster ten oosten ervan en een hoog venster in elke schuine zijde.
  cuts.push(opening([7.1,sg*RW],n,2.0,nap(149.3),nap(153.3)),opening([12.45,sg*RW],n,2.0,nap(141.0),nap(153.3)));
  cuts.push(opening([(CU+CE)/2,sg*(RW+CH)/2],[RW-CH,sg*(CE-CU)],1.5,nap(141.0),nap(153.0)));
  // Zijkapellen: een venster in de zijgevel en een blinde nis in de afgeschuinde hoek.
  cuts.push(opening([5.8,sg*TV],n,1.4,nap(139.2),nap(144.6)),opening([(KC[0]+KU)/2,sg*(TV+KC[1])/2],[TV-KC[1],sg*(KU-KC[0])],1.4,nap(139.2),nap(144.4)));
  // Sacristie: twee vensters in elke zijgevel.
  for(const u of [22.4,25.5])cuts.push(opening([u,sg*SV],n,1.0,nap(139.0),nap(142.6),{arch:'flat'}));
  // Toren: roos en een lancet in de noord- en zuidgevel van de onderste geleding.
  cuts.push(rose([TC[0],sg*TL],n,1.5,nap(151.4)),opening([TC[0],sg*TL],n,.9,nap(144.0),nap(148.2)));
}
cuts.push(opening([CE,-.4],E,1.2,nap(143.5),nap(153.0)),opening([SU1,0],E,1.0,nap(139.0),nap(142.6),{arch:'flat'}));
// Toren, westgevel: portaal (0,6 m diep), een venster erboven en een roos.
cuts.push(opening([TC[0]-TL,0],W,2.4,0,nap(142.4),{depth:.6}),opening([TC[0]-TL,0],W,1.8,nap(143.8),nap(148.8)),rose([TC[0]-TL,0],W,1.3,nap(151.4)));
// Middelste geleding: drie blinde lancetten per zijde (niet aan de oostkant, die in het schipdak staat); klokkenverdieping: twee galmgaten per zijde en een wijzerplaat in de wimperg.
for(const n of [N,S,E,W]){const t=[-n[1],n[0]],f=(h,s)=>[TC[0]+n[0]*h+t[0]*s,TC[1]+n[1]*h+t[1]*s];
  if(n!==E)for(const s of [-1.5,0,1.5])cuts.push(opening(f(TM,s),n,.9,nap(155.2),nap(159.4)));
  for(const s of [-1.0,1.0])cuts.push(opening(f(TB,s),n,.9,nap(162.8),nap(166.4),{depth:.4}));
  cuts.push(rose(f(TB+.35,0),n,.85,nap(168.6),.25))}
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de muren op het kerkhof en het voorplein (AHN-DTM +136,55 tot +137,2): langs de noordgevel
// alleen op de oostelijke helft (naar het westen zakt het terrein tot +136,2), langs de zuidgevel, voor de toren en bij de sacristie.
const gp=[[-8,9.4],[0,9.4],[6,9.4],[12.5,5.1],[-16,-9.4],[-8,-9.4],[0,-9.4],[6,-9.6],[-29.6,0],[-29.6,-2.5],[29,0],[23,-4]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Jozefkerk Waubach Landgraaf',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0882100000007295'],description:'Rooms-katholieke Sint-Jozefkerk (Sint Josephkerk) aan de Kerkstraat in Waubach: neogotische kruisbasiliek met westtoren in drie geledingen (haakse en overhoekse steunberen, roosvensters, balustrade, klokkenverdieping met hoekpijlers en wimpergen met wijzerplaten) onder een ingesnoerde achtkante naaldspits, driebeukig schip met lessenaarsdaken over de zijbeuken en steunberen, transept met topgevels en roosvensters, zijkapellen met afgeschuinde hoek, koor met driezijdige sluiting en schoorsteen, plat tussenlid en achtkante sacristie; oorsprong op de kruising van de nokken van schip en transept, X-as langs de nok van toren naar koor.',realWorld:{groundNapM:G,groundNorthWestNapM:136.2,groundSouthNapM:137.1,towerM:[7.96,7.96],towerLowerStageTopNapM:154.3,towerBalustradeNapM:162.2,towerCorniceNapM:170.0,clockGableTopNapM:172.4,spireTopNapM:189.5,naveWidthM:8.5,naveEaveNapM:153.9,naveRidgeNapM:159.55,aisleWallNapM:145.9,aisleInnerNapM:148.6,widthM:17.2,transeptM:[8.5,17.2],choirEndM:16.6,sacristyM:[8.3,6.1],sacristyEaveNapM:144.2,sacristyRidgeNapM:148.1,chimneyTopNapM:158.0,lengthM:57.0,built:'1868-1877 naar ontwerp van F.F. van Schoubroeck, ingewijd 1877'},sources:['https://nl.wikipedia.org/wiki/Sint-Jozefkerk_(Waubach)','https://monumentenregister.cultureelerfgoed.nl/monumenten/23865','https://reliwiki.nl/index.php/Waubach_(Ubach_over_Worms),_Kerkstraat_31_-_Jozef','https://commons.wikimedia.org/wiki/Category:Sint-Jozefkerk_(Waubach)','https://www.openstreetmap.org/way/283633235','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0882100000007295','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
