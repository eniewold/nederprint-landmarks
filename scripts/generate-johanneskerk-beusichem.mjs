import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde kerk (St. Johannes de Doper) in Beusichem (gemeente Buren), Markt 14: rijksmonumenten 11412 (kerk) en 11413
// (toren). Tufstenen romaanse toren van ca. 1200 met vier geledingen en rondboogfriezen, in de 15e eeuw met een bakstenen
// klokkenverdieping verhoogd, onder een tentdak. Het gepleisterde pseudobasilicale schip (14e-15e eeuw) staat met de zijbeuken
// onder één zadeldak met lage goten; het hogere koor (begin 16e eeuw) heeft dezelfde dakvlakken maar smallere muren, dus
// hogere goten, steunberen en een vijfzijdige sluiting onder een gebroken schild. Tegen de noordzijde van het koor staat de
// 19e-eeuwse consistoriekamer onder een lessenaarsdak (Wikipedia, Reliwiki, RCE-foto's 1911-1930, Commons-foto's 2008-2018,
// AHN, 3D BAG, BAG).
// Gebouwstelsel: u langs de nok van toren naar koor (19,2 graden in RD: BAG-gevels 19,0-19,6 graden, de dakvlakken van de
// 3D BAG lopen in dit stelsel recht binnen 0,03 m/m), v 90 graden linksom (noordnoordwest), (u, v) = (0, 0) op de
// zuidwesthoek van het schip, RD 148446,0, 440066,2. De oorsprong van het model ligt op (u, v) = (14, 7,7) in het schip. Alle
// hoogtes in NAP; het maaiveld rond de kerk ligt op NAP +5,6 tot 5,9 (AHN dtm_05m), het model staat op NAP +5,8.
const slug='johanneskerk-beusichem',deg=19.2,rad=deg*Math.PI/180,G0=5.8,B=G0-.3,U0=14,V0=7.7;
const C0=[148446.0,440066.2],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op de lijn door p0 de hoogte z0 heeft en met helling k stijgt tegen de buitennormaal n in.
const edgePlane=(p0,n,k,z0)=>{const l=Math.hypot(n[0],n[1]),a=n[0]/l,b=n[1]/l;return [-k*a,-k*b,z0+k*(a*p0[0]+b*p0[1])]};
const sq=(cu,cv,hu,hv,z)=>[[cu-hu,cv-hv,z],[cu+hu,cv-hv,z],[cu+hu,cv+hv,z],[cu-hu,cv+hv,z]];

// Schip met zijbeuken (BAG en 3D BAG): zuidmuur op v = 0, noordmuur op v = 15,69, westmuur op u = 0, oostgevel op u = 20,85.
// Eén zadeldak over schip en koor: 3D BAG-vlakken z = 1,416 v + 12,13 (zuid, over de hele lengte) en z = -1,353 v + 33,47
// (noord, schip) en -1,432 v + 34,27 (noord, koor); samen helling 1,39 (54 graden), nok op v = 7,72 en NAP +23,1 (AHN-maximum
// 23,0-23,2 langs de hele nok). Goten van het schip op +12,4 (zuid) en +12,0 (noord): de lage zijmuren van de foto's.
const RV=7.72,RZ=23.1,K=1.39,NW=15.69,NE=20.85;
const ridgePlanes=[[0,K,RZ-K*RV],[0,-K,RZ+K*RV]];
const nave=trim(prism(rect(0,0,NE,NW),B,RZ+1),ridgePlanes);
const roofZ=v=>RZ-K*Math.abs(v-RV);

// Koor (BAG): muren op v = 2,95 en 12,3 (de BAG-inham tussen de noordelijke steunberen), van het schip tot u = 31,3, met een
// vijfzijdige sluiting tot u = 34,9; de hoekpunten liggen in de BAG op de snijpunten van de muurstukken tussen de steunberen.
// De zijdaken zijn de vlakken van het schip, dus goten op +16,5 en +16,7 (AHN 16,3-16,6); de sluiting met vijf schilden van
// 60 graden (3D BAG 1,69-1,76) vanaf de goot op +16,5.
const ZE=16.5,KA=1.7;
const apse=[[31.3,2.95],[33.45,4.25],[34.9,6.35],[34.9,9.05],[33.3,11.1],[31.25,12.3]];
const choirPoly=[[NE-.3,2.95],...apse,[NE-.3,12.3]];
const facetNormal=(p,q)=>[q[1]-p[1],-(q[0]-p[0])];
const apsePlanes=apse.slice(0,-1).map((p,i)=>edgePlane(p,facetNormal(p,apse[i+1]),KA,ZE));
const choir=trim(prism(choirPoly,B,RZ+1),[...ridgePlanes,...apsePlanes]);

// Consistoriekamer (BAG): u = 20,58 tot 27,58, tot v = 19,08 tegen de noordmuur van het koor, met een lessenaarsdak van
// 45 graden (3D BAG z = -1,013 v + 28,87) van de koorgoot op +16,4 tot de goot op +9,5.
const CU0=20.58,CU1=27.58,CV1=19.08;
const consistory=trim(prism(rect(CU0,12.0,CU1,CV1),B,17),[[0,-1.0,16.4+12.3]]);

// Toren (BAG, AHN-omhullende, foto's): onderste geleding op de BAG-voet u = -6,3 tot 0,7, v = 4,1 tot 11,6, tot de eerste
// rondboogfries op NAP +12,6; daarboven telkens iets ingesprongen tot de bakstenen klokkenverdieping van 6,4 m in het vierkant
// (AHN-omhullende op 24-26 m: u = -6,0 tot 0,4, v = 4,65 tot 11,05) vanaf +21,3 tot de goot op +26,5. Geledingen uit de foto's
// (fries op +12,6, +16,6 en +21,3). Tentdak met een kraag van 0,25 m en de top op NAP +32,0 (AHN: halve breedte 1,35 m op
// 30 m en 0,7 m op 31 m; 3D BAG-top 31,9; het AHN-maximum 32,9 is de windwijzer).
const TU=-2.8,TV=7.85,TT=32.0,TG=26.5;
const stages=[[B,12.6,3.5,3.75],[12.6,16.6,3.4,3.6],[16.6,21.3,3.3,3.4],[21.3,TG,3.2,3.2]];
const tparts=stages.map(([z0,z1,hu,hv])=>prism(rect(TU-hu,TV-hv,TU+hu,TV+hv),z0,z1));
for(let i=1;i<stages.length;i++){const [z,,hu,hv]=stages[i],[,,pu,pv]=stages[i-1],d=Math.max(pu-hu,pv-hv);
  tparts.push(hull([...sq(TU,TV,pu,pv,z-.01),...sq(TU,TV,hu,hv,z+d)]))}
const TK=.25,TH=3.2+TK;
tparts.push(hull([...sq(TU,TV,3.2,3.2,TG-.01),...sq(TU,TV,TH,TH,TG+TK)]),hull([...sq(TU,TV,TH,TH,TG+TK-.01),[TU,TV,TT]]));
const tower=union(tparts);

// Steunberen van het koor (BAG: 0,85-0,9 m breed, 1,05-1,15 m diep; foto's: afzaat halverwege, schuine kap onder de goot):
// zuid op u = 24,86 en 28,0, noord op u = 27,8 naast de consistoriekamer, en op de zes hoekpunten van de sluiting.
const buttress=(u,v,n,w=.9,d0=1.15,d1=.7,zm=G0+5.5,zt=15.9)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [o,z] of [[-.3,B],[d0,B],[d0,zm],[d1,zm+(d0-d1)],[d1,zt-d1],[-.3,zt+.3]])p.push([u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z]);return hull(p)};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const vertexNormal=i=>{const p=apse[i],nIn=i>0?unit(facetNormal(apse[i-1],p)):[0,-1],nOut=i<apse.length-1?unit(facetNormal(p,apse[i+1])):[0,1];return [nIn[0]+nOut[0],nIn[1]+nOut[1]]};
const buttresses=union([buttress(24.86,2.95,[0,-1]),buttress(28.0,2.95,[0,-1]),buttress(27.95,12.3,[0,1]),
  ...apse.map((p,i)=>buttress(p[0],p[1],vertexNormal(i)))]);

// Schoorsteen op de nok bij de overgang van schip naar koor (foto's 1911 en 2008).
const chimney=prism(rect(20.0,8.0,20.9,8.9),RZ-2,RZ+1.1);

// Vensters, deuren en blindnissen als nissen met een spitse top van 45 graden. niche: breedte langs de gevel, diepte naar
// binnen vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*.1,y+n[1]/l*.1,0])};
const S=[0,-1],N=[0,1],W=[-1,0];
const cuts=[];
// Schip (foto's 2008-2015): zuidgevel met de ingang en een venster erboven aan de westkant en vier rondboogvensters; aan de
// noordgevel vensters en blindnissen op dezelfde plaatsen.
cuts.push(niche(2.6,0,1.6,G0+.05,G0+3.3,S,.5),niche(2.6,0,1.2,G0+3.9,G0+5.8,S));
for(const u of [6.2,10.0,13.8,17.6])cuts.push(niche(u,0,1.3,G0+2.6,G0+5.8,S));
for(const u of [2.6,6.2,10.0,13.8,17.6])cuts.push(niche(u,NW,1.3,G0+2.4,G0+5.6,N));
// Koor: hoge spitsboogvensters tussen de steunberen en in elk vlak van de sluiting; de ingang van 1896 in het oostvlak.
for(const u of [22.7,26.4,29.6])cuts.push(niche(u,2.95,1.6,G0+3.5,G0+10.0,S));
cuts.push(niche(29.6,12.3,1.6,G0+3.5,G0+10.0,N));
apse.slice(0,-1).forEach((p,i)=>{const q=apse[i+1],m=[(p[0]+q[0])/2,(p[1]+q[1])/2],n=facetNormal(p,q);
  cuts.push(niche(m[0],m[1],1.2,G0+3.5,G0+10.0,n));if(i===2)cuts.push(niche(m[0],m[1],1.3,G0+.05,G0+2.7,n,.5))});
// Consistoriekamer: twee vensters in de noordgevel.
for(const u of [22.5,25.6])cuts.push(niche(u,CV1,1.0,G0+1.0,G0+3.0,N,.35));
// Toren: galmgaten in de klokkenverdieping, een blinde rondboognis in de derde en een kleine nis in de tweede geleding, aan de
// drie vrije zijden (zuid, west, noord; de oostzijde staat achter de nok).
for(const [z0,z1,w,si] of [[22.6,25.4,1.7,3],[17.2,20.7,1.1,2],[13.3,15.9,.9,1]]){const [,,hu,hv]=stages[si];
  cuts.push(niche(TU,TV-hv,w,z0,z1,S,.35),niche(TU,TV+hv,w,z0,z1,N,.35),niche(TU-hu,TV,w,z0,z1,W,.35))}

const solid=union([nave,choir,consistory,tower,buttresses,chimney]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,9 m buiten de gevels (modelcoördinaten): west van de toren, langs de zuidgevel van schip en koor,
// voor de sluiting, en langs de noordgevels van schip, consistoriekamer en koor.
const gp=[[-7.1,5.5],[-7.1,10.2],[2,-.8],[10,-.8],[17,-.8],[26.4,2.1],[33,2.9],[35.8,7.7],[33.6,12.4],[29.6,13.1],[24,19.9],[5,16.5],[14,16.5]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Johanneskerk Beusichem',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0214100000006945'],
  description:'Hervormde kerk (St. Johannes de Doper) aan de Markt in Beusichem: tufstenen romaanse toren (ca. 1200) met bakstenen klokkenverdieping en tentdak, pseudobasilicaal schip met zijbeuken onder één zadeldak van 54 graden met lage goten, hoger koor met dezelfde dakvlakken, steunberen, spitsboogvensters als nissen en een vijfzijdige sluiting onder een gebroken schild, en de 19e-eeuwse consistoriekamer onder een lessenaarsdak tegen de noordzijde van het koor; X langs de nok van toren naar koor (oostnoordoost), Y naar het noordnoordwesten, oorsprong in het schip op het maaiveld (NAP +5,8).',
  realWorld:{groundNapM:G0,ridgeNapM:RZ,naveEavesNapM:[+roofZ(0).toFixed(2),+roofZ(NW).toFixed(2)],roofPitchDeg:54.3,choirEavesNapM:ZE,apsePitchDeg:59.5,consistoryEavesNapM:9.5,towerEavesNapM:TG,towerTopNapM:TT,towerM:[7.0,7.5],churchM:[+(34.9+6.3).toFixed(2),NW],built:'toren ca. 1200, schip 14e-15e eeuw, koor begin 16e eeuw, consistoriekamer 19e eeuw'},
  sources:['https://nl.wikipedia.org/wiki/Nederlands_Hervormde_kerk_(Beusichem)','https://reliwiki.nl/index.php/Beusichem,_Markt_14_-_Johannes_de_Doper','https://monumentenregister.cultureelerfgoed.nl/monumenten/11412','https://monumentenregister.cultureelerfgoed.nl/monumenten/11413','https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Beusichem','https://commons.wikimedia.org/wiki/File:Zicht_op_de_kerk_vanuit_het_zuidoosten_-_Beusichem_-_20034371_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_naar_het_noord-westen_-_Beusichem_-_20034370_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Nederlands_Hervormde_Kerk_Beusichem_(2015).jpg','https://www.openstreetmap.org/way/277340220','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0214100000006945','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
