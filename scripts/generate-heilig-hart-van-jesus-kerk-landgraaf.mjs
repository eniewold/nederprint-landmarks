import {union,hull,prism,rect,ring3,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Heilig Hart van Jezuskerk in Nieuwenhagerheide (Landgraaf, Hoogstraat 137; rijksmonument 521672): kruiskerk van Joseph Wielders
// (1919-1920) in door het expressionisme beïnvloede vormen, met de grote toren van 1924 op de zuidwestelijke hoek en een klein
// klokkentorentje op de zuidoostelijke hoek van de voorgevel. Voor de voorgevel drie uitbouwen onder zadeldakjes (twee portalen en
// de doopkapel), langs beide zijgevels drie uitgebouwde nissen onder zadeldakjes; kruisarmen die trapsgewijs lager worden (een hoog
// deel op de nokhoogte van het schip en een lager uiteinde); kort schip achter de viering met de achtergevel, lager en smaller koor
// met een halfronde absis onder een half tentdak; aan de noordwestzijde de sacristie met schilddak, een bijsacristie onder plat en
// een platte gang naar het koor.
// Bouwstelsel: u langs de nok van de voorgevel naar het koor (azimut -38,5°; BAG-gevels en de nokken in het AHN), v haaks daarop
// naar het zuidwesten (90° linksom); (0, 0) op RD 200134,00 / 324478,00. Aan het eind schuift het model 2,15 m langs u en 2,12 m
// langs v, zodat de oorsprong op de as van het schip in de voorgevel ligt. z boven NAP +154,6 (AHN-DTM achter de absis; het terrein
// loopt op van +154,6 achter de kerk via +155,2 tot +155,9 langs de zijgevels naar +156,4 op het voorplein aan de Hoogstraat).
const slug='heilig-hart-van-jesus-kerk-landgraaf',B=-.3,G=154.6,O=[200134.0,324478.0],TH=-38.5*Math.PI/180,SU=2.15,SV=2.12;
const ax=[Math.sin(TH),Math.cos(TH)],nx=[-ax[1],ax[0]];
const axis=[+ax[0].toFixed(6),+ax[1].toFixed(6)],origin=[+(O[0]-SU*ax[0]-SV*nx[0]).toFixed(2),+(O[1]-SU*ax[1]-SV*nx[1]).toFixed(2)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=50,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op hoogte E op de muurlijn door p (uitwendige normaal n) begint en met k per meter naar binnen stijgt.
const pl=(p,n,E,k)=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l];return [-k*m[0],-k*m[1],E+k*(p[0]*m[0]+p[1]*m[1])]};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
const S=[0,-1],N=[0,1],W=[-1,0],E=[1,0];
// Kroonlijst langs de muur p0→p1 met uitwendige normaal n: bovenkant E+0,1, uitkraging o op een kraag van 45°.
const cor=(p0,p1,n,E,o=.3)=>{const pts=[];for(const e of [p0,p1]){const P=(d,z)=>[e[0]+n[0]*d,e[1]+n[1]*d,z];
  pts.push(P(-.05,E-o-.1),P(0,E-o-.1),P(o,E-.1),P(o,E+.1),P(-.05,E+.1))}return hull(pts)};
// Zich verjongende steunbeer op de muur in p (uitwendige normaal n): breedte w, diepte d onderaan, d/2 boven een afzaat op z1/2,
// afgedekt onder 45° tot z1.
const buttress=(p,n,w,d,z1,zm)=>{const t=[-n[1],n[0]],pts=[];for(const s of [-w/2,w/2])for(const [dd,z] of [[-.1,B],[d,B],[d,zm],[d/2,zm+d/2],[d/2,z1],[-.1,z1+d/2+.1]])
  pts.push([p[0]+t[0]*s+n[0]*dd,p[1]+t[1]*s+n[1]*dd,z]);return hull(pts)};

// ---------- Schip ----------
// Schip van 13,66 m breed (BAG-voorgevel v -8,95 .. 4,71; register 13,60 m) onder een zadeldak van 45° met de nok op NAP +175,95
// (3D BAG en AHN-DSM; register: 20 m boven peil), van de voorgevel (u -2,15) tot de achtergevel achter de viering (u 33,3).
const AV=-2.12,NV0=-8.95,NV1=4.71,R=nap(175.95),NK=1,NE=R-NK*(NV1-AV);
const naveRoof=[pl([0,NV1],[0,1],NE,NK),pl([0,NV0],[0,-1],NE,NK)];
const FU=-2.15,BU=33.3,nave=roofed(rect(FU,NV0,BU,NV1),naveRoof);
// Uitgebouwde biechtstoel- en beeldennissen, drie aan elke kant tussen de torens en de kruisarmen (BAG v -10,97; AHN-DSM: goot
// NAP +158,6, nok +160,2), elk onder een zadeldakje met de topgevel naar buiten.
const NU=[4.1,8.5,12.9],NW=3.0,ND=2.0,NIE=nap(158.6),NIR=nap(160.2);
const niche=(uc,sg)=>{const v0=sg<0?NV0:NV1,v1=v0+sg*ND,k=(NIR-NIE)/(NW/2);
  return roofed(rect(uc-NW/2,Math.min(v0,v1),uc+NW/2,Math.max(v0,v1)),[pl([uc-NW/2,0],W,NIE,k),pl([uc+NW/2,0],E,NIE,k)],NIR+.5)};
const niches=[...NU.map(u=>niche(u,-1)),...NU.map(u=>niche(u,1))];
// Drie uitbouwen voor de voorgevel (AHN-DSM: u -3,6 .. -2,15, goot NAP +160,0, nok +162,0; breedtes van frontale foto's): links naast
// de toren en rechts voor het klokkentorentje een entreeportaal, in het midden de doopkapel.
const PU=-3.6,PE=nap(160.0),porchSpans=[[NV1,-.6],[-.6,-4.6],[-4.6,-9.9]];
const porch=([a,b])=>{const w=Math.abs(a-b),c=(a+b)/2,k=.8;return roofed(rect(PU,Math.min(a,b),FU+.2,Math.max(a,b)),[pl([0,Math.max(a,b)],N,PE,k),pl([0,Math.min(a,b)],S,PE,k)],PE+w/2*k+.5)};
const porches=porchSpans.map(porch);

// ---------- Kruisarmen ----------
// Kruisarmen u 15,05 .. 30,0 (BAG), gevel tot gevel 25,38 m (register): een hoog deel tot 8,0 m uit de as onder een dwarskap op de
// nokhoogte van het schip (AHN-DSM), daarbuiten de lagere uiteinden met de nok op NAP +171,5 (3D BAG: goten +163,9, 44,5°).
const T=[15.05,30.0],TC=(T[0]+T[1])/2,TV=[AV-12.69,AV+12.69],HV=8.0,LR=nap(171.5),LE=LR-(TC-T[0]),HE=R-(TC-T[0]);
const armLow=roofed(rect(T[0],TV[0],T[1],TV[1]),[pl([T[0],0],W,LE,1),pl([T[1],0],E,LE,1)]);
const armHigh=roofed(rect(T[0],AV-HV,T[1],AV+HV),[pl([T[0],0],W,HE,1),pl([T[1],0],E,HE,1)]);

// ---------- Koor en absis ----------
// Koor achter de achtergevel van het schip (BAG v -7,77; symmetrisch om de as 11,3 m breed), u 33,3 .. 35,2, nok NAP +171,5 (AHN).
const QV0=-7.77,QV1=AV+(AV-QV0),QU=35.2,QE=LR-(QV1-AV);
const choir=roofed(rect(BU-.1,QV0,QU,QV1),[pl([0,QV1],N,QE,1),pl([0,QV0],S,QE,1)]);
// Halfronde absis (BAG en AHN: middelpunt u 34,7, straal 3,9) met een veelzijdige kroonlijst en een half tentdak van NAP +163,0 tot
// +166,7 tegen de koorgevel.
const AC=[34.7,AV],AR=3.9,AE=nap(163.0),AT=nap(166.7);
const half=(r)=>Array.from({length:13},(_,k)=>{const a=-Math.PI/2+Math.PI*k/12;return [AC[0]+r*Math.cos(a),AC[1]+r*Math.sin(a)]});
const apse=union([prism(half(AR),B,AE-.35),hull([...ring3(half(AR-.05),AE-.45),...ring3(half(AR+.3),AE-.05),...ring3(half(AR+.3),AE+.05)]),
  hull([...ring3(half(AR+.3),AE+.03),[AC[0],AC[1],AT]])]);

// ---------- Sacristie ----------
// Sacristie met schilddak (nok oost-west, dus langs v; AHN: goot NAP +162,5, nok +165,6 op u 37,3), u 34,2 .. 40,5, v 3,5 .. 10,8
// (BAG en AHN);
// bijsacristie met entree onder plat (NAP +160,1) tussen de westelijke kruisarm en de sacristie, iets teruggerooid (BAG v 10,02);
// platte gang tussen sacristie en absis (NAP +160,9).
const SC=[34.2,3.5,40.5,10.8],SE=nap(162.5),SK=1.0;
const sacristy=roofed(rect(...SC),[pl([SC[0],0],W,SE,SK),pl([SC[2],0],E,SE,SK),pl([0,SC[1]],S,SE,SK),pl([0,SC[3]],N,SE,SK)]);
const annex=prism(rect(T[1]-.1,3.4,SC[0]+.1,10.02),B,nap(160.1));
const corridor=prism(rect(QU-.1,1.9,40.4,SC[1]+.1),B,nap(160.9));

// ---------- Grote toren (1924) ----------
// Toren u -3,17 .. 2,5, v 4,71 .. 10,07 (BAG). Schacht tot NAP +182,2, daarboven de iets ingesnoerde klokkenverdieping (0,25 m in)
// met galmgaten tot +184,3, een kroonlijst op een kraag van 45° tot +185,0 en een leien tentdak van 67° tot +192,0 (3D BAG-nok
// 192,03; AHN-DSM 192,5 met de weerhaan; register: spits 35,8 m boven peil).
const TW=[-3.17,NV1,2.5,10.07],TCc=[(TW[0]+TW[2])/2,(TW[1]+TW[3])/2],TB=nap(182.2),TBe=nap(184.3),TR=nap(185.0),TTOP=nap(192.0);
const tower=prism(rect(...TW),B,TB+.02);
const belfry=prism(grow(TW,-.25),TB-.05,TBe+.02);
const towerCor=hull([...at(grow(TW,-.3),TBe-.05),...at(grow(TW,.25),TR-.2),...at(grow(TW,.25),TR),...at(grow(TW,-.3),TR)]);
const spire=hull([...at(grow(TW,.25),TR-.02),[TCc[0],TCc[1],TTOP]]);

// ---------- Klokkentorentje ----------
// Vierkant torentje op de oostelijke hoek van de voorgevel (BAG u -2,18 .. 0,75, v -11,6 .. -8,95), romp tot NAP +172,0 (foto's), een
// kroonlijst en een leien tentdakje tot +175,5 (AHN-DSM; register: niet hoger dan de nok van het schip).
const KW=[-2.18,-11.6,.75,NV0+.05],KC=[(KW[0]+KW[2])/2,(KW[1]+KW[3])/2],KR=nap(172.0),KT=nap(175.5);
const turret=union([prism(rect(...KW),B,KR-.2),hull([...at(grow(KW,-.05),KR-.4),...at(grow(KW,.15),KR-.2),...at(grow(KW,.15),KR)]),
  hull([...at(grow(KW,.15),KR-.02),[KC[0],KC[1],KT]])]);

// ---------- Steunberen, kroonlijsten, schoorstenen, dakkapellen ----------
const BZ=nap(166.0);
const buttresses=[
  // achtergevel van het schip: steunberen op beide hoeken (BAG v -9,68) en op de koorgevel (lisenen tot de goot)
  buttress([BU-.45,NV0],S,.9,.75,BZ,nap(161.0)),buttress([BU-.45,NV1],N,.9,.75,BZ,nap(161.0)),
  buttress([QU,QV0+.45],E,.9,.6,nap(165.0),nap(160.0)),buttress([QU,QV1-.45],E,.9,.6,nap(165.0),nap(160.0)),
  // achter het klokkentorentje sluit een steunbeer de reeks nissen af (register)
  buttress([1.2,NV0],S,.9,2.2,nap(163.0),nap(159.0)),
  // hoeken van de kruisarmen
  ...[[T[0],TV[0],-1,-1],[T[1],TV[0],1,-1],[T[0],TV[1],-1,1],[T[1],TV[1],1,1]].flatMap(([u,v,su,sv])=>[
    buttress([u-su*.45,v],[0,sv],.9,.6,nap(162.0),nap(158.5)),buttress([u,v-sv*.45],[su,0],.9,.6,nap(162.0),nap(158.5))]),
];
const cornices=[cor([FU,NV0],[T[0],NV0],S,NE),cor([TW[2],NV1],[T[0],NV1],N,NE),cor([T[1],NV0],[BU,NV0],S,NE),cor([T[1],NV1],[BU,NV1],N,NE),
  ...[[TV[0],-1],[TV[1],1]].flatMap(([v,sg])=>[cor([T[0],sg>0?AV+HV:AV-HV],[T[0],v],W,LE),cor([T[1],sg>0?AV+HV:AV-HV],[T[1],v],E,LE)]),
  cor([BU,QV0],[QU,QV0],S,QE),cor([BU,QV1],[QU,QV1],N,QE)];
// Schoorstenen op de nok achter de voorgevel (foto's) en vóór de achtergevel (AHN-DSM NAP +177,0).
const chimneys=[prism(rect(-.9,AV-.45,0,AV+.45),R-1,nap(177.2)),prism(rect(31.9,AV-.45,32.8,AV+.45),R-1,nap(177.0))];
// Dakkapellen onder plat (register): op de zuidelijke dakvlakken van beide lagere kruisarmen (luchtfoto), op het noordelijke dakvlak
// van de oostelijke arm en van de sacristie (foto vanaf het kerkhof); 1,2 m breed, voorkant 1,1 m hoog.
const dormer=(uf,dir,vc,eave,k,base)=>{const zf=eave+k*Math.abs(uf-base),u1=uf-dir*1.6;
  return prism(rect(Math.min(uf,u1),vc-.6,Math.max(uf,u1),vc+.6),zf-.1,zf+1.1)};
const dormers=[dormer(T[0]+2.3,-1,AV-10.35,LE,1,T[0]),dormer(T[0]+2.3,-1,AV+10.35,LE,1,T[0]),dormer(T[1]-2.3,1,AV-10.35,LE,1,T[1]),
  dormer(SC[2]-1.0,1,7.2,SE,SK,SC[2])];

let solid=union([nave,...niches,...porches,armLow,armHigh,choir,apse,sacristy,annex,corridor,tower,belfry,towerCor,spire,turret,
  ...buttresses,...cornices,...chimneys,...dormers]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1; spitsboog (≥ 50°), rondboog, rond, ruit of recht, met een
// plafond dat onder 45° de muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch='pointed'}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const zc=(z0+z1)/2,hh=(z1-z0)/2;
  const prof=arch==='oval'?Array.from({length:16},(_,k)=>{const a=2*Math.PI*k/16;return [r*Math.cos(a),zc+hh*Math.sin(a),Math.sin(a)>0?1:0]}):
    arch==='diamond'?[[0,z0,0],[r,zc,0],[0,z1,1],[-r,zc,0]]:
    arch==='pointed'?[[-r,z0,0],[r,z0,0],[r,z1-1.2*r,1],[0,z1,1],[-r,z1-1.2*r,1]]:
    arch==='round'?[[-r,z0,0],[r,z0,0],...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [r*Math.cos(a),z1-r+r*Math.sin(a),1]})]:
    [[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const cuts=[];
// Voorgevel: groot rond venster (stervormige geleding), twee ruitvormige gevelstenen; rondboogdeuren in de portalen en drie
// spitsboogvensters in de doopkapel.
cuts.push(opening([FU,AV],W,3.6,nap(165.8),nap(169.4),{arch:'oval',depth:.35}));
for(const s of [-3.9,3.9])cuts.push(opening([FU,AV+s],W,1.1,nap(163.9),nap(165.0),{arch:'diamond'}));
for(const [a,b] of [porchSpans[0],porchSpans[2]])cuts.push(opening([PU,(a+b)/2],W,1.9,nap(156.3),nap(159.4),{arch:'round',depth:.45}));
for(const [dv,top] of [[-1.1,159.0],[0,159.4],[1.1,159.0]])cuts.push(opening([PU,(porchSpans[1][0]+porchSpans[1][1])/2+dv],W,.6,nap(157.4),nap(top)));
// Schip: boven de nissen aan elke kant vijf spitsboogvensters van verschillende hoogte; achter de kruisarmen één per kant.
const NWU=[3.2,5.7,8.25,10.8,13.3],NWT=[164.6,165.4,166.2,165.4,164.6];
for(const [v,n] of [[NV0,S],[NV1,N]]){NWU.forEach((u,i)=>cuts.push(opening([u,v],n,1.0,nap(161.3),nap(NWT[i]))));cuts.push(opening([31.6,v],n,1.2,nap(161.3),nap(166.0)))}
// Nissen: blinde spitsboog in elke topgevel.
for(const u of NU)for(const [v,n] of [[NV0-ND,S],[NV1+ND,N]])cuts.push(opening([u,v],n,1.1,nap(156.6),nap(158.9),{depth:.25}));
// Kruisarmen: vijf in hoogte toenemende spitsboogvensters in de kopgevel, smalle rechthoekige vensters in de topgevel van het hoge
// deel, een zij-ingang in de zuidgevel van de westelijke arm.
for(const [v,n] of [[TV[0],S],[TV[1],N]]){[[-4,163.0],[-2,164.0],[0,165.0],[2,164.0],[4,163.0]].forEach(([d,top])=>cuts.push(opening([TC+d,v],n,1.0,nap(158.6),nap(top))));
  for(const d of [-1.3,0,1.3])cuts.push(opening([TC+d,AV+Math.sign(n[1])*HV],n,.6,nap(171.9),nap(173.9),{arch:'flat',depth:.3}))}
cuts.push(opening([T[0],AV+10.3],W,1.4,nap(155.9),nap(158.6),{arch:'flat',depth:.4}));
// Koor: een spitsboogvenster in de oostelijke zijgevel (de westelijke ligt achter de sacristie); absis: drie spitsboogvensters.
cuts.push(opening([34.3,QV0],S,1.0,nap(160.0),nap(163.8)));
for(const a of [-45,0,45]){const r=a*Math.PI/180,n=[Math.cos(r),Math.sin(r)];cuts.push(opening([AC[0]+AR*n[0],AC[1]+AR*n[1]],n,.9,nap(158.5),nap(161.6),{depth:.25}))}
// Sacristie: twee gekoppelde spitsboogvensters in de noordgevel, deur naast de absis.
cuts.push(opening([SC[2],7.2],E,1.4,nap(157.6),nap(160.6)),opening([SC[2],7.2],E,1.4,nap(155.0),nap(156.4),{arch:'flat',depth:.25}));
// Grote toren: in elke vrije zijde twee ronde vensters boven de plint, gekoppelde spitsboogvensters tussen de lijsten, een verdiepte
// verticale omlijsting met smalle vensters, het uurwerk en drie galmgaten in de klokkenverdieping (in werkelijkheid vijf smalle).
const tf=[[[TW[0],TCc[1]],W,true],[[TCc[0],TW[3]],N,true],[[TW[2],TCc[1]],E,true],[[TCc[0],TW[1]],S,false]];
for(const [c,n,free] of tf){const t=[-n[1],n[0]],off=(s)=>[c[0]+t[0]*s,c[1]+t[1]*s];
  for(const s of [-1.1,0,1.1])cuts.push(opening(off(s),[n[0],n[1]],.9,nap(182.5),nap(184.0),{depth:.4}));
  cuts.push(opening(c,n,2.0,nap(179.4),nap(181.4),{arch:'oval'}));
  if(!free)continue;
  cuts.push(opening(c,n,1.2,nap(166.8),nap(178.8),{arch:'flat',depth:.3}));
  cuts.push(opening(c,n,1.6,nap(162.8),nap(165.0)));
  for(const s of [-1.1,1.1])cuts.push(opening(off(s),n,.9,nap(159.3),nap(160.2),{arch:'oval'}))}
// Klokkentorentje: rondboogvormig galmgat in de drie vrije zijden.
for(const [c,n] of [[[KW[0],KC[1]],W],[[KC[0],KW[1]],S],[[KW[2],KC[1]],E]])cuts.push(opening(c,n,.9,nap(169.8),nap(171.5),{arch:'round',depth:.3}));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
solid=solid.translate([SU,SV,0]);

// Maaiveld: punten 0,6 tot 1 m buiten de portalen, de toren, de nissen, de kopgevels van de kruisarmen, de absis en de sacristie.
const gp=[[-4.4,AV],[-4.1,TCc[1]],[8,NV0-ND-.8],[8,NV1+ND+.8],[TC,TV[0]-.8],[TC,TV[1]+.8],[32,NV0-1.6],[AC[0]+AR+.9,AV],[36,AV-5.8],
  [SC[2]+.8,7.2],[37.5,SC[3]+.8]].map(([u,v])=>[+(u+SU).toFixed(2),+(v+SV).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Heilig Hart van Jezuskerk Landgraaf',origin,xAxis:axis,groundOffsetMetres:-.15,groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0882100000015132'],
  description:'Rooms-katholieke Heilig Hart van Jezuskerk in Nieuwenhagerheide (Landgraaf): kruiskerk van Joseph Wielders (1919-1920) met de grote toren van 1924 met leien tentdak op de zuidwestelijke hoek, een klokkentorentje op de zuidoostelijke hoek, drie uitbouwen onder zadeldakjes voor de voorgevel en drie nissen langs elke zijgevel, trapsgewijs lagere kruisarmen, een lager koor met halfronde absis onder een half tentdak en de sacristie met schilddak; oorsprong op de as van het schip in de voorgevel, X-as langs de nok van de voorgevel naar het koor.',
  realWorld:{groundNapM:G,groundFrontNapM:156.4,groundSidesNapM:[155.2,155.9],naveRidgeNapM:175.95,naveEaveNapM:169.1,naveWidthM:13.66,transeptM:[14.95,25.38],
    transeptHighRidgeNapM:175.95,transeptLowRidgeNapM:171.5,transeptLowEaveNapM:164.0,choirRidgeNapM:171.5,choirWidthM:11.3,apseRadiusM:AR,apseEaveNapM:163.0,apseTopNapM:166.7,
    sacristyRidgeNapM:165.6,sacristyEaveNapM:162.5,towerM:[5.67,5.36],towerCorniceNapM:185.0,towerTopNapM:192.0,turretTopNapM:175.5,lengthM:42.4,built:'1919-1920 (J. Wielders), toren 1924'},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/521672','https://reliwiki.nl/index.php/Landgraaf,_Hoogstraat_137_-_Heilig_Hart_van_Jezus',
    'https://commons.wikimedia.org/wiki/Category:Heilig_Hart_Van_Jezuskerk_(Nieuwenhagen)','https://www.openstreetmap.org/way/284654909',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0882100000015132','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0',
    'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
