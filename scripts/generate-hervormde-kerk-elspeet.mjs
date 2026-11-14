import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde Kerk (Dorpskerk) in Elspeet, Nunspeterweg 5, rijksmonument 30847. Laatgotische eenbeukige dorpskerk; het driezijdig
// gesloten, gepleisterde koor is 15e-eeuws, de sobere bakstenen westtoren met rechthoekige en halfrond gesloten spaarvelden dateert
// uiterlijk van circa 1800 (kern mogelijk ouder), het schip is in de 19e en 20e eeuw (verbouwing 1920, uitbreiding 1991) in
// quasi-gotische stijl verbouwd en uitgebreid tot een brede dwarskerk met topgevels, met lage aanbouwen en twee platte
// entreegebouwen aan de noord- en zuidkant (Rijksmonumentenregister via Reliwiki, BAG-pand 0302100000114630).
// Gebouwstelsel: u langs de nok van schip en koor naar het oosten (1,5 graden onder oost in RD: nokken van schip en koor in de 3D BAG
// -1,2 graden, nok en gevels van de dwarskerk 1,6 graden), v 90 graden linksom (naar het noorden); (u, v) = (0, 0) op RD 182293,60 /
// 478336,95, de kruising van de nokken, en dat is ook de oorsprong van het model, op het maaiveld. Alle hoogtes in NAP; het maaiveld
// ligt rondom op NAP +30,7 tot +30,9 (AHN dtm_05m); het model staat op NAP +30,8.
const slug='hervormde-kerk-elspeet',deg=-1.5,rad=deg*Math.PI/180,G0=30.8,B=G0-1.0,U0=0,V0=0;
const C0=[182293.6,478336.95],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top,z0=B)=>trim(prism(poly,z0,top),planes);
// Dakvlak dat op de lijn door p0 de hoogte z0 heeft en met helling k stijgt tegen de buitennormaal n in.
const edgePlane=(p0,n,k,z0)=>{const l=Math.hypot(n[0],n[1]),a=n[0]/l,b=n[1]/l;return [-k*a,-k*b,z0+k*(a*p0[0]+b*p0[1])]};
const facetNormal=(p,q)=>[q[1]-p[1],-(q[0]-p[0])];
// Zadeldak met nok langs u op v = rv, hoogte rz en helling k; en langs v op u = ru.
const ridgeU=(rv,rz,k)=>[[0,k,rz-k*rv],[0,-k,rz+k*rv]];
const ridgeV=(ru,rz,k)=>[[k,0,rz-k*ru],[-k,0,rz+k*ru]];
// Schild dat vanaf het nokeinde op u = ru (of v = rv) met helling k naar de kant 'side' (+1/-1) afloopt.
const hipU=(ru,rz,k,side)=>[-side*k,0,rz+side*k*ru];
const hipV=(rv,rz,k,side)=>[0,-side*k,rz+side*k*rv];
// Regelmatige achthoek (apothema a) als punten op hoogte z.
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
const ring=(r,z,d=0)=>rect(r[0]+d,r[1]+d,r[2]-d,r[3]-d).map(([u,v])=>[u,v,z]);

// Westtoren (BAG: u = -14,6 tot -9,42, v = -2,39 tot 3,05; AHN): onderste geleding tot NAP +44,2 met een uitgemetselde band, een
// versnijding van 0,3 m onder 45 graden, de bovenste geleding met uurwerk en galmgaten tot +50,1, een gemetselde kroonlijst tot
// +50,5 (AHN 51,2 is de bovenkant van het hekwerk van de omgang). Achtkante leien spits met een licht uitlopende voet (apothema 2,05
// op de omgang, 1,75 op +51,9) en de top op NAP +62,5 (AHN 61,9 op 0,5 m naast de as; bol, kruis en haan zijn te dun om te printen).
const TR=[-14.6,-2.39,-9.42,3.05],TU=-12.01,TV=.33,TL=44.2,TT=50.1;
const tower=union([
  prism(rect(...TR),B,TL),hull([...ring(TR,TL-.01),...ring(TR,TL+.3,.3)]),prism(rect(TR[0]+.3,TR[1]+.3,TR[2]-.3,TR[3]-.3),TL+.29,TT),
  hull([...ring(TR,TT-.01,.3),...ring(TR,TT+.2,.1)]),prism(rect(TR[0]+.1,TR[1]+.1,TR[2]-.1,TR[3]-.1),TT+.19,50.5),
  hull([...oct(TU,TV,2.05,50.49),...oct(TU,TV,1.75,51.9)]),hull([...oct(TU,TV,1.75,51.89),[TU,TV,62.5]])]);

// Schip (BAG: van de toren tot de dwarskerk, muren v = -4,3 en 4,3; AHN: nok op v = 0 op NAP +44,25, goten op +37,8; 3D BAG
// dakvlakken van 56-57 graden): zadeldak met helling 1,5, de nok loopt tot in het dak van de dwarskerk.
const nave=roofed(rect(-9.5,-4.3,0,4.3),ridgeU(0,44.25,1.5),45);
// Dwarskerk (BAG: oostgevel u = 4,84-5,12, kopgevels v = -12,55 en 13,18; 3D BAG: dakvlakken van 52 graden, nok op NAP +44,37 op
// u = 0,0; AHN 44,2-44,3): zadeldak met de nok op u = -0,05, helling 1,28, goten op NAP +37,95; topgevels met een opstaande rand van
// 0,35 m en een pinakel van 0,9 m op de top (foto's vanuit het zuidwesten, oosten en noordwesten).
const BU0=-5.05,BU1=4.95,BV0=-12.55,BV1=13.18,BR=-.05,BZ=44.35,BK=1.28,BE=+(BZ-BK*(BR-BU0)).toFixed(2);
const body=roofed(rect(BU0,BV0,BU1,BV1),ridgeV(BR,BZ,BK),BZ+1);
const gables=union([
  roofed(rect(BU0-.1,BV0-.2,BU1+.1,BV0+.3),ridgeV(BR,BZ+.35,BK),BZ+1),roofed(rect(BU0-.1,BV1-.3,BU1+.1,BV1+.2),ridgeV(BR,BZ+.35,BK),BZ+1),
  ...[BV0-.2,BV1+.2].map(v=>union([prism(rect(BR-.45,v-.45,BR+.45,v+.45),43.5,45.4),hull([...ring([BR-.45,v-.45,BR+.45,v+.45],45.39),[BR,v,46.0]])]))]);
// Dakkapellen: twee op elk dakvlak van de dwarskerk (AHN: bulten tot NAP +42,0 op u = +-3, v = +-8,5; foto's vanuit het oosten en
// noordwesten): 1,2 m breed met een puntdakje tot +42,3, voorkant op 3,3 m van de nok.
const dormer=(s,vc)=>{const u0=BR+s*1.4,u1=BR+s*3.3;return roofed(rect(Math.min(u0,u1),vc-.6,Math.max(u0,u1),vc+.6),[[0,1.17,42.3-1.17*vc],[0,-1.17,42.3+1.17*vc]],42.4,39.0)};
const dormers=union([dormer(-1,-8.6),dormer(1,-8.6),dormer(-1,8.6),dormer(1,8.6)]);

// Koor (BAG; 3D BAG: dakvlakken van 55 graden, nok op v = 0,2 op NAP +43,3 tot u = 11,6, sluiting met schilden van 60-65 graden):
// het bakstenen deel tegen de dwarskerk (u = 4,85 tot 8,55) is breder, het dakvlak loopt aan de zuidkant door tot v = -6,48 en aan
// de noordkant ligt een lessenaarsdak van 38 graden (3D BAG 35,7 tot 34,3). Het witte, gepleisterde koor (u = 8,5 tot 14,17) is
// 7,7 m breed met een driezijdige sluiting; alle schilden gaan door het nokeinde, de goten liggen op NAP +37,7.
const CR=.2,CZ=43.3,CK=1.45,CE=+(CZ-CK*3.85).toFixed(2),CRU=11.6;
const apse=[[8.5,CR-3.85],[12.2,CR-3.85],[14.17,CR-1.6],[14.17,CR+1.6],[12.2,CR+3.85],[8.5,CR+3.85]];
const apsePlanes=[1,2,3].map(i=>{const p=apse[i],q=apse[i+1],n=facetNormal(p,q),l=Math.hypot(...n),d=Math.abs((CRU-p[0])*n[0]/l+(CR-p[1])*n[1]/l);return edgePlane(p,n,(CZ-CE)/d,CE)});
const choir=union([
  roofed(rect(.5,-6.48,8.55,5.4),ridgeU(CR,CZ,CK),CZ+1),
  roofed(rect(4.85,4.0,8.55,7.2),[[0,-.78,35.6+.78*5.4]],36.8),
  roofed(apse,[...ridgeU(CR,CZ,CK),...apsePlanes],CZ+1)]);

// Aanbouwen (BAG, 3D BAG, AHN, foto's): ten zuidwesten en noordwesten van het schip een lage aanbouw met een schilddak van 45 graden
// (nok langs v op u = -8,0 op NAP +36,55, steil schild aan de buitenkant, tussen schild en dwarskerk een plat stuk op +34,3); aan de
// zuidkant van de dwarskerk een vleugel met een schilddak van 42 graden (nok langs u op v = -16,35, NAP +36,57) en aan de noordkant
// een met een asymmetrisch schilddak (nok op v = 17,05, NAP +36,45, 29 graden naar het zuiden en 38 naar het noorden); de twee
// entreegebouwen uit 1991 met plat dak op NAP +33,75 en een afgeschuinde hoek met glazen deuren.
const porchSW=union([roofed(rect(-10.2,-12.27,-5.0,-4.0),[...ridgeV(-8.0,36.55,1.0),hipV(-11.4,36.55,2.0,-1)],37),prism(rect(-10.2,-12.27,-5.0,-4.0),B,34.3)]);
const porchNW=union([roofed(rect(-10.19,4.0,-5.0,12.69),[...ridgeV(-8.0,36.58,1.0),hipV(12.1,36.58,2.0,1)],37),prism(rect(-10.19,4.0,-5.0,12.69),B,34.3)]);
const wingS=union([roofed(rect(-4.14,-18.43,5.13,-12.4),[...ridgeU(-16.35,36.57,.9),hipU(-3.3,36.57,1.6,-1),hipU(3.15,36.57,1.45,1)],37),
  roofed(rect(-4.14,-16,5.13,-12.4),[hipU(3.15,36.57,1.45,1)],34.3)]);
const wingN=roofed(rect(-4.46,13.0,4.52,19.43),[[0,.58,36.45-.58*17.05],[0,-.78,36.45+.78*17.05],hipU(-3.2,36.45,1.58,-1),hipU(3.4,36.45,1.4,1)],37);
const entryS=prism([[-9.13,-12.4],[-4.1,-12.4],[-4.1,-18.27],[-6.12,-17.41],[-9.13,-14.67]],B,33.75);
const entryN=prism([[-9.67,12.6],[-4.4,12.6],[-4.4,17.75],[-6.52,17.75],[-9.67,14.73]],B,33.75);

// Lisenen en steunberen 0,9 m breed met een schuine kap onder de goot: tussen de traveeën van de oostgevel van de dwarskerk en op de
// hoeken van de koorsluiting (BAG-uitstulpingen van 0,6-0,8 m, foto vanuit het oosten).
const buttress=(u,v,n,w=.9,d0=.6,d1=.2,zs=36.6,zt=37.4)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [o,z] of [[-.3,B],[d0,B],[d0,zs],[d1,zt-d1],[-.3,zt+.3]])p.push([u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z]);return hull(p)};
const bisect=(a,b)=>{const la=Math.hypot(...a),lb=Math.hypot(...b);return [a[0]/la+b[0]/lb,a[1]/la+b[1]/lb]};
const buttresses=union([
  ...[-12.1,-9.9,10.35,12.75].map(v=>buttress(BU1,v,E,.9,.45,.15,36.9,37.6)),
  ...[1,2,3,4].map(i=>{const p=apse[i],nPrev=facetNormal(apse[i-1],p),nNext=facetNormal(p,apse[i+1]);return buttress(p[0],p[1],bisect(nPrev,nNext),.9,.75,.25,36.3,37.2)})]);

// Vensters en deuren als blinde nissen van 0,35 m. Het profiel (s, z) op het gevelvlak wordt aan de achterkant evenveel verlaagd
// als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const square=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1],[-r,z1]]};
const niche=([u,v],n,prof,depth=.35)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[.1,.1],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const cuts=[];
// Toren (foto's vanuit het zuidwesten en noordwesten): rondboogdeur in de westgevel, een hoog rechthoekig spaarveld in de onderste
// geleding van de west-, zuid- en noordgevel, in de bovenste geleding op elke zijde een rondboogveld met uurwerk en galmgat.
cuts.push(niche([TR[0],TV],W,pointed(1.6,G0,34.4),.4));
cuts.push(niche([TR[0],TV],W,square(2.1,35.5,43.0),.3),niche([TU,TR[1]],S,square(2.1,35.5,43.0),.3),niche([TU,TR[3]],N,square(2.1,35.5,43.0),.3));
cuts.push(niche([TR[0]+.3,TV],W,pointed(1.7,45.0,49.6),.3),niche([TU,TR[1]+.3],S,pointed(1.7,45.0,49.6),.3),
  niche([TU,TR[3]-.3],N,pointed(1.7,45.0,49.6),.3),niche([TR[2]-.3,TV],E,pointed(1.7,45.0,49.6),.3));
// Dwarskerk: per travee van de oostgevel een groot spitsboogvenster boven twee kleine (foto vanuit het oosten); in de westgevel
// boven de aanbouwen dezelfde grote vensters; in elke topgevel een spitsboogvenster boven de vleugel en een luikje onder de top.
for(const v of [-11.0,-8.2,8.8,11.55]){
  cuts.push(niche([BU1,v],E,pointed(1.5,33.9,37.1)));
  for(const s of [-.5,.5])cuts.push(niche([BU1,v+s],E,pointed(.75,32.2,33.5)));
  cuts.push(niche([BU0,v],W,pointed(1.5,35.0,37.2)));}
for(const [v,n] of [[BV0-.2,S],[BV1+.2,N]])cuts.push(niche([BR,v],n,pointed(1.9,36.9,39.8)),niche([BR,v],n,square(.9,41.4,42.3),.3));
// Koor: in het oostvlak van de sluiting de deur onder een blinde spitsboog, in de schuine vlakken en de zijmuren een spitsboogvenster.
cuts.push(niche([14.17,CR],E,pointed(1.6,G0,33.6),.4),niche([14.17,CR],E,pointed(1.5,34.0,37.0)));
for(const i of [1,3]){const p=apse[i],q=apse[i+1];cuts.push(niche([(p[0]+q[0])/2,(p[1]+q[1])/2],facetNormal(p,q),pointed(1.0,33.4,36.8)))}
cuts.push(niche([10.3,CR-3.85],S,pointed(1.2,33.4,36.9)),niche([10.3,CR+3.85],N,pointed(1.2,33.4,36.9)));
// Aanbouwen: vier vensters in de westgevel van de noordwestelijke aanbouw, drie in de zuidwestelijke, ramen en een deur in de
// vleugels, glazen deuren in de afgeschuinde hoeken van de entreegebouwen (foto's).
for(const v of [6.0,7.4,8.8,10.2])cuts.push(niche([-10.19,v],W,square(.7,31.6,33.1),.3));
for(const v of [-10.4,-8.2,-6.0])cuts.push(niche([-10.2,v],W,pointed(.8,31.6,33.4),.3));
for(const u of [-2.0,.5,3.0])cuts.push(niche([u,-18.43],S,pointed(.8,31.6,33.6),.3));
cuts.push(niche([5.13,-14.4],E,pointed(1.1,G0,33.1),.35),niche([5.13,-16.6],E,pointed(.8,31.6,33.4),.3),niche([5.13,-17.6],E,pointed(.8,31.6,33.4),.3));
cuts.push(niche([4.52,15.0],E,pointed(1.1,G0,33.1),.35),niche([4.52,17.2],E,pointed(.8,31.6,33.4),.3),niche([4.52,18.2],E,pointed(.8,31.6,33.4),.3));
cuts.push(niche([-1.5,19.43],N,pointed(.8,31.6,33.4),.3),niche([1.5,19.43],N,pointed(.8,31.6,33.4),.3));
cuts.push(niche([-7.62,-16.04],[-.67,-.74],square(2.6,G0,33.0),.3),niche([-8.1,16.24],[-.69,.72],square(2.6,G0,33.0),.3));

const solid=union([tower,nave,body,gables,dormers,choir,porchSW,porchNW,wingS,wingN,entryS,entryN,buttresses])
  .subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,9 m buiten de gevels (modelcoördinaten): voor de toren, langs de aanbouwen aan de westkant, voor de vleugels
// aan de zuid- en noordkant, langs de oostgevel van de dwarskerk en rond het koor. Het maaiveld ligt overal op NAP +30,7 tot +30,9.
const gp=[[-15.4,TV],[-11.0,-8.5],[-11.0,8.5],[-1.5,-19.2],[3.5,-19.2],[5.8,-9.5],[5.8,10.0],[9.5,-4.5],[15.0,CR],[9.5,4.9],[0,20.2],[-3.0,20.2]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Hervormde Kerk Elspeet',origin:O,xAxis:axis,groundOffsetMetres:-.4,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0302100000114630'],
  description:'Hervormde Kerk (Dorpskerk) in Elspeet (laatgotisch koor, toren circa 1800, schip in de 19e en 20e eeuw tot dwarskerk verbouwd; rijksmonument 30847): bakstenen westtoren van twee geledingen met spaarvelden, uurwerk en een achtkante leien spits tot NAP +62,5, een kort schip onder een zadeldak van 56 graden, een brede dwarskerk onder een zadeldak van 52 graden met topgevels, pinakels en vier dakkapellen, het witte koor met driezijdige sluiting en steunberen, lage aanbouwen met schilddaken en twee platte entreegebouwen; vensters en deuren als nissen; X langs de nok van schip en koor naar het oosten, Y naar het noorden, oorsprong op de kruising van de nokken op het maaiveld (NAP +30,8).',
  realWorld:{groundNapM:G0,naveRidgeNapM:44.25,naveEavesNapM:37.8,bodyRidgeNapM:BZ,bodyEavesNapM:BE,choirRidgeNapM:CZ,choirEavesNapM:CE,
    roofPitchDeg:{nave:56.3,body:52,choir:55.4},towerLedgeNapM:TL,towerCorniceNapM:50.5,spireTopNapM:62.5,annexRidgeNapM:36.6,entranceRoofNapM:33.75,
    churchM:[+(14.17-TR[0]).toFixed(2),+(19.43+18.43).toFixed(2)],towerM:[5.18,5.44],built:'koor 15e eeuw, toren circa 1800, schip verbouwd 19e-20e eeuw (1920, 1991)'},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/30847','https://www.reliwiki.nl/index.php/Elspeet,_Nunspeterweg_5_-_Dorpskerk',
    'https://www.wikidata.org/wiki/Q17437794','https://www.openstreetmap.org/way/286870126',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Elspeet)',
    'https://commons.wikimedia.org/wiki/File:2023_Elspeet,_Nederl%C3%A2nsk_Herfoarme_tsjerke_(1).jpg','https://commons.wikimedia.org/wiki/File:Elspeet_PKN_Kerk_(3).jpg',
    'https://commons.wikimedia.org/wiki/File:Elspeet_PKN_Kerk_(4).jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0302100000114630','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
