import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Christophoruskerk (Hervormde kerk) in Geesteren (gemeente Berkelland), Kerkplein 1, rijksmonument 9883. Laatgotische kerk
// op de dorpsbrink: een enkelbeukig schip van drie traveeën met zware steunberen en een smaller koor met driezijdige sluiting
// (beide circa 1500), en een forse toren (14e eeuw) van drie geledingen met galmgaten, bekroond door een zadeldak tussen twee
// trapgevels (circa 1628, na de brand van 1586). Tegen de zuid- en noordzijde, op de overgang van schip naar koor, staan twee
// lage aanbouwen onder een schilddak (de oude sacristie, sinds 1836 consistoriekamer, en een portaal). Eén BAG-pand
// (1859100000794374, bouwjaar 1628) voor toren, schip, koor en aanbouwen (Rijksmonumentenregister; Reliwiki; foto's RCE
// 1930-1990 en Commons 2015-2024).
// Gebouwstelsel: u langs de as naar het oosten (-0,85 graden in RD: BAG-langsgevels -0,9 en -0,8 graden, de AHN-nokken van
// toren, schip en koor evenwijdig), v 90 graden linksom (naar het noorden); (u, v) = (0, 0) op de westgevel van het schip ter
// hoogte van de zuidgevel, RD 233031,10 / 461818,70. De oorsprong van het model ligt op (u, v) = (11, 6,83) in het schip.
// Alle hoogtes in NAP; het maaiveld ligt op NAP +16,9 voor de toren en langs de zuidgevel, +17,2 langs de noordgevel en
// +17,1-17,5 rond het koor (AHN dtm_05m; 3D BAG +16,52); het model staat op NAP +17,05.
const slug='christophorus-kerk-geesteren',deg=-0.85,rad=deg*Math.PI/180,G0=17.05,B=G0-.3,U0=11,V0=6.83;
const C0=[233031.10,461818.70],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
// Dakvlak dat op de muurlijn door (pu, pv) met buitenwaartse normaal n op hoogte E begint en met helling k naar binnen stijgt.
const wallPlane=([pu,pv],n,E,k)=>{const [nu,nv]=unit(n);return [-k*nu,-k*nv,E+k*(pu*nu+pv*nv)]};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];

// Schip (BAG: u = 0 tot 16,3, v = 0,13 tot 13,52; de oostgevel op u = 16,3 volgt uit de knik in de AHN-nok): zadeldak met de
// nok op het midden v = 6,83 en NAP +36,2 (AHN 36,1-36,2), goten op NAP +28,5 (helling 1,15, AHN-vlakken 1,1-1,2 op beide
// zijden). Op de top van de oostgevel boven het koordak een gemetseld blok tot NAP +37,0 (AHN 36,9; foto vanuit het zuidoosten).
const NU1=16.3,NV0=.13,NV1=13.52,NE=28.5,NK=1.15,NR=+(NE+NK*(NV1-NV0)/2).toFixed(2);
const nave=trim(prism(rect(0,NV0,NU1,NV1),B,NR+1),[wallPlane([0,NV0],S,NE,NK),wallPlane([0,NV1],N,NE,NK)]);
const gablePier=prism(rect(15.8,6.3,16.8,7.35),NR-2,37.0);

// Koor (BAG: v = 1,32 tot 12,15, sluiting met drie zijden van 4,5-4,6 m tot u = 29,0): zadeldak met de nok op NAP +34,8 (AHN
// 34,8 van u = 16,3 tot 24,1), goten op NAP +28,5 en een driezijdig schild over de sluiting (AHN-helling 1,3: 34,2 op
// u = 24,5, 32,3 op u = 26,0).
const CH=[[NU1-.3,1.32],[25.72,1.32],[29,4.51],[29,8.96],[25.94,12.15],[NU1-.3,12.15]];
const nSE=[3.19,-3.28],nNE=[3.19,3.06],CK=1.163,CKE=1.3,CR=+(NE+CK*(12.15-1.32)/2).toFixed(2);
const choir=trim(prism(CH,B,CR+1),[wallPlane([0,1.32],S,NE,CK),wallPlane([0,12.15],N,NE,CK),
  wallPlane([25.72,1.32],nSE,NE,CKE),wallPlane([29,0],E,NE,CKE),wallPlane([29,8.96],nNE,NE,CKE)]);

// Aanbouwen tegen de zuid- en noordgevel op de overgang van schip naar koor, elk onder een schilddak met de nok haaks op de
// kerk en een schild naar buiten (foto's RCE 20076467, 20076470, 20076471). Zuid (BAG u = 16,0 tot 21,9, v = -4,25 tot de
// muur): goot NAP +21,5, nok NAP +24,8 (AHN 24,8). Noord (BAG u = 16,7 tot 21,8, v tot 17,7): goot NAP +21,0, nok NAP +23,8
// (AHN 23,8).
const annex=(u0,u1,vIn,vOut,Ez,k)=>{const out=vOut<vIn?S:N,poly=rect(u0,Math.min(vIn,vOut),u1,Math.max(vIn,vOut));
  return trim(prism(poly,B,Ez+k*(u1-u0)/2+1),[wallPlane([u0,0],W,Ez,k),wallPlane([u1,0],E,Ez,k),wallPlane([0,vOut],out,Ez,k)])};
const annexS=annex(16.0,21.9,NV0+.6,-4.25,21.5,1.12),annexN=annex(16.69,21.79,NV1-.6,17.7,21.0,1.1);

// Toren (BAG: u = -7,41 tot 0 vrij voor het schip, v = 2,79 tot 11,09; de oostelijke trapgevel staat in het AHN op u = 0,2-1,0,
// dus de toren loopt 1 m in het schip). Drie geledingen, elk 0,15 m ingesprongen met een afzaat van 45 graden op 12,2 en
// 18,2 m boven het maaiveld (foto's RCE 20359588 en 20076478, geschaald op de goothoogte), goten op NAP +40,9 en een zadeldak
// langs de as met de nok op NAP +46,4 (AHN 46,3-46,4, helling 1,33). Op de west- en oostgevel een trapgevel van vier treden
// van 0,9 m aan elke kant en een topstuk tot NAP +47,25 (AHN 47,2; de windwijzer is te dun om te printen). Tegen de noordzijde
// een smalle traptoren tot NAP +28,8 (BAG 0,64 m uit de gevel, AHN 28,4-29,6).
const TU0=-7.41,TU1=1.0,TV0=2.79,TV1=11.09,TS=.15,T1=G0+12.2,T2=G0+18.2,TE=40.9,TK=1.325,TCV=(TV0+TV1)/2;
const tRect=i=>rect(TU0+i*TS,TV0+i*TS,TU1-i*TS,TV1-i*TS);
const tTop=tRect(2),[gu0,gv0]=tTop[0],[gu1,gv1]=tTop[2],TR=+(TE+TK*(gv1-gv0)/2).toFixed(2);
const stepParts=[];
for(const [a,b] of [[gu0,gu0+1.0],[gu1-1.0,gu1]]){
  for(let i=0;i<4;i++){const z=TE+1.3*(i+1);stepParts.push(prism(rect(a,gv0+.9*i,b,gv0+.9*(i+1)),TE-.4,z),prism(rect(a,gv1-.9*(i+1),b,gv1-.9*i),TE-.4,z))}
  stepParts.push(prism(rect(a,gv0+3.6,b,gv1-3.6),TE-.4,47.25))}
const tower=union([
  prism(tRect(0),B,T1),hull([...at(tRect(0),T1-.01),...at(tRect(1),T1+TS)]),
  prism(tRect(1),T1,T2),hull([...at(tRect(1),T2-.01),...at(tRect(2),T2+TS)]),
  prism(tTop,T2,TE),
  trim(prism(tTop,TE-.5,TR+1),[wallPlane([0,gv0],S,TE,TK),wallPlane([0,gv1],N,TE,TK)]),
  ...stepParts,
  hull([...at(rect(-3.19,TV1-.3,-.77,11.69),B),...at(rect(-3.19,TV1-.3,-.77,11.69),28.0),...at(rect(-3.19,TV1-.3,-.77,TV1),28.8)])]);

// Steunberen (BAG 0,86-0,91 m breed en 1,63 m diep; foto's RCE 20076467, 20076471, 20325233): langs het schip drie
// versnijdingen met afzaten van 45 graden en een schuine kap tot 10,6 m boven het maaiveld, ook op de westhoeken en op de
// overgang naar het koor (daar boven de aanbouwen uit); op de vier hoeken van de koorsluiting diagonaal, 0,85 m breed en 1,5 m
// diep. Tegen de aanbouwen kleinere hoekberen.
const buttress=(u,v,n,{w=.9,st=[[1.63,1.0],[1.35,4.5],[1.0,9.6]],top=10.6}={})=>{const a=unit(n),t=[-a[1],a[0]];
  const pt=(s,o,z)=>[u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,G0+z],parts=[];let z0=B-G0;
  st.forEach(([d,zt],j)=>{const p=[],last=j===st.length-1;
    for(const s of [-w/2,w/2]){if(last)for(const [o,z] of [[-.3,z0],[d,z0],[d,top-d],[-.3,top+.3]])p.push(pt(s,o,z));
      else{const dn=st[j+1][0];for(const [o,z] of [[-.3,z0],[d,z0],[d,zt],[dn,zt+d-dn],[-.3,zt+d-dn+.3]])p.push(pt(s,o,z))}}
    parts.push(hull(p));z0=zt});
  return union(parts)};
const bis=(...ns)=>ns.map(unit).reduce((s,[a,b])=>[s[0]+a,s[1]+b],[0,0]);
const cb={w:.85,st:[[1.5,1.0],[1.2,5.0],[.9,9.2]],top:10.2};
const buttresses=union([
  ...[.43,5.77,11.0,16.23].map(u=>buttress(u,NV0,S)),...[.52,5.85,11.21,16.36].map(u=>buttress(u,NV1,N)),
  buttress(16.23,-4.25,S,{w:.76,st:[[.95,1.0],[.7,3.0]],top:3.8}),buttress(21.9,-4.25,[1,-1],{w:.8,st:[[.9,1.0],[.65,3.0]],top:3.8}),
  buttress(25.72,1.32,bis(S,nSE),cb),buttress(29,4.51,bis(nSE,E),cb),buttress(29,8.96,bis(E,nNE),cb),buttress(25.94,12.15,bis(nNE,N),cb)]);

// Vensters, deuren en galmgaten als blinde nissen; het profiel (s, z boven het maaiveld) op het gevelvlak wordt aan de
// achterkant evenveel verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const square=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1],[-r,z1]]};
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],G0+z+dz]);return hull(p)};
const cuts=[];
// Schip: in elke travee een groot spitsboogvenster van 2,0 m (3,6-10,2 m); aan de noordzijde in de middelste travee een
// spitsboogdeur onder een verhoogd venster (foto's RCE 20076467, 20076471).
for(const u of [3.1,8.4,13.6])cuts.push(niche([u,NV0],S,pointed(2.0,3.6,10.2)));
for(const u of [3.2,13.5])cuts.push(niche([u,NV1],N,pointed(2.0,3.6,10.2)));
cuts.push(niche([8.5,NV1],N,pointed(2.0,4.6,10.2)),niche([8.5,NV1],N,pointed(1.3,.15,3.0)));
// Koor: een spitsboogvenster van 1,7-1,8 m in de zuid- en noordmuur en in elk van de drie sluitingsvlakken.
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
cuts.push(niche([24.0,1.32],S,pointed(1.7,3.6,10.0)),niche([24.1,12.15],N,pointed(1.7,3.6,10.0)),
  niche(mid([25.72,1.32],[29,4.51]),nSE,pointed(1.8,3.6,10.0)),niche([29,6.735],E,pointed(1.8,3.6,10.0)),
  niche(mid([29,8.96],[25.94,12.15]),nNE,pointed(1.8,3.6,10.0)));
// Toren: rondboogdeur van 1,3 m en een rondboogvenster erboven in de westgevel; in de tweede geleding op west, zuid en noord
// twee gekoppelde spitsboogvensters, in de derde geleding op alle vier de zijden twee galmgaten (de oostzijde boven het
// schipdak), en een klein venster in de westelijke trapgevel (foto's RCE 20359588, 20076478, 20325233).
const tFace=i=>({W:[[TU0+i*TS,TCV],W],S:[[(TU0+TU1)/2,TV0+i*TS],S],N:[[(TU0+TU1)/2,TV1-i*TS],N],E:[[TU1-i*TS,TCV],E]});
const pair=([[u,v],n],prof,depth=.4)=>{const t=[-unit(n)[1],unit(n)[0]];for(const s of [-1.6,1.6])cuts.push(niche([u+t[0]*s,v+t[1]*s],n,prof,depth))};
cuts.push(niche(...tFace(0).W,round(1.3,.15,2.9)),niche(...tFace(0).W,round(.9,3.8,5.6)));
for(const f of ['W','S','N'])pair(tFace(1)[f],pointed(1.1,13.6,17.0));
for(const f of ['W','S','N','E'])pair(tFace(2)[f],pointed(1.1,19.6,22.6));
cuts.push(niche([gu0,TCV],W,square(.9,26.0,27.2)));
// Aanbouwen: zuidelijke met twee vensters in de zuidgevel en een deur in de oostgevel, noordelijke met een deur in de
// noordgevel en twee vensters in de oostgevel (foto's RCE 20076470, 20076471).
for(const u of [17.8,20.1])cuts.push(niche([u,-4.25],S,square(1.0,1.0,2.6)));
cuts.push(niche([21.9,-2.2],E,square(1.0,.15,2.4)),niche([19.24,17.7],N,square(1.0,.15,2.4)));
for(const v of [14.6,16.5])cuts.push(niche([21.79,v],E,square(1.0,1.0,2.4)));

const solid=union([nave,gablePier,choir,annexS,annexN,tower,buttresses]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,8 m buiten de gevels (modelcoördinaten): voor en naast de toren, langs de zuid- en noordgevel van het
// schip tussen de steunberen, voor de aanbouwen en achter de koorsluiting.
const gp=[[-8.1,4],[-8.1,10],[-4,2.1],[3.1,-.6],[8.4,-.6],[13.6,-.6],[3.2,14.2],[8.3,14.2],[13.5,14.2],[19,-5.0],[19.2,18.4],[29.8,6.7]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Christophoruskerk Geesteren',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1859100000794374'],
  description:'Christophoruskerk in Geesteren (Kerkplein 1): enkelbeukig schip van drie traveeën onder een zadeldak met zware steunberen en grote spitsboogvensters als nissen, het smallere koor met driezijdige sluiting onder een schild en diagonale hoekberen, twee lage aanbouwen onder een schilddak op de overgang van schip naar koor, en de westtoren van drie geledingen met gekoppelde vensters en galmgaten als nissen onder een zadeldak tussen twee trapgevels; oorsprong in het schip, x-as langs de nok naar het oosten.',
  realWorld:{groundNapM:G0,naveRidgeNapM:NR,naveEavesNapM:NE,naveRoofPitchDeg:49,choirRidgeNapM:CR,towerEavesNapM:TE,towerRidgeNapM:TR,towerGableTopNapM:47.25,towerM:[+(TU1-TU0).toFixed(2),+(TV1-TV0).toFixed(2)],naveM:[NU1,+(NV1-NV0).toFixed(2)],choirWidthM:10.83,churchLengthM:36.4,towerBuilt:'14e eeuw, zadeldak en trapgevels circa 1628',naveChoirBuilt:'circa 1500',restored:'1929-1930'},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/9883','https://reliwiki.nl/index.php/Geesteren,_Kerkplein_1_-_Hervormde_Kerk','https://nl.wikipedia.org/wiki/Hervormde_kerk_(Geesteren)','https://www.openstreetmap.org/way/53418865','https://commons.wikimedia.org/wiki/Category:Christophoruskerk_(Geesteren,_Gelderland)','https://commons.wikimedia.org/wiki/File:Overzicht_westgevel_kerktoren_-_Geesteren_-_20359588_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_na_de_restauratie,_naar_het_noord-westen_-_Geesteren_-_20076467_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_na_de_restauratie,_naar_het_zuid-oosten_-_Geesteren_-_20076471_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Zicht_vanuit_het_zuidoosten_-_Geesteren_-_20325233_-_RCE.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1859100000794374','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
