import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Mariakerk Mantgum: eenbeukige kerk van circa 1500 op de terp, in 1865-1867 naar ontwerp van J.I. Douma verhoogd,
// gepleisterd en voorzien van spitsboogvensters, met een vijfzijdige koorsluiting; de westtoren van drie geledingen
// met ingesnoerde spits is van 1868 (Wikipedia, rijksmonument 8498). BAG-pand 0140100000166498 (kerk en toren; de
// BAG noemt bouwjaar 1902).
// Stelsel: u oost langs de nok (RD 13,56°, de langsgevels in de BAG en de nok in het AHN-DSM), v noord, u = 0 / v = 0
// op RD 177303,021 / 571350,996 (zuidwesthoek van het schip in de BAG); z boven NAP +3,8 m (laagste AHN-DTM-punt van
// de maaiveldpunten, voor de oostzijde; de terp loopt van NAP +4,4 bij de toren af naar +3,8 bij het koor). Aan het
// eind verschoven naar u 9,75 / v 5,18 (midden tussen torenfront en koorsluiting, op de nok).
const slug='mariakerk-mantgum',B=-.3,NAP=3.8,O=[177311.284,571358.318],axis=[.972106,.234543];
const roofed=(poly,planes,z=45)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const normal=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return [(q[1]-p[1])/l,-(q[0]-p[0])/l]};
const ring=(poly,z)=>poly.map(([x,y])=>[x,y,z]);
// Verschuif elke zijde van een convexe veelhoek (linksom) met d[i] naar buiten en snijd de nieuwe zijden.
const offset=(poly,d)=>{const m=poly.length,L=poly.map((p,i)=>{const q=poly[(i+1)%m],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t:[dx/l,dy/l]}});
  return poly.map((_,i)=>{const a=L[(i+m-1)%m],b=L[i],den=a.t[0]*b.t[1]-a.t[1]*b.t[0],s=((b.p[0]-a.p[0])*b.t[1]-(b.p[1]-a.p[1])*b.t[0])/den;return [a.p[0]+a.t[0]*s,a.p[1]+a.t[1]*s]})};

// Schip: langsgevels v 0 en 10,36, westgevel u 0, koorsluiting vanaf u 20,04 in vijf zijden van een tienhoek (BAG,
// symmetrisch om de nok gelegd). Dak uit het AHN-DSM (mediaan over u 2..18): beide dakvlakken 1,1 m per m (48°), nok
// NAP +16,9 op v 5,18, dus het dakvlak snijdt de muur op NAP +11,2. Koorsluiting onder schilden van 1,3 m per m
// vanaf dezelfde muurlijn (DSM: nok tot u 20,7, daarna 1,3..1,4 m per m dalend naar de oostzijde). Westgevel als
// topgevel tegen de toren (foto's: de dakrand loopt schuin omhoog naar de toren).
const VS=0,VN=10.36,VC=5.18,ZW=11.2-NAP,R=16.9-NAP,SN=(R-ZW)/VC,SK=1.3,EC=11.84-NAP;
const body=[[0,VS],[20.04,VS],[23.15,.95],[25.04,3.65],[25.04,6.71],[23.15,9.41],[20.04,VN],[0,VN]];
const plane=(i,k)=>{const p=body[i],n=normal(p,body[i+1]),d0=n[0]*p[0]+n[1]*p[1];return [-k*n[0],-k*n[1],ZW+k*d0]};
const nave=roofed(body,[0,1,2,3,4,5,6].map(i=>plane(i,i===0||i===6?SN:SK)));
// Bakgoot rondom (DSM: vlak op NAP +11,84 van 0,3 m buiten de muur tot waar het dakvlak erboven uitkomt, foto's: witte
// kroonlijst): kraag van 45° tot 0,4 m buiten de muur, niet langs de westgevel.
const lip=offset(body,body.map((_,i)=>i===body.length-1?0:.4));
const cornice=hull([...ring(body,EC-.85),...ring(lip,EC-.45),...ring(lip,EC),...ring(body,EC)]);
// Plint (foto's: donkere, iets uitspringende onderrand) met een afgeschuinde bovenkant.
const plinthPoly=offset(body,body.map(()=>.15));
const plinth=hull([...ring(plinthPoly,B),...ring(plinthPoly,.9),...ring(body,1.05)]);

// Steunberen (foto's en luchtfoto: tussen alle traveeën, op de westhoeken en op de hoeken van de koorsluiting):
// 0,9 m breed, 0,55 m diep, met een afzaat van 45° die 1,4 m onder de kroonlijst tegen de muur eindigt.
const BT=EC-.45-1.4;
const buttress=(c,n,w=.9,depth=.55)=>{const t=[-n[1],n[0]],pts=[];
  for(const s of [-w/2,w/2]){for(const d of [-.3,depth])pts.push([c[0]+t[0]*s+n[0]*d,c[1]+t[1]*s+n[1]*d,B]);
    pts.push([c[0]+t[0]*s+n[0]*depth,c[1]+t[1]*s+n[1]*depth,BT-depth],[c[0]+t[0]*s-n[0]*.3,c[1]+t[1]*s-n[1]*.3,BT+.3])}return hull(pts)};
const bis=(i)=>{const a=normal(body[i-1],body[i]),b=normal(body[i],body[(i+1)%body.length]),l=Math.hypot(a[0]+b[0],a[1]+b[1]);return [(a[0]+b[0])/l,(a[1]+b[1])/l]};
const BAY=20.04/6,BU=[.5,...[1,2,3,4,5].map(k=>k*BAY),20.04-.45];
const buttresses=[...BU.map(u=>buttress([u,VS],[0,-1])),...BU.map(u=>buttress([u,VN],[0,1])),...[2,3,4,5].map(i=>buttress(body[i],bis(i)))];

// Toren (BAG: u -5,55..0, v 2,15..8,0; AHN en foto's): drie geledingen die telkens 0,12 m terugspringen, banden op
// NAP +11,5 en +18,75 (foto van het zuiden, geschaald op de goot van het schip en de kroonlijst), kroonlijst van 0,45 m
// uitsteek tot NAP +23,5 (DSM rond de torenrand 23,4..23,5). Ingesnoerde achtkantige spits: van een afgeschuind
// vierkant op de kroonlijst snoert hij in tot een achtkant van 1,95 m straal op NAP +25,3 en loopt dan als naald
// tot NAP +40,8 (kegelfit op het DSM: top 41,2 inclusief bol, 8,1 m per m straal).
const TW=-5.55,TE=0,TS=2.15,TN=8.0,TU=(TW+TE)/2,TV=(TS+TN)/2,ST=.12,B1=11.5-NAP,B2=18.75-NAP,TC=23.5-NAP;
const stage=(k,z0,z1)=>prism(rect(TW+k*ST,TS+k*ST,TE-(k?.0:0),TN-k*ST),z0,z1);
const tower=union([stage(0,B,B1),stage(1,B1-.1,B2),stage(2,B2-.1,TC-.4)]);
const tp=offset(rect(TW,TS,TE,TN),[.15,.15,0,.15]),towerPlinth=hull([...ring(tp,B),...ring(tp,.9),...ring(rect(TW,TS,TE,TN),1.05)]);
const top=rect(TW+2*ST,TS+2*ST,TE,TN-2*ST),topOut=offset(top,[.45,.45,.45,.45]);
const towerCornice=hull([...ring(top,TC-.95),...ring(topOut,TC-.5),...ring(topOut,TC),...ring(top,TC)]);
const oct=(r,z,ph=Math.PI/8)=>Array.from({length:8},(_,k)=>[TU+r*Math.cos(ph+k*Math.PI/4),TV+r*Math.sin(ph+k*Math.PI/4),z]);
const SQ=2.45,CH=.7,square=[[TU-SQ+CH,TV-SQ],[TU+SQ-CH,TV-SQ],[TU+SQ,TV-SQ+CH],[TU+SQ,TV+SQ-CH],[TU+SQ-CH,TV+SQ],[TU-SQ+CH,TV+SQ],[TU-SQ,TV+SQ-CH],[TU-SQ,TV-SQ+CH]];
const KR=1.95,KZ=25.3-NAP,TOP=40.8-NAP;
const spire=union([hull([...ring(square,TC-.05),...oct(KR,KZ)]),hull([...oct(KR,KZ-.01),[TU,TV,TOP]])]);
// Lage aanbouw met lessenaarsdak in de hoek tussen de zuidzijde van de toren en het schip (foto's 2016 en 2019 van
// het zuiden): goot 2,0 m en aansluiting 3,0 m boven het maaiveld bij de toren (NAP +4,4).
const annex=roofed(rect(TW+.1,.1,TE,TS),[[0,.5,2.0+4.4-NAP-.5*.1]]);

let solid=union([nave,cornice,plinth,...buttresses,tower,towerPlinth,towerCornice,spire,annex]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 hoogte, spitse top (zijden 55°) of rondboog.
const niche=(c,n,w,z0,z1,depth=.35,k=1.4)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-k*r],[0,z1],[-r,z1-k*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const N=[0,1],Sd=[0,-1],W=[-1,0],cuts=[];
// Langsgevels (foto's 2016-2022): zes spitsboogvensters van 1,3 m per zijde tussen de steunberen, van NAP +6,4 tot
// +10,2; in de westelijke travee van de noordgevel een deur met een kleiner venster erboven.
const z=(h)=>h-NAP,WU=[0,1,2,3,4,5].map(k=>(k+.5)*BAY);
for(const u of WU)cuts.push(niche([u,VS],Sd,1.3,z(6.4),z(10.2)));
for(const u of WU.slice(1))cuts.push(niche([u,VN],N,1.3,z(6.4),z(10.2)));
cuts.push(niche([WU[0],VN],N,1.2,B,z(7.0),.35,1.0),niche([WU[0],VN],N,1.1,z(7.8),z(10.2)));
// Koorsluiting: vensters in de vier schuine zijden, de oostzijde blind (foto oostgevel RCE).
const side=(i,w,z0,z1)=>{const p=body[i],q=body[i+1];return niche([(p[0]+q[0])/2,(p[1]+q[1])/2],normal(p,q),w,z0,z1)};
for(const i of [1,2,4,5])cuts.push(side(i,1.2,z(6.4),z(10.2)));
// Toren: rondboogdeur in de westzijde, rondboogvenster in de onderste geleding (noord, zuid), hoge rondboognis in de
// tweede geleding (west, noord, zuid), twee galmgaten per zijde in de bovenste geleding (foto's 2009-2022).
const fW=TW,fS=TS,fN=TN;
cuts.push(niche([fW,TV],W,1.6,B,z(7.8),.4,1.0));
for(const [c,n] of [[[TU,fS],Sd],[[TU,fN],N]])cuts.push(niche(c,n,1.2,z(7.8),z(10.8),.35,1.0));
for(const [c,n] of [[[fW+ST,TV],W],[[TU,fS+ST],Sd],[[TU,fN-ST],N]])cuts.push(niche(c,n,1.4,z(12.4),z(16.6),.35,1.0));
for(const [c,n] of [[[fW+2*ST,TV],W],[[TU,fS+2*ST],Sd],[[TU,fN-2*ST],N],[[TE,TV],[1,0]]])for(const s of [-.85,.85]){const t=[-n[1],n[0]];
  cuts.push(niche([c[0]+t[0]*s,c[1]+t[1]*s],n,.9,z(19.7),z(21.9),.35,1.0))}
solid=solid.subtract(union(cuts)).translate([-9.75,-VC,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveld: punten 0,9 m buiten beide langsgevels, voor de koorsluiting en voor de toren.
const gp=[];for(const u of [2,8,14,19])gp.push([u-9.75,VS-VC-.9],[u-9.75,VN-VC+.9]);gp.push([25.9-9.75,-1.6],[25.9-9.75,1.5],[TW-.85-9.75,-1.6],[TW-.85-9.75,1.4]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Mariakerk Mantgum',origin:O,xAxis:axis,groundOffsetMetres:-.2,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0140100000166498'],description:'Eenbeukige gepleisterde kerk met spitsboogvensters tussen steunberen, bakgoot, vijfzijdige koorsluiting onder schilden en westtoren van drie geledingen met ingesnoerde achtkantige spits; oorsprong midden op de nok, X-as oost langs de nok.',realWorld:{groundNapM:NAP,wallPlaneNapM:11.2,corniceNapM:11.84,ridgeNapM:16.9,towerBandsNapM:[11.5,18.75],towerCorniceNapM:23.5,spireKinkNapM:25.3,spireTopNapM:40.8,lengthM:+(25.04-TW).toFixed(2),widthM:VN-VS,towerM:[+(TE-TW).toFixed(2),+(TN-TS).toFixed(2)]},sources:['https://nl.wikipedia.org/wiki/Mariakerk_(Mantgum)','https://monumentenregister.cultureelerfgoed.nl/monumenten/8498','https://commons.wikimedia.org/wiki/Category:Mariakerk,_Mantgum','https://www.openstreetmap.org/way/292938023','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0140100000166498','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
