import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Martinuskerk in Doornenburg (Lingewaard, Gelderland), Pannerdenseweg 48: rooms-katholieke wederopbouwkerk van
// 1951-1952 naar ontwerp van Th. Nix (Taen, Nix en De Jonge), ter vervanging van de kerk van Tepe die in september 1944 met
// de opgeblazen toren verloren ging. Driebeukige basilicale kerk met westtoren (aangebouwd 1960-1961, zadeldak met naald) en
// een blokvormig oostwerk: een vierkante toren met tentdak boven het koor, met lage hoekblokken, lessenaarsdaken met hoge
// vensters ertussen en een veelhoekig koor. De BAG noemt bouwjaar 1868 (de oude kerk); het pand omvat ook de doopkapel aan
// de noordzijde, de vleugel van de dagkapel en sacristie en de pastorie (1849, verbouwd 1887 en 1934) aan de zuidoostzijde.
// Geen rijksmonument; buiten gebruik sinds 2015 en in 2025 in verbouwing tot basisschool.
// Gebouwstelsel: u langs de nok van zuidwest naar noordoost (32,6 graden boven oost in RD: nokken en dakvlakken in de 3D BAG
// en het AHN, de langsmuren in de BAG), v 90 graden linksom (noordwest); (u, v) = (0, 0) op RD 197200,0 / 433700,0. De
// oorsprong van het model ligt op (u, v) = (0, -3,05) op de as van schip, toren en koor. Alle hoogtes in NAP; het maaiveld
// rond de kerk ligt op NAP +11,3 tot 11,7 (AHN dtm_05m), het model staat op NAP +11,45.
const slug='sint-martinus-doornenburg',deg=32.6,rad=deg*Math.PI/180,G0=11.45,B=G0-.8,U0=0,VC=-3.05,V0=VC;
const C0=[197200.0,433700.0],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top)=>trim(prism(poly,B,top),planes);
// Dakvlak dat op de lijn door p0 de hoogte z0 heeft en met helling k stijgt tegen de buitennormaal n in.
const edgePlane=(p0,n,k,z0)=>{const l=Math.hypot(n[0],n[1]),a=n[0]/l,b=n[1]/l;return [-k*a,-k*b,z0+k*(a*p0[0]+b*p0[1])]};
const sq=(cu,cv,h,z)=>[[cu-h,cv-h,z],[cu+h,cv-h,z],[cu+h,cv+h,z],[cu-h,cv+h,z]];
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
// Alle daken hebben dezelfde helling van 31 graden (3D BAG: 30-33 graden per dakvlak; AHN-hellingen 0,6 m per m).
const K=.6;

// Schip (BAG en AHN: lichtbeukmuren op v = -7,95 en 1,85, van de toren op u = -20,3 tot in het oostwerk): zadeldak met de
// nok op v = -3,05 en NAP +22,4 (AHN 22,2-22,4 over de hele lengte, 3D BAG 22,41), goten op +19,46.
const RZ=22.4,NV0=-7.95,NV1=1.85,TE=-20.3;
const ridge=(c,z)=>[[0,K,z-K*c],[0,-K,z+K*c]];
const nave=roofed(rect(TE-.1,NV0,2.8,NV1),ridge(VC,RZ),RZ+1);
// Zijbeuken (BAG v = -10,2 en 4,4; AHN 17,0-17,1 halverwege): lessenaarsdaken van NAP +17,6 tegen de lichtbeuk tot de
// goot op +16,25 (zuid) en +16,05 (noord), met een schild tegen de westgevel (foto vanuit het zuiden). Ze lopen van de
// westgevel (u = -26,0, 0,5 m achter de torenvoorkant) tot de hoekblokken van het oostwerk.
const AZ=17.6,SA=-10.2,NA=4.4,AW=-26.0;
const southAisle=roofed(rect(AW,SA,-2.3,NV0+.05),[[0,K,AZ-K*NV0],edgePlane([AW,0],W,K,AZ-K*(NV0-SA))],AZ+.5);
const northAisle=roofed(rect(AW,NV1-.05,-2.1,NA),[[0,-K,AZ+K*NV1],edgePlane([AW,0],W,K,AZ-K*(NA-NV1))],AZ+.5);

// Westtoren (1961; BAG u = -26,5 tot -20,3, v = -8,0 tot 1,85: een schijf van 6,2 bij 9,85 m op de breedte van het schip):
// zadeldak met de nok dwars op de kerk (topgevels naar zuidoost en noordwest, foto's), goten op NAP +28,7 en nok op +30,65 op
// u = -23,4 (3D BAG 28,7-30,67; AHN 29,4-30,5). Op het midden van de nok een vierzijdige leien naald van 1,8 m breed tot
// NAP +34,6 (AHN 33,8 in de toppixel; foto's: circa 4 m boven de nok).
const TW=-26.5,TV0=-8.0,TV1=1.85,TU=(TW+TE)/2,TR=30.65,TG=28.7,TK=(TR-TG)/(TE-TU);
const tower=union([
  roofed(rect(TW,TV0,TE,TV1),[[TK,0,TR-TK*TU],[-TK,0,TR+TK*TU]],TR+.5),
  hull([...sq(TU,VC,.9,TR-TK*.9-.08),[TU,VC,34.6]])]);

// Oostwerk: vierkante toren met tentdak (AHN: muren op u = 2,65 en 18,35 en v = -10,9 en 4,8; nok 31,6 in het midden,
// 27,4-27,5 op 0,8 m binnen de muren): muren tot NAP +26,95, tentdak van 31 graden tot NAP +31,65 (3D BAG 26,6-31,71) met
// een overstek van 0,3 m op een kraag van 45 graden.
const XC=10.5,XH=7.85,XG=26.95,XT=31.65,XO=.3;
const crossing=union([prism(rect(XC-XH,VC-XH,XC+XH,VC+XH),B,XG-XO),
  hull([...sq(XC,VC,XH,XG-2*XO),...sq(XC,VC,XH+XO,XG-XO-.01),[XC,VC,XT]])]);
// Hoekblokken met plat dak op NAP +22,6 (AHN 22,5-22,7; 3D BAG 22,55-22,66), met de BAG-sprongen in de westgevels.
const CZ=22.6,CN=3.4,CS=-9.6,NE=8.8,SE=-14.3;
const corners=union([
  prism([[-2.2,CN],[3.7,CN],[3.7,NE],[-1.25,NE],[-1.25,7.35],[-2.2,7.35]],B,CZ),
  prism([[-2.45,CS],[3.7,CS],[3.7,SE],[-1.3,SE],[-1.3,-12.7],[-2.45,-12.7]],B,CZ),
  prism(rect(16.4,CN,22.1,NE-.05),B,CZ),
  prism([[16.4,CS],[22.1,CS],[22.1,-10.7],[23.05,-10.7],[23.05,SE],[16.4,SE]],B,CZ),
  // Lage tussenleden tussen schip en westelijke hoekblokken met plat dak op NAP +20,0 (AHN 19,7-21,0).
  prism(rect(-2.2,NV1-.05,2.8,CN+.05),B,20.0),prism(rect(-2.45,CS-.05,2.8,NV0+.05),B,20.0)]);
// Tussen de hoekblokken lessenaarsdaken over de zijkapellen met de hoge vensters (AHN 21,3 → 20,1 en 21,4 → 19,4): van
// NAP +22,0 tegen de toren tot de goot op +19,96 (zuid) en +19,6 (noord).
const LZ=22.0,XS=XC-XH,XN=VC+XH;
const sideChapels=union([
  roofed(rect(3.6,SE,16.5,VC-XH+.05),[[0,K,LZ-K*(VC-XH)]],LZ+.5),
  roofed(rect(3.6,XN-.05,16.5,NE-.05),[[0,-K,LZ+K*XN]],LZ+.5)]);
// Koor (BAG): driezijdig gesloten, op de breedte van het schip, met dezelfde nok en goten; schilden boven de sluiting.
const CE=28.1,CD=25.15,CEV0=-5.0,CEV1=-1.1,EG=RZ-K*(VC-NV0);
const choirPoly=[[18.3,NV0],[CD,NV0],[CE,CEV0],[CE,CEV1],[CD,NV1],[18.3,NV1]];
const choir=roofed(choirPoly,[...ridge(VC,RZ),edgePlane([CE,0],E,K,EG),
  edgePlane([CD,NV0],[CE-CD,-(CEV0-NV0)],K,EG),edgePlane([CD,NV1],[CE-CD,NV1-CEV1],K,EG)],RZ+.5);
// Lage aanbouwen naast het koor tussen toren en hoekblokken (AHN 21,5 → 19,6 naar het oosten): lessenaarsdak van 33 graden.
const choirAnnex=union([[NV1-.05,CN+.05],[CS-.05,NV0+.05]].map(([v0,v1])=>roofed(rect(18.3,v0,22.1,v1),[[-.65,0,22.2+.65*18.35]],22.5)));
// Doopkapel (later mortuarium) aan de noordzijde (BAG 5 bij 5 m): muren tot NAP +16,8 met een tentdak tot +20,1 (AHN 16,8
// langs de rand, 20,0 in het midden), en een lage gang naar het hoekblok.
const BU=16.2,BV=12.96;
const baptistery=union([prism(rect(13.72,10.46,18.71,15.46),B,16.8),hull([...sq(BU,BV,2.3,16.79),[BU,BV,20.1]]),
  prism(rect(14.62,NE-.1,17.82,10.5),B,16.5)]);

// Vleugel van dagkapel en sacristie tegen de zuidkant van het oostwerk (BAG; westmuur scheef). Noordelijke helft: flauw
// zadeldak met de nok langs v op u = 19,2 en NAP +16,2 (AHN 16,0-16,3, helling 18 graden); zuidelijke helft: zadeldak van
// 31 graden met de nok op u = 18,7 en NAP +17,4 (AHN 17,2-17,5). Oostelijk deel met plat dak op NAP +15,4.
const wingN=roofed([[15.28,SE+.05],[22.2,SE+.05],[22.2,-21.4],[16.2,-21.4]],[[.33,0,16.2-.33*19.2],[-.33,0,16.2+.33*19.2]],16.6);
const wingS=roofed([[16.2,-21.3],[22.2,-21.3],[22.2,-28.3],[16.68,-29.07],[15.67,-21.51]],[[K,0,17.4-K*18.7],[-K,0,17.4+K*18.7]],17.8);
const wingE=prism([[22.1,SE+.05],[27.34,-14.1],[28.45,-19.96],[29.4,-27.15],[22.1,-28.3]],B,15.4);

// Pastorie (BAG: vierhoek met lange zijde 8,6 graden gedraaid, en een erker aan de zuidgevel): schilddak van 31 graden met
// goten op NAP +20,3 (AHN 20,5-21,0 op 1 m binnen de muren) en een plat bovendak op +23,05 (AHN 22,9-23,1; 3D BAG 23,05),
// een schoorsteen (AHN 23,5) en een erker van één bouwlaag (1934).
const PA=[28.14,-19.96],PB=[29.65,-30.9],PC=[46.72,-28.37],PD=[45.2,-17.31],PG=20.3,PT=23.05;
const out=(p,q)=>[q[1]-p[1],-(q[0]-p[0])];// buitennormaal van de rand p→q in een linksom doorlopen ring
const pRing=[PB,PC,PD,PA];
const parsonage=roofed(pRing,pRing.map((p,i)=>edgePlane(p,out(p,pRing[(i+1)%4]),K,PG)),PT);
const chimney=prism(rect(36.6,-27.4,37.5,-26.5),PG,23.9);
const bay=prism([[42.1,-29.06],[43.13,-29.87],[44.86,-29.62],[45.65,-28.62],[45.6,-27.9],[42.1,-28.4]],B,15.6);

// Vensters en deuren als blinde nissen van 0,35 m. Het profiel (s, z) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
// c = [u, v] op het gevelvlak, n = buitenwaartse normaal.
const box=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1],[-r,z1]]};
const niche=([u,v],n,prof,depth=.35)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[.1,.1],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const lerp=(p,q,f)=>[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f];
const cuts=[];
// Toren (foto's vanuit het zuiden en zuidwesten): ingang in de westgevel onder het reliëf, vijf hoge galmgaten onder de
// goot in de west- en oostgevel, een venster halverwege de zijgevels.
cuts.push(niche([TW,VC],W,box(2.2,G0-.1,G0+3.6),.5));
for(const s of [-3.4,-1.7,0,1.7,3.4])cuts.push(niche([TW,VC+s],W,box(.9,25.5,28.1)),niche([TE,VC+s],E,box(.9,25.5,28.1)));
cuts.push(niche([TU,TV0],S,box(1.2,20.5,22.9)),niche([TU,TV1],N,box(1.2,20.5,22.9)));
// Schip: een rij van tien kleine vensters in de lichtbeuk en zes vensters in elke zijbeukmuur, net onder de goot.
for(let k=0;k<10;k++){const u=-18.6+1.8*k;cuts.push(niche([u,NV0],S,box(.9,17.95,18.95)),niche([u,NV1],N,box(.9,17.95,18.95)));}
for(const u of [-22.5,-18.9,-15.3,-11.7,-8.1,-4.5])cuts.push(niche([u,SA],S,box(1.1,13.9,15.5)),niche([u,NA],N,box(1.1,13.7,15.3)));
// Oostwerk: acht vensters per zijde boven de daken van de hoekblokken, zijkapellen en koor.
for(const s of [-6.125,-4.375,-2.625,-.875,.875,2.625,4.375,6.125])cuts.push(
  niche([XC+s,VC-XH],S,box(.9,23.3,25.6)),niche([XC+s,VC+XH],N,box(.9,23.3,25.6)),
  niche([XC-XH,VC+s],W,box(.9,23.3,25.6)),niche([XC+XH,VC+s],E,box(.9,23.3,25.6)));
// Zijkapellen: zes hoge vensters; hoekblokken: twee vensters onder de dakrand, het zuidwestelijke blok met een deur.
for(let k=0;k<6;k++){const u=4.8+2.1*k;cuts.push(niche([u,SE],S,box(1.2,15.2,18.7)),niche([u,NE-.05],N,box(1.2,15.0,18.4)));}
for(const [u,v,n] of [[0,NE,N],[2.4,NE,N],[18.1,NE-.05,N],[20.4,NE-.05,N],[.1,SE,S],[2.4,SE,S],[18.5,SE,S],[21.0,SE,S]])
  cuts.push(niche([u,v],n,box(1.0,20.3,21.6)));
cuts.push(niche([1.2,SE],S,box(1.2,G0-.1,G0+2.4),.4));
// Koor: een hoog venster in elk schuin vlak van de sluiting.
for(const [p,q] of [[[CD,NV0],[CE,CEV0]],[[CE,CEV1],[CD,NV1]]])cuts.push(niche(lerp(p,q,.5),[q[1]-p[1],-(q[0]-p[0])],box(1.0,14.0,17.6)));
// Pastorie: twee bouwlagen vensters in de gevels (vier en vijf per laag aan de lange zijden, drie aan de korte zijden; aan
// de westzijde alleen boven het platte dak van de vleugel).
const pw=(p,q,fs,zs)=>{const n=out(p,q);for(const f of fs)for(const z of zs)cuts.push(niche(lerp(p,q,f),n,box(1.1,z,z+1.8)))};
pw(PB,[42.1,-29.06],[.15,.38,.62,.85],[13.0,16.4]);
pw(PC,PD,[.2,.5,.8],[13.0,16.4]);
pw(PD,PA,[.1,.3,.5,.7,.9],[13.0,16.4]);
pw(PA,PB,[.25,.5,.75],[16.4]);

const solid=union([nave,southAisle,northAisle,tower,crossing,corners,sideChapels,choir,choirAnnex,baptistery,wingN,wingS,wingE,parsonage,chimney,bay])
  .subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-1,0 m buiten de gevels (modelcoördinaten): langs beide zijbeuken, voor de toren, de hoekblokken, de
// doopkapel en het koor. De pastorie staat iets hoger (NAP +12,0-12,4) en heeft geen punten.
const gp=[[-22,-11],[-14,-11],[-6,-11],[-22,5.2],[-14,5.2],[-6,5.2],[-27.3,VC],[1,9.6],[10,9.6],[20.5,9.5],[28.9,VC],[1,-15.1]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Martinuskerk Doornenburg',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1705100000017991'],
  description:'Sint-Martinuskerk (1951-1952, Th. Nix) in Doornenburg, Pannerdenseweg 48: driebeukige basiliek onder zadel- en lessenaarsdaken van 31 graden met de westtoren van 1961 (zadeldak dwars op de kerk en een naald), het oostwerk met een vierkante toren onder een tentdak, vier hoekblokken met platte daken, zijkapellen met hoge vensters en het driezijdig gesloten koor, de doopkapel met tentdak, de vleugel van dagkapel en sacristie en de pastorie met schilddak en plat bovendak; vensters als nissen; X langs de nok van zuidwest naar noordoost, Y naar het noordwesten, oorsprong op de as van het schip op het maaiveld (NAP +11,45).',
  realWorld:{groundNapM:G0,naveRidgeNapM:RZ,roofPitchDeg:31,naveEavesNapM:+EG.toFixed(2),aisleEavesNapM:+(AZ-K*(NV0-SA)).toFixed(2),towerEavesNapM:TG,towerRidgeNapM:TR,towerNeedleTopNapM:34.6,crossingEavesNapM:XG,crossingApexNapM:XT,cornerBlocksNapM:CZ,parsonageEavesNapM:PG,parsonageTopNapM:PT,churchM:[+(CE-TW).toFixed(2),+(NE-SE).toFixed(2)],built:'1951-1952, toren 1960-1961',architect:'Th. Nix (Taen, Nix en De Jonge)'},
  sources:['https://reliwiki.nl/index.php/Doornenburg,_Pannerdenseweg_48_-_Martinus_(1951_-_2015)','https://commons.wikimedia.org/wiki/Category:Sint-Martinuskerk_(Doornenburg)','https://www.openstreetmap.org/way/282142388','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1705100000017991','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
