import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Herfoarme tsjerke Wâlterswâld (Wouterswoude): zaalkerk, in 1805 herbouwd (lening 'tot opbouwinge van de kerk'), met een
// driezijdige oostsluiting onder een schilddak en een vermoedelijk 17e-eeuwse westtoren waarvan de topgevels en het zadeldak
// waarschijnlijk in 1805 zijn vervangen door de korte, ingesnoerde vierkante spits (DBNL, Noordelijk Oostergo); tegen de noordkant van de toren een lage aanbouw met lessenaarsdak.
// Eén BAG-pand: 1891100001633968 (de aanbouw ligt buiten de BAG-contour, in de nis tussen toren en noordgevel).
// Stelsel: u oost langs de nok (RD 0,515° vanaf oost, uit de BAG-langsgevels), v noord; u = 0 / v = 0 op RD 197694,695 /
// 590715,445 (midden van de westgevel van het schip, tegen de toren); z boven maaiveld NAP +2,4 m (AHN-DTM 2,2..2,6).
const slug='herfoarme-tsjerke-walterswald',B=-.3,NAP=2.4,O=[197694.695,590715.445],axis=[.99996,.008988];
const nap=z=>z-NAP;
const plane3=(p,q,r)=>{const a=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],b=[r[0]-p[0],r[1]-p[1],r[2]-p[2]];
  const n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];const s=n[2]<0?-1:1;
  // z = c0 + cu u + cv v  ->  [cu, cv, c0]
  const cu=-s*n[0]/(s*n[2]),cv=-s*n[1]/(s*n[2]);return [cu,cv,p[2]-cu*p[0]-cv*p[1]]};
const roofed=(poly,planes,z0=B,z=40)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};

// Schip (BAG): u 0..17,8, v ±3,675; driezijdige sluiting tot u 20,21 met een oostgevel van v -1,5..1,5.
const VW=3.675,UC=17.8,UE=20.21,VE=1.5,OH=.25;
const nave=[[0,-VW],[UC,-VW],[UE,-VE],[UE,VE],[UC,VW],[0,VW]];
// Overstek van 0,25 m langs de goten (luchtfoto, AHN: dakrand v -3,9..4,0 bij een DSM-verschuiving van 0,3 m naar het noorden).
const off=(poly,d)=>{const n=poly.length,lines=poly.map((p,i)=>{const q=poly[(i+1)%n],dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy);
  const nx=dy/L,ny=-dx/L;return {p:[p[0]+nx*d,p[1]+ny*d],d:[dx,dy]}});
  return lines.map((l,i)=>{const m=lines[(i+n-1)%n];const det=m.d[0]*l.d[1]-m.d[1]*l.d[0];
    const t=((l.p[0]-m.p[0])*l.d[1]-(l.p[1]-m.p[1])*l.d[0])/det;return [m.p[0]+m.d[0]*t,m.p[1]+m.d[1]*t]})};
// De westgevel van het schip (tegen de toren) heeft geen overstek: daar de oorspronkelijke u = 0 houden.
const roofPoly=off(nave,OH).map(([u,v])=>[Math.max(u,0),v]);
// Dak: nok NAP +12,8 (AHN-DSM 12,6..12,8, 3D BAG 12,95..13,0), helling 54,5° (AHN 1,4 per m), goot aan de dakrand NAP +7,3.
// Het schilddak boven de sluiting begint op u 17,9 (AHN: nok tot u 18,0, 3D BAG-vlakken 58..60°) en heeft rondom dezelfde goothoogte.
const R=nap(12.8),S=1.4,VO=VW+OH,E=R-S*VO,UA=17.9,apex=[UA,0,R];
const pS=[0,S,R],pN=[0,-S,R];
const ro=off(nave,OH);// hoekpunten van de dakrand, volgorde als nave
const pSE=plane3(apex,[...ro[1],E],[...ro[2],E]),pEast=plane3(apex,[...ro[2],E],[...ro[3],E]),pNE=plane3(apex,[...ro[3],E],[...ro[4],E]);
const planes=[pS,pN,pSE,pEast,pNE];
const walls=roofed(nave,planes);
const roof=roofed(roofPoly,planes,E-.3);
// Gootlijst: kraag van 45° van de muur naar de dakrand.
const kraag=hull([...nave.map(([u,v])=>[u,v,E-.55]),...roofPoly.map(([u,v])=>[u,v,E-.3])]);

// Toren (BAG u -5,15..0, v -2,32..2,28): muren tot de spitsvoet NAP +16,0 (3D BAG 15,9..16,1, AHN-DSM rand 16,1..16,2);
// witte kroonlijst 0,3 m uitstekend op een kraag van 45°; vierkante spits met een uitgezwenkte voet (3D BAG onderste vlakken 46..50°)
// en een steile naald tot NAP +21,1 (3D BAG 21,07, AHN-DSM 20,7 op 0,5 m).
const T0=-5.15,T1=0,W0=-2.32,W1=2.28,TU=(T0+T1)/2,TV=(W0+W1)/2,TC=nap(16.0),TTOP=nap(21.1);
const tr=(d,z)=>[[T0-d,W0-d,z],[T1+d,W0-d,z],[T1+d,W1+d,z],[T0-d,W1+d,z]];
const tower=prism(rect(T0,W0,T1,W1),B,TC);
const cornice=hull([...tr(0,TC-.55),...tr(.3,TC-.25),...tr(.3,TC)]);
const flare=hull([...tr(.3,TC-.05),...tr(-.3,TC+.75)]);
const spire=hull([...tr(-.3,TC+.7),[TU,TV,TTOP]]);

// Aanbouw tegen de noordkant van de toren (luchtfoto, RCE-foto's 1970): u -3,95..0, v 2,28..3,675, houten wanden,
// lessenaarsdak van 3,1 m tegen de toren naar 2,4 m aan de noordkant.
const annex=roofed(rect(-3.95,W1-.1,0.02,VW),[[0,-.5,3.1+.5*W1]]);

let solid=union([walls,roof,kraag,tower,cornice,flare,spire,annex]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 hoogte, top van 50°.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
// Rond venster (oculus): onderste helft rond, bovenkant spits onder 50°.
const oculus=(c,n,d,zc,depth=.3)=>{const t=[-n[1],n[0]],r=d/2,pts=[];
  for(const dd of [-.3,depth]){for(let k=0;k<=8;k++){const a=Math.PI+k*Math.PI/8;pts.push([c[0]+t[0]*r*Math.cos(a)-n[0]*dd,c[1]+t[1]*r*Math.cos(a)-n[1]*dd,zc+r*Math.sin(a)])}
    pts.push([c[0]-n[0]*dd,c[1]-n[1]*dd,zc+1.2*r])}return hull(pts)};
const Sd=[0,-1],Nd=[0,1],Wd=[-1,0],Ed=[1,0],cuts=[];
// Langsgevels (foto's 2016 en 2022, RCE 1970): vier rondboogvensters per kant, 1,25 m breed, borstwering 1,8 m, top 4,7 m.
for(const u of [4.4,8.4,12.4,16.4])cuts.push(niche([u,-VW],Sd,1.25,1.8,4.7),niche([u,VW],Nd,1.25,1.8,4.7));
// Oculus van 0,95 m in de zuidoostelijke sluitingswand (foto's 2016 en 2022), midden op 3,8 m.
{const a=nave[1],b=nave[2],c=[(a[0]+b[0])/2,(a[1]+b[1])/2],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);cuts.push(oculus(c,[dy/L,-dx/L],.95,3.8))}
// Toren: galmgaten 1,0 m breed van 10,3 tot 12,6 m (foto 2022: twee in de zuid- en westgevel, één in de noord- en oostgevel),
// wijzerplaten als ondiepe nis (0,9 m) onder het westelijke zuidgat en midden op de noordgevel, deur in de westgevel.
const G0=10.3,G1=12.6;
for(const u of [T0+1.3,T1-1.3])cuts.push(niche([u,W0],Sd,1.0,G0,G1));
cuts.push(niche([TU,W1],Nd,1.0,G0,G1));
for(const v of [W0+1.15,W1-1.15])cuts.push(niche([T0,v],Wd,1.0,G0,G1));
cuts.push(niche([T1,TV],Ed,1.0,G0+.5,G1));
cuts.push(oculus([T0+1.3,W0],Sd,.9,9.6,.15),oculus([TU,W1],Nd,.9,9.6,.15));
cuts.push(niche([T0,TV],Wd,1.2,0,2.6));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels rondom (kerkhof, AHN-DTM NAP +2,2..2,6).
const gp=[[-6,-1.2],[-6,1.2],[-2.6,-3.1],[-2,4.4],[4,-4.4],[10,-4.4],[16,-4.4],[4,4.4],[10,4.4],[16,4.4],[21,0],[19.8,-2.7],[19.8,2.7]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Herfoarme tsjerke Wâlterswâld',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.1891100001633968'],description:'Zaalkerk (herbouwd 1805) met driezijdige oostsluiting onder een schilddak van 54,5°, westtoren met kroonlijst en ingesnoerde vierkante spits, en een lage aanbouw met lessenaarsdak tegen de noordkant van de toren; oorsprong midden op de westgevel van het schip, X-as oost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:+(E+NAP).toFixed(2),ridgeNapM:12.8,towerCorniceNapM:16.0,spireTopNapM:21.1,naveM:[20.21,7.35],towerM:[5.15,4.6],roofPitchDeg:54.5,built:1805},sources:['https://dbnl.org/tekst/berg229noor03_01/berg229noor03_01_0018.php','https://www.openstreetmap.org/way/275310040','https://commons.wikimedia.org/wiki/File:Herfoarme_tsjerke,_W%C3%A2ltersw%C3%A2ld.jpg','https://commons.wikimedia.org/wiki/File:Herfoarme_tsjerke_fan_W%C3%A2ltersw%C3%A2ld_(2022).jpg','https://commons.wikimedia.org/wiki/File:Exterieur_noordgevel_-_Wouterswoude_-_20218396_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Kerk_vanuit_het_noorden_-_Wouterswoude_-_20218392_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_zuid-west_gevel_-_Wouterswoude_-_20218399_-_RCE.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1891100001633968','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
