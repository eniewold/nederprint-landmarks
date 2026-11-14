import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde kerk van Driel (gemeente Overbetuwe), Kerkstraat 8, oorspronkelijk gewijd aan O.L. Vrouw (rijksmonumenten 21980
// kerk en 21981 toren). Laatgotische eenbeukige kerk: het schip uit de 14e eeuw, rond 1500 verhoogd toen de toren van drie
// geledingen met ingesnoerde spits werd gebouwd, en het hogere, driezijdig gesloten koor uit de tweede helft van de 15e eeuw;
// brandherstel 1916, oorlogsherstel 1963-1966 door G. Feenstra (Monumenten in Nederland: Gelderland). Het koor heeft
// getrapte steunberen, hoge spitsboogvensters, een schoorsteen op de westgevel en een dakkapel aan de noordkant; tegen de
// noordkant van het koor staat een vierkante aanbouw met schilddak (RCE-foto's 1960-1970, Commons-foto's 2011-2014). Eén
// BAG-pand (1734101000027839) voor toren, schip, koor en aanbouw.
// Gebouwstelsel: u langs de nokken van schip en koor naar het oosten (-0,3 graden in RD: BAG-gevels -0,1 tot -0,3, nokken in
// de 3D BAG -0,4 tot -0,5), v 90 graden linksom (noord); (u, v) = (0, 0) op de westgevel van de toren ter hoogte van de
// zuidgevel van het schip, RD 184142,27 / 441596,30. De oorsprong van het model ligt op (u, v) = (16, 4,5) op de as. Alle
// hoogtes in NAP; het maaiveld rond de kerk ligt op NAP +9,75 tot 10,2 (AHN dtm_05m), het model staat op NAP +10,0.
const slug='hervormde-kerk-driel',deg=-0.3,rad=deg*Math.PI/180,G0=10.0,B=G0-.3,U0=16,V0=4.5;
const C0=[184142.27,441596.30],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op de lijn door p0 de hoogte z0 heeft en met helling k stijgt tegen de buitennormaal n in.
const edgePlane=(p0,n,k,z0)=>{const l=Math.hypot(n[0],n[1]),a=n[0]/l,b=n[1]/l;return [-k*a,-k*b,z0+k*(a*p0[0]+b*p0[1])]};
// Buitennormaal van een muurstuk p→q bij een tegen de klok in doorlopen veelhoek.
const facetNormal=(p,q)=>[q[1]-p[1],-(q[0]-p[0])];
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
// Convexe veelhoek (tegen de klok in) d meter naar buiten verschoven: elke zijde evenwijdig, hoeken als snijpunt.
const offsetPoly=(poly,d)=>poly.map((p,i)=>{const a=poly[(i+poly.length-1)%poly.length],b=poly[(i+1)%poly.length];
  const n1=unit(facetNormal(a,p)),n2=unit(facetNormal(p,b)),m=[n1[0]+n2[0],n1[1]+n2[1]],k=d/(1+n1[0]*n2[0]+n1[1]*n2[1]);return [p[0]+m[0]*k,p[1]+m[1]*k]});
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
// Bouwdeel met dak en gootlijst: de muren tot onder de goot, daarboven een kraag die onder 50 graden 0,25 m uitkraagt; het
// dak (de vlakken) loopt over de kraag door, zodat de goot 0,25 m buiten de gevel ligt. Alleen voor convexe veelhoeken.
const roofedBody=(poly,planes,zE,top)=>{const off=offsetPoly(poly,.25);
  return trim(union([prism(poly,B,top),hull([...at(poly,zE-.7),...at(off,zE-.4),...at(off,top)])]),planes)};
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const N=[0,1],S=[0,-1],W=[-1,0];

// Schip (BAG: u = 6,15 tot 18,9, v = 0,03 tot 8,95): zadeldak met helling 1,6 (58 graden; AHN-fit 1,58-1,75, 3D BAG 56-59
// graden) en de nok op de as v = 4,49 en NAP +23,2 (AHN 23,1-23,2 over de hele lengte), goten op NAP +16,1 (3D BAG 16,2).
const NS=.03,NN=8.95,RV=4.49,RZ=23.2,K=1.6,NW=6.0,NE=19.1;
const naveEave=+(RZ-K*(RV-NS)).toFixed(2);
const nave=roofedBody(rect(NW,NS,NE,NN),[[0,K,RZ-K*RV],[0,-K,RZ+K*RV]],naveEave,RZ+1);
// Koor (BAG: u = 18,9 tot 32,7, v = 0,23 tot 8,91, driezijdige sluiting als halve achthoek met een oostzijde van 3,6 m): hoger
// zadeldak met helling 1,65 (59 graden; AHN-fit 1,62-1,67, 3D BAG 59-61) en de nok op NAP +27,95 (AHN 27,9, 3D BAG 27,96),
// goten op NAP +20,8 (3D BAG 20,4 aan de kraag). De schilden boven de sluiting zijn steiler (3D BAG 62-65 graden: helling 2,0),
// zodat de nok tot u = 29,1 doorloopt (AHN: 27,9 tot u = 29, 27,0 op u = 30).
const CS=.23,CN=8.91,CV=(CS+CN)/2,CZ=27.95,CK=1.65,KA=2.0,CW=18.9,AU=30.16,EU=32.7,AF=1.8;
const choirEave=+(CZ-CK*(CV-CS)).toFixed(2);
const apse=[[AU,CS],[EU,CV-AF],[EU,CV+AF],[AU,CN]];
const choirPoly=[[CW,CS],...apse,[CW,CN]];
const choirRidge=[[0,CK,CZ-CK*CV],[0,-CK,CZ+CK*CV]];
const apsePlanes=apse.slice(0,-1).map((p,i)=>edgePlane(p,facetNormal(p,apse[i+1]),KA,choirEave));
const choir=roofedBody(choirPoly,[...choirRidge,...apsePlanes],choirEave,CZ+1);
// Westgevel van het koor boven het schipdak: de topgevel steekt met een afdekking 0,3 m boven de dakvlakken uit (foto's
// vanuit het noorden en zuiden), 0,9 m dik; op de top een schoorsteen van 1,0 x 0,9 m tot NAP +29,0.
const gable=trim(prism(rect(CW-.2,CS-.25,CW+.7,CN+.25),B,CZ+1),choirRidge.map(([a,b,c])=>[a,b,c+.3]));
const chimney=prism(rect(CW-.15,CV-.45,CW+.85,CV+.45),CZ-1,29.0);
// Dakkapel op het noordelijke koordak boven de aanbouw (foto's vanuit het noorden): 1,2 m breed, de voorkant op v = 7,55
// (dak NAP +23,0), wangen tot NAP +24,2 en een tentdakje tot NAP +25,1.
const DU=21.1,DV=7.55,dormer=union([prism(rect(DU-.6,CV+1.2,DU+.6,DV),CZ-6,24.2),
  hull([...at(rect(DU-.68,CV+1.2,DU+.68,DV+.08),24.15),[DU,DV-.5,25.1]])]);

// Aanbouw tegen de noordkant van het koor in de eerste travee (BAG u = 19,19 tot 23,04, tot v = 13,14): schilddak met drie
// vlakken tegen de koormuur, goten op NAP +12,7 (3D BAG 12,6-13,2; AHN 13,2 aan de rand) en helling 1,05 tot NAP +14,7 (AHN 14,7).
const AE=12.7,AK=1.05,A0=19.19,A1=23.04,AV=13.14;
const annex=roofedBody(rect(A0,CN-.1,A1,AV),[edgePlane([A0,0],W,AK,AE),edgePlane([A1,0],[1,0],AK,AE),edgePlane([0,AV],N,AK,AE)],AE,AE+3);

// Toren (BAG u = 0 tot 6,15, v = 1,42 tot 7,62): drie geledingen, elk 0,1 m ingesprongen, met een stenen plint. Hoogtes uit
// een zijfoto (RCE 20064234), geschaald op de nok van het schip: geledingen tot NAP +14,9, +19,3 en +23,8 (AHN rond de rand
// 22-24). Daarop een ingesnoerde spits: een vierkante voet die 0,3 m over de muren uitkraagt (kraag onder 45 graden) en naar
// de achtkante naald overgaat op NAP +25,9 met apothema 2,5 m (AHN 27,7 op 2,5 m en 32,7 op 1,5 m uit het hart, met de
// opwaartse fout van steile pixels), top op NAP +39,6 (AHN 39,8 met het kruis).
const TW=6.15,TS0=1.42,TS1=7.62,TU=TW/2,TV=(TS0+TS1)/2,T1=14.9,T2=19.3,T3=23.8,TSET=.1,TA=2.5,TO=25.9,TT=39.6;
const tRect=i=>rect(i*TSET,TS0+i*TSET,TW-i*TSET,TS1-i*TSET);
const tTop=tRect(2),tEave=offsetPoly(tTop,.3),plinth=offsetPoly(tRect(0),.12);
const tower=union([
  hull([...at(plinth,B),...at(plinth,10.55),...at(tRect(0),10.67)]),
  prism(tRect(0),B,T1),prism(tRect(1),T1-.1,T2),prism(tRect(2),T2-.1,T3),
  hull([...at(tTop,T3-.35),...at(tEave,T3-.05),...at(tEave,T3+.1)]),
  hull([...at(tEave,T3+.09),...oct(TU,TV,TA,TO)]),
  hull([...oct(TU,TV,TA,TO-.01),[TU,TV,TT]])]);

// Steunberen van het koor (BAG; foto's vanuit het noorden en zuiden): 0,9 m breed, 1,2 m diep tot de waterlijst op NAP +13,4,
// dan een versnijding onder 45 graden naar 0,8 m diep en een schuine kap tot NAP +20,0 onder de goot. Aan beide zijden op
// u = 19,3 (hoekbeer bij het schip), 23,2 en 26,9; op de vier hoeken van de sluiting diagonaal en 1,0 m diep.
const buttress=(u,v,n,d0=1.2,d1=.8,w=.9,zs=13.4,zt=20.0)=>{const a=unit(n),t=[-a[1],a[0]];
  const pt=(s,o,z)=>[u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z],lo=[],hi=[];
  for(const s of [-w/2,w/2]){for(const [o,z] of [[-.3,B],[d0,B],[d0,zs],[d1,zs+d0-d1],[-.3,zs+d0+.3]])lo.push(pt(s,o,z));
    for(const [o,z] of [[-.3,zs],[d1,zs],[d1,zt-d1],[-.3,zt+.3]])hi.push(pt(s,o,z))}
  return union([hull(lo),hull(hi)])};
const vertexNormal=i=>{const p=apse[i],nIn=i>0?unit(facetNormal(apse[i-1],p)):[0,-1],nOut=i<apse.length-1?unit(facetNormal(p,apse[i+1])):[0,1];return [nIn[0]+nOut[0],nIn[1]+nOut[1]]};
const buttresses=union([
  ...[19.33,23.15,26.86].map(u=>buttress(u,CS,S)),...[18.84,23.32,26.92].map(u=>buttress(u,CN,N)),
  ...apse.map((p,i)=>buttress(p[0],p[1],vertexNormal(i),1.0,.7))]);

// Vensters, deuren, nissen en galmgaten als blinde nissen; het profiel (s, z) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is (vóór de gevel even ver verhoogd, zodat een plint of kraag er niet als brug voor blijft staan), zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const cuts=[];
// Schip: twee spitsboogvensters per kant (zuid op u = 8,7 en 12,7, noord op 12,5 en 16,2; foto's), 1,15 m breed, NAP +12,8-15,1.
for(const u of [8.7,12.7])cuts.push(niche([u,NS],S,pointed(1.15,12.8,15.1)));
for(const u of [12.5,16.2])cuts.push(niche([u,NN],N,pointed(1.15,12.8,15.1)));
// Koor: hoge spitsboogvensters van 1,6 m (NAP +13,4-19,4) in elke travee en in de drie zijden van de sluiting; aan de noordkant
// niet in de eerste travee boven de aanbouw. Zuidelijke deur in de eerste travee naast de hoekbeer (RCE 20064235).
for(const u of [21.24,25.0,28.5])cuts.push(niche([u,CS],S,pointed(1.6,13.4,19.4)));
for(const u of [25.12,28.55])cuts.push(niche([u,CN],N,pointed(1.6,13.4,19.4)));
for(let i=0;i<3;i++){const p=apse[i],q=apse[i+1];cuts.push(niche([(p[0]+q[0])/2,(p[1]+q[1])/2],facetNormal(p,q),pointed(i===1?1.4:1.6,13.4,19.4)))}
cuts.push(niche([20.5,CS],S,pointed(1.1,G0+.1,12.6)));
// Aanbouw: schuifvensters aan de noord- en oostkant (RCE 20064233), rechthoekig met een spits plafond.
cuts.push(niche([21.1,AV],N,pointed(1.1,10.7,11.9)),niche([A1,11.6],[1,0],pointed(1.1,10.7,11.9)));
// Toren: per geleding rondboognissen op de west-, zuid- en noordgevel (foto's vanuit het westen en zuidwesten); onderste en
// middelste geleding drie nissen van 1,4 en 1,3 m, bovenste vier van 1,0 m (de hoekpenanten 0,4 m breed, zodat de nissen van
// twee gevels elkaar niet raken) met in de middelste twee een galmgat. In het midden van de
// westgevel de spitsboogdeur met bovenlicht in plaats van een nis.
const tFaces=f=>[[[f,TV],W],[[TU,TS0+f],S],[[TU,TS1-f],N]];
for(const [[u,v],n] of tFaces(0)){const t=[-n[1],n[0]];for(const s of [-1.95,0,1.95])if(!(n===W&&s===0))cuts.push(niche([u+t[0]*s,v+t[1]*s],n,round(1.4,10.8,14.5)))}
cuts.push(niche([0,TV],W,pointed(1.6,G0+.2,13.7),.45,.3));
for(const [[u,v],n] of tFaces(TSET)){const t=[-n[1],n[0]];for(const s of [-1.9,0,1.9])cuts.push(niche([u+t[0]*s,v+t[1]*s],n,round(1.3,15.2,19.0)))}
for(const [[u,v],n] of tFaces(2*TSET)){const t=[-n[1],n[0]];
  for(const s of [-1.95,-.65,.65,1.95])cuts.push(niche([u+t[0]*s,v+t[1]*s],n,round(1.0,19.6,23.3)));
  for(const s of [-.65,.65])cuts.push(niche([u+t[0]*s,v+t[1]*s],n,round(.7,21.2,22.7),.6))}

const solid=union([nave,choir,gable,chimney,dormer,annex,tower,buttresses]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels (modelcoördinaten): voor de westgevel en naast de toren, langs beide langsgevels van
// schip en koor tussen de steunberen, achter de aanbouw en voor de sluiting.
const gp=[[-.8,3],[-.8,6],[3,.7],[3,8.4],[9,-.8],[14,-.8],[21.2,-.6],[25,-.6],[10,9.7],[16,9.7],[25,9.7],[21,13.9],[33.5,4.5]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Hervormde kerk Driel',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1734101000027839'],
  description:'Hervormde kerk van Driel (Kerkstraat 8): laatgotische toren van drie geledingen met rondboognissen en galmgaten en een ingesnoerde leien spits (vierkante voet, achtkante naald), het lagere schip onder een zadeldak van 58 graden met spitsboogvensters, het hogere koor met driezijdige sluiting, steile schilden, getrapte steunberen, hoge vensters, schoorsteen op de westgevel en een dakkapel, en de vierkante aanbouw met schilddak aan de noordkant; X langs de nok naar het oosten, Y naar het noorden, oorsprong op de as tussen schip en koor op het maaiveld (NAP +10,0).',
  realWorld:{groundNapM:G0,naveRidgeNapM:RZ,naveEavesNapM:naveEave,choirRidgeNapM:CZ,choirEavesNapM:choirEave,naveRoofPitchDeg:58,choirRoofPitchDeg:59,annexEavesNapM:AE,towerEavesNapM:T3,spireOctagonNapM:TO,spireTopNapM:TT,towerM:[TW,+(TS1-TS0).toFixed(2)],naveM:[+(18.9-6.15).toFixed(2),+(NN-NS).toFixed(2)],churchLengthM:EU,naveBuilt:'14e eeuw, verhoogd circa 1500',towerBuilt:'circa 1500',choirBuilt:'tweede helft 15e eeuw',restored:'1916 (brand), 1963-1966 (oorlogsschade)'},
  sources:['https://www.dbnl.org/tekst/sten009monu05_01/sten009monu05_01_0063.php','https://monumentenregister.cultureelerfgoed.nl/monumenten/21980','https://monumentenregister.cultureelerfgoed.nl/monumenten/21981','https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk,_Driel','https://commons.wikimedia.org/wiki/File:Zuid-zijde_exterieur_-_Driel_-_20064234_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:West-zijde_-_Driel_-_20064236_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Noord-oost_zijde_-_Driel_-_20064232_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Koor_noord-zijde_-_Driel_-_20064233_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Driel_Rijksmonument_21980_NH_kerk.JPG','https://commons.wikimedia.org/wiki/File:Driel_Rijksmonument_21981_toren_NH_kerk.JPG','https://www.openstreetmap.org/way/297765221','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1734101000027839','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
