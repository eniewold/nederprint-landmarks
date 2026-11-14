import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Willibrorduskerk, Olburgseweg 4 in Olburgen (gemeente Bronckhorst); rijksmonument 34569.
// Rooms-katholieke kerk van 1869 naar ontwerp van F.W. Mengelberg, uitgevoerd door G. te Riele: volgens het register een
// "driebeukig pseudobasiliekje met westbouw, bekroond door een overhoeks geplaatste vierkante toren met spits". Schip en
// zijbeuken onder één steil zadeldak, met per zijbeuk vier dwarse topgevels; een hoger koor met een driezijdige sluiting
// (halve achthoek) onder een schilddak; een westbouw aan de straat waarop de toren 45 graden gedraaid staat, met een
// ingesnoerde achtkante naaldspits; een dakruiter op de nok bij het koor; een sacristie met schilddak naast het koor en een
// lage, platte gang naar de pastorie. Het hele kerkgebouw is één BAG-pand (1876100000029318); de pastorie ernaast
// (1876100000029319) is een eigen pand en blijft staan.
// Gebouwstelsel: u langs de koorgevel en de zijbeuken (58,2 graden in RD, de richting van alle BAG-gevels), v 90 graden
// linksom langs de nok van het koor (zuidoost) naar de toren (noordwest); (u, v) = (0, 0) op de BAG-hoek RD 205561,45 /
// 450923,78. De oorsprong van het model ligt op de as u = 9,45 midden in het schip (v = 6,33).
// Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt rondom op +10,6 tot +11,0; de modelnul ligt op +10,75.
const slug='sint-willibrorduskerk-olburgen',G0=10.75,B=G0-.3,UC=9.45,V0=6.33;
const C0=[205561.45,450923.78],A=58.2*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UC*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+UC*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
// Veelhoek (tegen de klok in) met per zijde i (P[i] -> P[i+1]) een eigen verschuiving naar buiten.
const offset=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t}});
  return L.map((l,i)=>{const k=L[(i+L.length-1)%L.length],den=k.t[0]*l.t[1]-k.t[1]*l.t[0];
    const s=((l.p[0]-k.p[0])*l.t[1]-(l.p[1]-k.p[1])*l.t[0])/den;return [k.p[0]+k.t[0]*s,k.p[1]+k.t[1]*s]})};
// Gootlijst: een kraag van 45 graden van de muur (0,55 m onder de goot) naar de overstekrand, met een rand van 0,25 m.
const eaves=(P,d,E,planes)=>trim(hull([...at(P,E-.55),...at(offset(P,d),E-.25),...at(offset(P,d),E+8)]),planes);

// Schip en zijbeuken (BAG): u = 2,25 tot 16,65 (14,4 m, symmetrisch om de as u = 9,45; BAG-oostgevel 16,75, de AHN-dakrand
// ligt 0,3 m westelijker) en v = -1,42 tot 14,08. Eén zadeldak met de nok op NAP +24,35 (AHN 24,3, 3D BAG 24,36) en helling
// 1,17 (49,5 graden; AHN 1,17 west en oost, 3D BAG 1,14); de goot ligt daarmee op +15,93. Geen gootlijst: de topgevels
// beslaan vrijwel de hele lengte van de zijbeuken.
const RZ=24.35,K=1.17,HU0=2.25,HU1=16.65,HV0=-1.42,HV1=14.08,EH=RZ-K*(UC-HU0);
const main=[[K,0,RZ-K*UC],[-K,0,RZ+K*UC]];
const hall=trim(prism(rect(HU0,HV0,HU1,HV1),B,40),main);

// Dwarse topgevels boven de zijbeuken (AHN: nokjes op NAP +19,2-19,4 op v = 1,0, 4,5, 8,0 en 11,5 aan beide zijden, foto's
// RCE en 2014: vier gevels per zijde met een spitsboogvenster): 3,4 m breed, nok +19,3, dakvlakken 1,98 (63 graden; 3D BAG
// 1,6-2,0) tot op de goot van het schip; ze lopen het grote dakvlak in.
const GV=[1.0,4.5,8.0,11.5],GR=19.3,GW=1.7,GS=(GR-EH)/GW;
const gables=[];
for(const vc of GV)for(const [u0,u1] of [[HU0,UC-3],[UC+3,HU1]])
  gables.push(trim(prism(rect(u0,vc-GW,u1,vc+GW),B,40),[[0,GS,GR-GS*vc],[0,-GS,GR+GS*vc]]));

// Koor (BAG): 7,0 m breed (u = 5,95 tot 12,95), recht tot v = -4,95 en dan een halve achthoek met zijden van 2,9 m tot
// v = -7,0. Het grote dakvlak loopt door over het koor, dus de koorgoot ligt hoger: NAP +20,25 (3D BAG 20,15; foto 2014
// 20,4). De drie schilden van de sluiting komen in één top op de nok bij v = -4,45 (3D BAG -4,4; AHN: de nok zakt vanaf
// -4,6); de kopse zijde is daardoor 58 graden (AHN 1,6-2,0) en de schuine zijden 55 graden (3D BAG 1,48 en 1,55).
const CW=3.5,CS=-4.95,CE=-7.0,CK=CW-(CS-CE),AV=-4.45,EC=RZ-K*CW;
const CP=[[UC-CW,CS],[UC-CK,CE],[UC+CK,CE],[UC+CW,CS],[UC+CW,-1.0],[UC-CW,-1.0]];
const apse=[];
for(const i of [0,1,2]){const p=CP[i],q=CP[i+1],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  const d=(p[0]-UC)*n[0]+(p[1]-AV)*n[1],s=(RZ-EC)/d;apse.push([-s*n[0],-s*n[1],RZ+s*(UC*n[0]+AV*n[1])])}
const choir=trim(prism(CP,B,40),[...main,...apse]);
const choirEaves=eaves(CP,[.3,.3,.3,.3,0,.3],EC,[...main,...apse]);

// Westbouw (BAG): u = 5,7 tot 13,2, v tot 18,18; de zijdakvlakken zijn het verlengde van het grote dak (foto's: één dakvlak
// van toren tot koor), dus de goot ligt op NAP +19,96 (AHN 20,2-20,4 aan de voorzijde, 3D BAG 20,39). Aan de straat een
// schild van 1,3 (3D BAG 1,38).
const WU0=5.7,WU1=13.2,WV=18.18,EW=RZ-K*(UC-WU0),WP=rect(WU0,13.9,WU1,WV);
const westPlanes=[...main,[0,-1.3,EW+1.3*WV]];
const westwork=trim(prism(WP,B,40),westPlanes);
const westEaves=eaves(WP,[0,.3,.3,.3],EW,westPlanes);

// Toren: vierkant van 3,2 m, 45 graden gedraaid (register: overhoeks geplaatst), in het midden op de westbouw (AHN: spits
// op u = 8,6-9,1, v = 15,5-16; torendak +26 tot +27 over u = 7,25-10,75; foto 2014 loodrecht op de zijgevel: 4,6 m over de
// hoeken). Kroonlijst op NAP +26,2 (3D BAG 26,40; foto 2014: 1,85 m boven de nok), daarop een ingesnoerde naaldspits: een
// voet van 1 m van het vierkant naar een achthoek van 2,3 m, dan de achtkante naald tot +36,4 (AHN 36,5 op 0,5 m van de as;
// foto 2014: 10 m boven de kroonlijst tot de bol).
const TV=15.85,TD=3.2/Math.SQRT2;
const diamond=(r,z)=>[[UC+r,TV,z],[UC,TV+r,z],[UC-r,TV,z],[UC,TV-r,z]];
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4;return [UC+r*Math.cos(a)/Math.cos(Math.PI/8),TV+r*Math.sin(a)/Math.cos(Math.PI/8),z]});
const tower=union([hull([...diamond(TD,B),...diamond(TD,26.0)]),hull([...diamond(TD,25.95),...diamond(TD+.25,26.2),...diamond(TD+.25,26.4)]),
  hull([...diamond(TD-.05,26.35),...oct(1.15,27.4)]),hull([...oct(1.15,27.35),[UC,TV,36.4]])]);

// Dakruiter op de nok bij het koor (foto's RCE en 2014: open klokkenhuisje met een zadeldakje dwars op de nok, 1,65 m breed,
// circa 2 m hoog): 1,1 bij 1,1 m tot NAP +25,3, nokje +26,3 haaks op de grote nok, op v = -0,75.
const DV=-.75,turret=union([prism(rect(UC-.55,DV-.55,UC+.55,DV+.55),23.5,25.3),
  hull([...at(rect(UC-.55,DV-.55,UC+.55,DV+.55),25.25),[UC-.55,DV,26.3],[UC+.55,DV,26.3]])]);

// Sacristie tussen koor en pastorie (BAG u = 0-5,95, v = -5,23 tot -1,0; 3D BAG): goot NAP +14,85, schilddak van 1,35 met de
// nok op +17,7 (3D BAG 17,66-17,72) tegen de koormuur. Gang naar de pastorie (BAG u = 0,25-2,25, v = -1,0 tot 5,86) met een
// plat dak op +13,65 (3D BAG 13,60-13,76).
const ES=14.85,SK=1.35;
const sacristy=trim(prism(rect(0,-5.23,UC-CW+.05,-1.0),B,40),[[SK,0,ES],[0,SK,ES+SK*5.23],[0,-SK,ES-SK*1.0]]);
const link=prism(rect(.25,-1.0,HU0+.05,5.86),B,13.65);

// Steunberen (foto's RCE en 2014): 0,9 m breed. Langs de zijbeuken tussen de topgevels en op de hoeken, met versnijdingen van
// 45 graden en een afdekking tot tegen de muur onder de goot; aan de westbouw op de hoeken en midden in de voorgevel, tot
// net onder de goot; schuin op de vier hoeken van de koorsluiting.
const buttress=([u,v],deg,steps,w=.9)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],parts=[];
  const pt=(e,s,z)=>[u+e*n[0]+s*t[0],v+e*n[1]+s*t[1],z];
  steps.forEach(([D,z],k)=>{const Dn=k+1<steps.length?steps[k+1][0]:0,zt=z+(D-Dn),z0=k?steps[k-1][1]:B,p=[];
    for(const s of [-w/2,w/2])p.push(pt(-.6,s,z0),pt(D,s,z0),pt(D,s,z),pt(Dn,s,zt),pt(-.6,s,zt));parts.push(hull(p))});
  return union(parts)};
const AISLE=[[.8,G0+2.2],[.55,G0+4.0]],WEST=[[.8,G0+3.0],[.6,G0+6.0],[.4,G0+8.2]],APSE=[[.9,G0+3.0],[.65,G0+6.0],[.4,G0+8.3]];
const buttresses=[];
for(const v of [6.25,9.75,13.6])buttresses.push(buttress([HU0,v],180,AISLE));
for(const v of [-.95,2.75,6.25,9.75,13.6])buttresses.push(buttress([HU1,v],0,AISLE));
for(const u of [WU0+.45,UC,WU1-.45])buttresses.push(buttress([u,WV],90,WEST));
buttresses.push(buttress([WU0,WV-.45],180,WEST),buttress([WU1,WV-.45],0,WEST));
for(const [i,deg] of [[0,-157.5],[1,-112.5],[2,-67.5],[3,-22.5]])buttresses.push(buttress(CP[i],deg,APSE));

// Vensters en deuren als blinde nissen van 0,3-0,4 m; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant
// evenveel verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt. Spitsbogen
// van 90 graden. Maten uit de RCE-foto's en de foto's van 2011-2016, geschaald op de goot en het maaiveld.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const niche=([u,v],deg,prof,depth=.35,front=.1)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Zijbeuken: een spitsboogvenster van 1,1 m in elke topgevel, tot in de top; aan de westkant boven de gang alleen het bovenste deel.
for(const vc of GV){cuts.push(niche([HU1,vc],0,pointed(1.1,G0+2.6,G0+6.2)));
  cuts.push(niche([HU0,vc],180,pointed(1.1,vc<5.86?13.95:G0+2.6,G0+6.2)))}
// Westbouw: in de voorgevel twee hoge vensters van 1,2 m met daaronder een klein venster; in elke zijgevel een deur van 1,4 m
// met een hoog venster erboven.
for(const s of [-1.95,1.95])cuts.push(niche([UC+s,WV],90,pointed(1.2,G0+4.8,G0+8.4)),niche([UC+s,WV],90,pointed(.8,G0+2.4,G0+3.6)));
for(const [u,deg] of [[WU0,180],[WU1,0]])cuts.push(niche([u,16.0],deg,pointed(1.4,B+.3,G0+3.3),.4),niche([u,16.0],deg,pointed(1.1,G0+4.8,G0+8.6)));
// Kopse muren van de zijbeuken naast de westbouw: een smal venster van 0,8 m.
for(const u of [(HU0+WU0)/2,(HU1+WU1)/2])cuts.push(niche([u,HV1],90,pointed(.8,G0+2.5,G0+5.6)));
// Koor: in de drie zijden van de sluiting en in de vrije oostzijde een spitsboogvenster van 1,25 m.
const mid=i=>{const p=CP[i],q=CP[i+1];return [(p[0]+q[0])/2,(p[1]+q[1])/2]};
for(const [i,deg] of [[0,-135],[1,-90],[2,-45]])cuts.push(niche(mid(i),deg,pointed(1.25,G0+2.2,G0+8.4)));
cuts.push(niche([UC+CW,-3.2],0,pointed(1.25,G0+2.2,G0+8.4)));
// Toren: op elke zijde een spitsboognis van 1,0 m met galmgat en wijzerplaat.
for(const deg of [45,135,-135,-45]){const a=deg*Math.PI/180,c=[UC+TD/2*Math.SQRT2*Math.cos(a),TV+TD/2*Math.SQRT2*Math.sin(a)];
  cuts.push(niche(c,deg,pointed(1.0,23.9,25.85),.3))}
// Sacristie: twee vensters in de zuidoostgevel en één in de zuidwestgevel.
for(const u of [1.6,4.2])cuts.push(niche([u,-5.23],-90,pointed(.9,G0+1.0,G0+2.7)));
cuts.push(niche([0,-3.1],180,pointed(.9,G0+1.0,G0+2.7)));

const solid=union([hall,...gables,choir,choirEaves,westwork,westEaves,tower,turret,sacristy,link,...buttresses])
  .subtract(union(cuts)).translate([-UC,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-1,0 m buiten de gevels (gebouwstelsel, omgerekend naar het model): langs de oostelijke zijbeuk, langs de
// westelijke zijbeuk (alleen naast het schip; verder zuidelijk staat de gang tegen de pastorie), voor de westbouw, rond de
// koorsluiting en voor de sacristie.
const gp=[[17.4,.9],[17.4,4.5],[17.4,8.0],[17.4,11.5],[1.4,8.0],[1.4,11.5],[7.6,19.1],[11.3,19.1],[13.7,-3.2],[12.5,-6.55],[UC,-7.8],[6.4,-6.55],[3.0,-6.0]]
  .map(([u,v])=>[+(u-UC).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Willibrorduskerk Olburgen',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1876100000029318'],
  description:'Sint-Willibrorduskerk (1869, F.W. Mengelberg en G. te Riele) aan de Olburgseweg in Olburgen: pseudobasiliek onder één steil zadeldak met vier dwarse topgevels per zijbeuk, hoger koor met driezijdige sluiting onder een schilddak, westbouw met een 45 graden gedraaide vierkante toren en ingesnoerde achtkante naaldspits, dakruiter op de nok, sacristie met schilddak en een platte gang naar de pastorie; steunberen, spitsboogvensters en deuren als blinde nissen; oorsprong midden in het schip, x-as langs de koorgevel (58,2 graden), +y langs de nok naar de toren.',
  realWorld:{groundNapM:G0,baseNapM:B,ridgeNapM:RZ,eavesNapM:+EH.toFixed(2),choirEavesNapM:+EC.toFixed(2),westworkEavesNapM:+EW.toFixed(2),aisleGableRidgeNapM:GR,towerCorniceNapM:26.2,spireTopNapM:36.4,turretTopNapM:26.3,sacristyRidgeNapM:17.7,hallM:[14.4,15.5],towerSideM:3.2,roofSlopeDeg:49.5,built:'1869'},
  sources:['https://nl.wikipedia.org/wiki/Sint-Willibrorduskerk_(Olburgen)','https://monumentenregister.cultureelerfgoed.nl/monumenten/34569','https://reliwiki.nl/index.php/Olburgen,_Olburgseweg_4_-_Willibrordus_(1869_-_2023)','https://commons.wikimedia.org/wiki/Category:Willibrorduskerk,_Olburgen','https://commons.wikimedia.org/wiki/Category:Sint-Willibrorduskerk_(Olburgen)','https://www.openstreetmap.org/way/54539685','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1876100000029318','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
