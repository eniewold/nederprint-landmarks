import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Heilige Kruisverheffing in Beesd (gemeente West Betuwe), Voorstraat 21: rooms-katholieke kerk van A. Tepe (1876-1877,
// rijksmonument 16471), "driebeukige hallenkerk met toren in op de late Nederrijnse gotiek geinspireerde vormen". De drie
// beuken staan onder één zadeldak van 52 graden met dakkapellen; de achtergevel draagt een dakruiter. Daarachter een smaller
// koor met driezijdige sluiting en aan het eind van beide zijbeuken een lage kapel met driezijdige sluiting. Aan de
// Voorstraat de toren, half voor de voorgevel, met drie geledingen en een achtzijdige naaldspits met opgezette voet
// (Reliwiki, RCE-foto's 1966, Commons-foto's 2003-2021, AHN, 3D BAG, BAG).
// Gebouwstelsel: u langs de nok van de toren naar het koor (-59,25 graden in RD: vlakfit van beide dakvlakken in het AHN,
// nok recht binnen 0,02 m over 18 m; de BAG-muren staan 1-2 graden scheef), v 90 graden linksom (oostnoordoost),
// (u, v) = (0, 0) op de westelijke BAG-hoek van de voorgevel, RD 141888,89, 432954,45. De oorsprong van het model ligt op
// (u, v) = (12,8, 8,71) in het schip. Alle hoogtes in NAP; het maaiveld rond de kerk ligt op NAP +4,6 tot 5,0 (AHN dtm_05m),
// het model staat op NAP +4,75.
const slug='h-kruisverheffing-beesd',deg=-59.25,rad=deg*Math.PI/180,G0=4.75,B=G0-.3,U0=12.8,V0=8.71;
const C0=[141888.89,432954.45],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op de lijn door p0 de hoogte z0 heeft en met helling k stijgt tegen de buitennormaal n in.
const edgePlane=(p0,n,k,z0)=>{const l=Math.hypot(n[0],n[1]),a=n[0]/l,b=n[1]/l;return [-k*a,-k*b,z0+k*(a*p0[0]+b*p0[1])]};
// Regelmatige achthoek met apothema a rond (cu, cv) op hoogte z, zijden evenwijdig aan de u- en v-as.
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const sq=(cu,cv,h,z)=>[[cu-h,cv-h,z],[cu+h,cv-h,z],[cu+h,cv+h,z],[cu-h,cv+h,z]];

// Hallenschip (AHN): dakvlakken met helling 1,262 en 1,277 (51,6 en 51,9 graden, rms 0,05; 3D BAG gelijk), samen 1,27, nok op
// v = 8,71 en NAP +25,92. De dakranden liggen in het AHN op v = 0,75 en 16,55 over de hele lengte; muren op v = 0,8 en 16,6,
// goten op +15,9. Voorgevel op u = 0, achtergevel (topgevel boven het koor) op u = 25,6 (sprong in het AHN).
const RV=8.71,RZ=25.92,K=1.27,HW=.8,HE=16.6,HF=0,HB=25.6;
const hallPlanes=[[0,K,RZ-K*RV],[0,-K,RZ+K*RV]];
const hall=trim(prism(rect(HF,HW,HB,HE),B,RZ+1),hallPlanes);
const eave=RZ-K*(RV-HW);
const roofZ=v=>RZ-K*Math.abs(v-RV);

// Koor (BAG, symmetrisch om de nok): v = 4,62 tot 12,82, rechte travee tot u = 31,0 en een driezijdige sluiting tot u = 33,44.
// Zadeldak met helling 1,29 (52 graden; AHN-fit 1,276 en 1,296), nok op NAP +21,33, goten op +16,04; de sluiting met drie
// schilden van 56 graden (AHN-fit voorvlak 1,52).
const CW=4.62,CE=12.82,CS=31.0,CA=33.44,CZ=21.33,CK=1.29,cEave=CZ-CK*(RV-CW),CH=1.52;
const choirPoly=[[HB-.2,CW],[CS,CW],[CA,CW+2.44],[CA,CE-2.44],[CS,CE],[HB-.2,CE]];
const choir=trim(prism(choirPoly,B,CZ+1),[[0,CK,CZ-CK*RV],[0,-CK,CZ+CK*RV],
  edgePlane([CA,RV],[1,0],CH,cEave),edgePlane([CS,CW],[1,-1],CH,cEave),edgePlane([CS,CE],[1,1],CH,cEave)]);

// Kapellen aan het eind van de zijbeuken (BAG): de zijbeukmuren lopen door tot u = 28,05, met een driezijdige sluiting tot
// u = 29,41 (voorvlak 1,75 m breed). Zadeldak langs u met de nok midden op de beuk op NAP +15,4 (AHN-fit beide kapellen
// 15,42 en 15,47), helling 1,3, goten op +12,9; de sluiting met schilden van dezelfde helling.
const KZ=15.4,KK=1.3,KU=28.05,KA=29.41;
const chapel=(v0,v1)=>{const vc=(v0+v1)/2,h=(v1-v0)/2,ke=KZ-KK*h,f=.875;
  const poly=[[HB-.2,v0],[KU,v0],[KA,vc-f],[KA,vc+f],[KU,v1],[HB-.2,v1]];
  return trim(prism(poly,B,KZ+1),[[0,KK,KZ-KK*vc],[0,-KK,KZ+KK*vc],edgePlane([KA,vc],[1,0],KK,ke),
    edgePlane([KU,v0],[vc-f-v0,-(KA-KU)],KK,ke),edgePlane([KU,v1],[v1-vc-f,KA-KU],KK,ke)])};
const chapels=union([chapel(HW,CW),chapel(CE,HE)]);

// Toren (BAG en AHN): onderbouw 6,4 m in het vierkant, voorgevel op u = -1,9 (1,9 m voor de voorgevel), midden u = 1,3,
// v = 8,9, tot de eerste geleding op NAP +16,0 (foto's: op gootshoogte van het schip). Daarboven 0,25 m ingesprongen (5,9 m;
// AHN-omhullende boven de nok u = -1,56 tot 4,27, v = 5,85 tot 11,75) tot de goot op +30,9 (AHN: krimpt vanaf 31). Achtzijdige
// naaldspits met apothema 2,6 op de goot tot NAP +50,6 (AHN-maximum 50,13 op het 0,5 m-raster; omhullende 36 m: halve breedte
// 2,0, 40 m: 1,33, 44 m: 0,78); de hoeken van de toren lopen als opgezette voet tot +33,0 tegen de spits op (RCE-foto 1966).
const TU=1.3,TV=8.9,T0=3.2,T1=2.95,TB=16.0,TG=30.9,TT=50.6,TA=2.6;
const spA=z=>TA*(TT-z)/(TT-TG);
const tower=union([
  prism(rect(TU-T0,TV-T0,TU+T0,TV+T0),B,TB),
  hull([...sq(TU,TV,T0,TB-.01),...sq(TU,TV,T1,TB+.25)]),
  prism(rect(TU-T1,TV-T1,TU+T1,TV+T1),TB,TG),
  hull([...sq(TU,TV,T1,TG-.01),...oct(TU,TV,spA(33.0),33.0)]),
  hull([...oct(TU,TV,TA,TG-.01),[TU,TV,TT]])]);

// Dakruiter op de achtergevel (foto's 1966 en 2009; AHN 26,9 op het 0,5 m-raster): vierkant van 1,3 m op de nok tot
// NAP +27,1 en een achtzijdig spitsje tot +29,6.
const DU=24.95,DH=.65;
const ridgeTurret=union([prism(rect(DU-DH,RV-DH,DU+DH,RV+DH),RZ-1.6,27.1),hull([...oct(DU,RV,.62,27.09),[DU,RV,29.6]])]);

// Dakkapellen (AHN-residuen van 1,0-1,4 m boven de dakvlakken, foto's 2009): vier per dakvlak, verspringend. Onderste rij op
// u = 7,7 en 17,7, 6,5 m uit de nok; bovenste rij op u = 12,6 en 22,6, 2,0 m uit de nok. 1,1 m breed, voorkant 0,8 m boven
// het dak, zadeldakje van 45 graden met de nok haaks op de goot.
const dormer=(u,vf,dir)=>{const zf=roofZ(vf),w=.55,top=zf+.8+w;
  const box=prism(rect(u-w,Math.min(vf,vf-dir*2.2),u+w,Math.max(vf,vf-dir*2.2)),zf-2,top+.1);
  return trim(box,[[-1,0,top+u],[1,0,top-u]])};
const dormers=union([7.7,17.7].flatMap(u=>[dormer(u,RV-6.5-.5,-1),dormer(u,RV+6.5+.5,1)]).concat(
  [12.6,22.6].flatMap(u=>[dormer(u,RV-2.0-.5,-1),dormer(u,RV+2.0+.5,1)])));

// Steunberen (AHN: verhogingen tot NAP +12 tot 14 op 0,8-0,9 m buiten de oostmuur): op u = 5,05, 10,15, 15,25 en 20,35 aan
// beide langsgevels, 0,9 m breed, 0,85 m diep aan de voet en 0,5 m onder de afzaat op +13,3; schuine hoekberen op de
// voorhoeken (BAG) en beren op de hoeken van de koorsluiting (foto 1966) tot +14,2.
const buttress=(u,v,n,w=.9,d0=.85,d1=.5,zt=13.3)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [o,z] of [[-.3,B],[d0,B],[d0,9.0],[d1,zt-d1],[-.3,zt+.3]])p.push([u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z]);return hull(p)};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
const buttresses=union([
  ...[5.05,10.15,15.25,20.35].flatMap(u=>[buttress(u,HW,S),buttress(u,HE,N)]),
  buttress(HF,HW,[-1,-1],1.0,.9,.6,13.0),buttress(HF,HE,[-1,1],1.0,.9,.6,13.0),
  buttress(CS,CW,[1,-1],.8,.75,.45,14.2),buttress(CA,CW+2.44,[1,-.4],.8,.75,.45,14.2),buttress(CA,CE-2.44,[1,.4],.8,.75,.45,14.2),buttress(CS,CE,[1,1],.8,.75,.45,14.2)]);

// Vensters en portaal als blinde nissen met een spitse top van 45 graden. niche: breedte langs de gevel, diepte naar binnen
// vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*.1,y+n[1]/l*.1,0])};
const cuts=[];
// Schip: per travee een spitsboogvenster van 2,0 m, van 3 tot 9,7 m boven het maaiveld, aan beide langsgevels (foto's 1966
// en 2009: vijf traveeën met maaswerkvensters).
for(const u of [2.55,7.6,12.7,17.8,22.95])cuts.push(niche(u,HW,2.0,G0+3,G0+9.7,S),niche(u,HE,2.0,G0+3,G0+9.7,N));
// Voorgevel: een spitsboogvenster in elke zijbeuk naast de toren.
for(const v of [3.25,14.35])cuts.push(niche(HF,v,1.4,G0+3.3,G0+8.8,W));
// Koorsluiting: een groot venster in elk van de drie vlakken; kapellen: een venster in het voorvlak.
cuts.push(niche(CA,RV,2.0,G0+2.2,G0+9.8,E),niche((CS+CA)/2,CW+1.22,1.8,G0+2.2,G0+9.6,[1,-1]),niche((CS+CA)/2,CE-1.22,1.8,G0+2.2,G0+9.6,[1,1]));
for(const vc of [(HW+CW)/2,(CE+HE)/2])cuts.push(niche(KA,vc,1.1,G0+2.2,G0+6.8,E));
// Toren: portaal en venster in de voorgevel; drie lancetnissen in de tweede geleding (voorkant) en drie in de klokkenverdieping
// op alle vier zijden, boven de nok van het schip.
const TF=TU-T0,TF1=TU-T1;
cuts.push(niche(TF,TV,2.0,G0+.05,G0+4.6,W,.6),niche(TF,TV,1.2,G0+5.6,G0+9.8,W));
for(const s of [-1.6,0,1.6]){cuts.push(niche(TF1,TV+s,.9,17.0,23.6,W,.35));
  cuts.push(niche(TF1,TV+s,1.0,26.3,30.3,W,.35),niche(TU+T1,TV+s,1.0,26.3,30.3,E,.35),niche(TU+s,TV-T1,1.0,26.3,30.3,S,.35),niche(TU+s,TV+T1,1.0,26.3,30.3,N,.35))}

const solid=union([hall,choir,chapels,tower,ridgeTurret,dormers,buttresses]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8-0,9 m buiten de gevels (modelcoördinaten): voor de voorgevel en de toren, langs de oostgevel tussen de
// steunberen, achter de kapellen en het koor, en naast de westkapel (tegen de westgevel van het schip staat het aanbouwpand).
const gp=[[-2.7,1.5],[-2.75,TV],[-2.7,16.0],[2.55,17.5],[12.7,17.5],[17.8,17.5],[30.3,16.0],[34.3,RV],[30.3,1.5],[27.0,-.1]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'H. Kruisverheffing Beesd',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0236100000007976'],
  description:'Heilige Kruisverheffing (1876-1877, A. Tepe) in Beesd, Voorstraat 21: driebeukige neogotische hallenkerk onder één zadeldak van 52 graden met dakkapellen en een dakruiter op de achtergevel, steunberen en spitsboogvensters als nissen, een smaller koor met driezijdige sluiting, lage kapellen met driezijdige sluiting aan het eind van de zijbeuken, en aan de Voorstraat een toren met drie geledingen en een achtzijdige naaldspits met opgezette voet; X langs de nok van de toren naar het koor (zuidzuidoost), Y naar het oostnoordoosten, oorsprong in het schip op het maaiveld (NAP +4,75).',
  realWorld:{groundNapM:G0,hallRidgeNapM:RZ,hallEavesNapM:+eave.toFixed(2),hallRoofPitchDeg:51.8,choirRidgeNapM:CZ,choirEavesNapM:+cEave.toFixed(2),chapelRidgeNapM:KZ,towerSetOffNapM:TB,towerEavesNapM:TG,spireTopNapM:TT,ridgeTurretTopNapM:29.6,churchM:[+(CA-TF).toFixed(2),+(HE-HW).toFixed(2)],built:'1876-1877',architect:'A. Tepe'},
  sources:['https://reliwiki.nl/index.php/Beesd,_Voorstraat_21_-_Kruisverheffing','https://monumentenregister.cultureelerfgoed.nl/monumenten/16471','https://www.wikidata.org/wiki/Q17374051','https://commons.wikimedia.org/wiki/Category:Heilige-Kruisverheffingskerk,_Beesd','https://commons.wikimedia.org/wiki/File:Exterieur_-_Beesd_-_20029777_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_met_pastorie_-_Beesd_-_20029779_-_RCE.jpg','https://www.openstreetmap.org/way/47779741','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0236100000007976','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
