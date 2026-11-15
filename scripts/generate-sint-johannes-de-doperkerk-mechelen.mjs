// Sint-Johannes de Doperkerk (Sint-Jan de Doperkerk), Mechelen (Gulpen-Wittem), rijksmonument 39226.
// Middeleeuwse kerk, na brand (1568) in 1810-1811 herbouwd en verhoogd naar plannen van Mathias Soiron;
// 1863-1867 westwaarts verlengd met bakstenen pseudotransepten en de westtoren (twee geledingen, ingesnoerde
// naaldspits); 1935 een nieuwe oostpartij van Joseph Cuypers in kunradersteen: hoger koorblok met dwarsarmen,
// halfronde (twaalfzijdige) apsis met lisenenfries, twee kleine absidiolen, dakruiter op de nok, en aan de
// noordkant een sacristievleugel met dakkapellen.
// Bouwstelsel (u, v): u langs de kerkas van de toren naar het koor (27,3 graden linksom van RD-oost, gemeten
// aan de dakvlakken in de 3D BAG en de nokken in het AHN), v naar het noordnoordwesten; oorsprong op de nok
// van het schip ter hoogte van het pseudotransept. Hoogtes hieronder zijn gemeten t.o.v. NAP +110,66 m
// (3D BAG-maaiveld); het model staat met z = 0 op NAP +111,66 m, het kerkhof rond de kerk.
// Maten uit BAG (contour), 3D BAG LoD2.2 (dakhellingen), AHN dsm_05m/dtm_05m (nokken, goten, toren, apsis)
// en foto's (spits, vensters, nissen, dakruiter, dakkapellen).
import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='sint-johannes-de-doperkerk-mechelen';
const G=1.0,BZ=G-.3;                        // maaiveld (gemeten t.o.v. NAP +110,66) en onderkant van het model
const TH=27.3*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)];
const O=[192966.27,311992.5];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=40)=>{let s=prism(poly,BZ,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// zadeldak langs u (nok op v = 0) en dwars zadeldak langs v (nok op u = uc)
const gableU=(u0,u1,W,ridge,sl)=>roofed(rect(u0,-W,u1,W),[[0,-sl,ridge],[0,sl,ridge]]);
const gableV=(u0,u1,v0,v1,uc,ridge,sl)=>roofed(rect(u0,v0,u1,v1),[[-sl,0,ridge+sl*uc],[sl,0,ridge-sl*uc]]);
// overstekende goot langs een zadeldak langs u: o uit de muur, onderkant onder 45 graden
const eaves=(u0,u1,W,ridge,sl,o=.3,t=.15)=>[1,-1].map(s=>{const z=v=>ridge-sl*v,p=[];for(const u of [u0,u1])p.push([u,s*(W-.1),z(W-.1)],[u,s*W,z(W)-sl*o-t-o],[u,s*(W+o),z(W+o)-t],[u,s*(W+o),z(W+o)]);return hull(p)});
// blinde rondboognis in een gevel: c op het geveloppervlak, n buitennormaal
const niche=([cu,cv],[nu,nv],w,z0,z1,depth=.35)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const r=w/2,t=[-nv,nu],p=[];const prof=[[-r,z0],[r,z0]];for(let k=0;k<=8;k++){const a=Math.PI*k/8;prof.push([r*Math.cos(a),z1-r+r*Math.sin(a)*1.15])}prof.push([0,z1+.05]);for(const [a,z] of prof)for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// rond venster als nis, bovenkant spits onder 50 graden zodat het printbaar is
const rose=([cu,cv],[nu,nv],R,zc,depth=.35)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const t=[-nv,nu],q=[];for(let k=0;k<=12;k++){const a=Math.PI+Math.PI*k/12;q.push([R*Math.cos(a),zc+R*Math.sin(a)])}q.push([R*.72,zc+R*.69],[-R*.72,zc+R*.69],[0,zc+R*1.55]);const p=[];for(const [a,z] of q)for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
const ring=(cu,cv,R,n,phase,z)=>Array.from({length:n},(_,k)=>[cu+R*Math.cos(phase+2*Math.PI*k/n),cv+R*Math.sin(phase+2*Math.PI*k/n),z]);
const sq=(cu,cv,hu,hv,z)=>[[cu-hu,cv-hv,z],[cu+hu,cv-hv,z],[cu+hu,cv+hv,z],[cu-hu,cv+hv,z]];

// Schip (1810 en verlenging 1863): muren v +-6,0 van de toren tot het koorblok, goot 10,0, nok 16,0 (45 graden).
const NAVE={u0:-20.8,u1:5.6,W:6.0,R:16.0,sl:1.0};
const nave=gableU(NAVE.u0,NAVE.u1,NAVE.W,NAVE.R,NAVE.sl);
// Koorblok van 1935: even breed, goot 14,25, nok 20,3 (3D BAG 45,9 graden), oostgevel op u 17,6.
const CH={u0:5.4,u1:17.6,W:6.05,R:20.3,sl:1.0};
const choir=gableU(CH.u0,CH.u1,CH.W,CH.R,CH.sl);
// Bakstenen pseudotransepten (1863): dwars zadeldak tot v +-11,0, nok 12,0 op u -2,65, 43 graden.
const pseudo=gableV(-6.1,.8,-11.0,11.0,-2.65,12.0,.95);
// Tussenstuk tussen pseudotransept en koorblok: dwars zadeldak, nok 9,4 op u 3,2.
const link=gableV(.7,5.5,-10.9,10.9,3.2,9.4,.85);
// Dwarsarmen van het koorblok: nok 13,45 op u 11,5, 40 graden (3D BAG), gevels op v +-10,9.
const arms=gableV(5.4,17.6,-10.9,10.9,11.5,13.45,.85);
// Halfronde apsis: twaalfzijdig (hoekpunten op +-15, 45 en 75 graden), middelpunt u 16,0, straal 5,8;
// muur tot 10,0, twaalfzijdig kegeldak onder 50 graden tegen de oostgevel.
const AC=16.0,AR=5.8,AE=10.0;
const apse=union([hull([...ring(AC,0,AR,12,Math.PI/12,BZ),...ring(AC,0,AR,12,Math.PI/12,AE)]),hull([...ring(AC,0,AR+.2,12,Math.PI/12,AE-.2),...ring(AC,0,AR+.2,12,Math.PI/12,AE),[AC,0,AE+AR*1.2]])]);
// Absidiolen tegen de oostkant van de dwarsarmen: driezijdig, muur tot 5,0, halve piramide tegen de gevel.
const apsN=[[17.5,5.6],[19.6,6.8],[19.6,9.5],[17.5,10.7]],apsS=[[17.5,-5.7],[19.0,-6.75],[19.0,-9.35],[17.5,-10.4]];
const absid=[[apsN,[17.5,8.15,7.4]],[apsS,[17.5,-8.05,7.2]]].map(([p,top])=>union([prism(p,BZ,5.0),hull([...p.map(([a,b])=>[a,b,5.0]),top])]));
// Dakruiter op de nok bij de oostgevel: vierkant 1,8 m, galmgaten, piramidedak tot 23,8 (AHN 23,0).
const turret=union([prism(rect(15.3,-.9,17.1,.9),18.0,22.0),hull([...sq(16.2,0,1.0,1.0,21.95),...sq(16.2,0,1.0,1.0,22.05),[16.2,0,23.8]])]);
// Dakkapel op het zuidelijke dakvlak van het koorblok (luchtfoto, foto vanaf het zuidoosten).
const dormerS=union([prism(rect(12.45,-4.25,13.55,-2.2),15.0,16.9),hull([...sq(13.0,-3.225,.55,1.025,16.85),[13.0,-4.25,17.45],[13.0,-2.2,17.45]])]);
// Schoorsteen in de noordgevel van de noordelijke dwarsarm (AHN 16,5).
const chimney=prism(rect(11.05,9.8,11.95,10.7),11.0,16.5);
// Sacristievleugel aan de noordkant: v 14,4..20,0, nok 8,9 langs u op v 17,2 (48 graden), twee dakkapellen
// op het noordelijke dakvlak; ertussen een lessenaarsdak van 7,25 naar 5,8 tegen de dwarsarm.
const wing=roofed(rect(5.6,14.4,17.2,20.0),[[0,-1.1,8.9+1.1*17.2],[0,1.1,8.9-1.1*17.2]]);
const leanTo=roofed(rect(5.6,10.8,17.2,14.6),[[0,-.4,7.25+.4*11]]);
const wingDormers=[9.5,12.9].map(u=>roofed(rect(u-.65,17.0,u+.65,19.2),[[-1.2,0,8.6+1.2*u],[1.2,0,8.6-1.2*u]]).subtract(prism(rect(u-1,16,u+1,19.2),BZ,5.0)));
const wingBump=prism(rect(17.1,11.3,18.9,13.9),BZ,5.5);
const northLink=prism(rect(.7,10.8,5.7,13.0),BZ,4.1);
// Lage aanbouwen met plat dak: noordelijk naast het schip (4,5) en zuidelijk voor de zuidarm (5,6 en 4,2).
const northAnnex=prism(rect(-16.9,5.9,-6.0,11.9),BZ,4.5);
const southAnnex=union([prism([[6.2,-10.8],[6.2,-13.0],[13.56,-12.9],[16.12,-11.27],[16.6,-10.8]],BZ,5.6),prism(rect(3.5,-12.0,6.3,-10.8),BZ,4.2)]);

// Westtoren (1863): schacht u -25,9..-20,3, v +-3,1, kroonlijst tot 22,3 met 45 graden onderkant;
// ingesnoerde spits: lage vierzijdige voet tot 23,1 en achtzijdige naald tot 33,0 (AHN >= 32,5, foto).
const TC=-23.1,TU=2.8,TV=3.1;
const tower=union([
  prism(rect(TC-TU,-TV,TC+TU,TV),BZ,21.9),
  hull([...sq(TC,0,TU,TV,21.8),...sq(TC,0,TU+.3,TV+.3,22.1),...sq(TC,0,TU+.3,TV+.3,22.3)]),
  hull([...sq(TC,0,TU+.3,TV+.3,22.25),...ring(TC,0,2.17,8,Math.PI/8,23.1)]),
  hull([...ring(TC,0,2.17,8,Math.PI/8,23.05),[TC,0,33.0]]),
]);

let solid=union([nave,...eaves(NAVE.u0,NAVE.u1,NAVE.W,NAVE.R,NAVE.sl),choir,...eaves(CH.u0,CH.u1,CH.W,CH.R,CH.sl),pseudo,link,arms,apse,...absid,turret,dormerS,chimney,wing,leanTo,...wingDormers,wingBump,northLink,northAnnex,southAnnex,tower]);

const cuts=[];
// schip: drie rondboogvensters per zijgevel; aan de noordkant boven de lage aanbouw
for(const u of [-17.5,-13.5,-9.5]){cuts.push(niche([u,-NAVE.W],[0,-1],1.4,3.3,8.4));cuts.push(niche([u,NAVE.W],[0,1],1.4,5.2,8.4))}
// pseudotransepten: hoog rondboogvenster in elke kopgevel
for(const s of [1,-1])cuts.push(niche([-2.65,s*11.0],[0,s],1.4,3.4,8.0));
// dwarsarmen 1935: zuidgevel boven de aanbouw een hoog venster en een rond venster; noordgevel een rond venster
cuts.push(niche([10.4,-10.9],[0,-1],1.0,6.3,10.6),rose([12.7,-10.9],[0,-1],.5,9.6),rose([10.2,10.9],[0,1],.5,10.0));
// koorblok: drie lichtbeuken in elke zijmuur boven het dak van de dwarsarm
for(const s of [1,-1])for(const u of [14.6,15.6,16.6])cuts.push(niche([u,s*CH.W],[0,s],.6,11.4,13.5,.3));
// oostgevel: beeldnis boven het apsisdak
cuts.push(niche([CH.u1,0],[1,0],.9,15.8,18.0,.35));
// apsis: lisenenfries met twee nissen per zijde op de vijf vrije zijden
for(const k of [-2,-1,0,1,2]){const a=k*Math.PI/6,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],rc=AR*Math.cos(Math.PI/12);for(const d of [-.75,.75])cuts.push(niche([AC+rc*n[0]+d*t[0],rc*n[1]+d*t[1]],n,.6,7.7,9.4,.3))}
// absidiolen: een rondboogvenster in de kopse zijde
cuts.push(niche([19.6,8.15],[1,0],.8,2.0,3.9,.3),niche([19.0,-8.05],[1,0],.8,2.0,3.9,.3));
// dakruiter: galmgat op elke zijde
for(const [c,n] of [[[17.1,0],[1,0]],[[15.3,0],[-1,0]],[[16.2,.9],[0,1]],[[16.2,-.9],[0,-1]]])cuts.push(niche(c,n,.7,20.4,21.6,.25));
// toren: deur in de westgevel, twee ronde vensters, galmgaten op alle vier zijden
cuts.push(niche([TC-TU,0],[-1,0],1.4,G-.05,4.1,.4),rose([TC-TU,0],[-1,0],.75,11.75),rose([TC-TU,0],[-1,0],.6,15.6));
for(const [c,n] of [[[TC-TU,0],[-1,0]],[[TC+TU,0],[1,0]],[[TC,TV],[0,1]],[[TC,-TV],[0,-1]]])cuts.push(niche(c,n,1.4,18.4,20.8,.35));
// sacristievleugel: deur in de westgevel, vensters in de noordgevel
cuts.push(niche([5.6,17.2],[-1,0],1.3,G-.05,3.2,.35));
for(const u of [7.5,10.0,12.5,15.0])cuts.push(niche([u,20.0],[0,1],.9,2.0,4.3,.3));
solid=solid.subtract(union(cuts)).translate([0,0,-G]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:-.3,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Johannes de Doperkerk Mechelen',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.5,
  groundSamplePoints:[[-17,-6.8],[-10,-6.8],[-2.7,-11.8],[10,-13.7],[22.4,0],[20.2,8],[11,20.8],[-11,12.7],[-26.7,0],[-23,-3.8],[-23,3.8],[18.5,15]],
  replacesBuildings:['NL.IMBAG.Pand.1729100001032369'],
  description:'Kerk van 1810 met westtoren en pseudotransepten (1863) en een oostpartij van Joseph Cuypers (1935) met hoger koorblok, dwarsarmen, twaalfzijdige apsis, absidiolen en dakruiter; oorsprong op de nok van het schip bij het pseudotransept, +X langs de as naar het koor (oostnoordoost).',
  realWorld:{groundNapM:111.66,naveRidgeNapM:126.66,naveEavesNapM:120.66,choirRidgeNapM:130.96,choirEavesNapM:124.91,armRidgeNapM:124.11,pseudotranseptRidgeNapM:122.66,apseEavesNapM:120.66,turretTopNapM:134.46,towerCorniceNapM:132.96,spireTopNapM:143.66,lengthM:48.0,widthM:33.0,built:'1810-1811, 1863-1867, 1935'},
  sources:['https://nl.wikipedia.org/wiki/Sint-Jan_de_Doperkerk_(Mechelen)','https://monumentenregister.cultureelerfgoed.nl/monumenten/39226','https://www.openstreetmap.org/way/274355557','https://commons.wikimedia.org/wiki/Category:Exterior_of_Sint_Jan_de_Doperkerk,_Mechelen','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1729100001032369','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
