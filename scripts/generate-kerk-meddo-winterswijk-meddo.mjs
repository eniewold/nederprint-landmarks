import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Johannes de Doperkerk Meddo (Kerk Meddo), Geldereschweg 25: neogotische zaalkerk uit 1863-1864 naar ontwerp van A. ter Wiel,
// gemeentelijk monument, sinds 2022 aan de eredienst onttrokken (Naoberkerk). Bakstenen schip van zes traveeën met steunberen en
// spitsboogvensters onder een leien zadeldak, een smaller koor met een driezijdige sluiting (dakkapel en schoorsteen aan de
// oostzijde), een slanke vierkante toren voor de westgevel met de ingang en een vierzijdige ingesnoerde spits. Aan de zuidoostkant
// liggen een laag verbindingsdeel met plat dak en een zaal met zadeldak; ten noorden van het koor een lage aanbouw met lessenaarsdak.
// Eén BAG-pand (0294100000379208, bouwjaar 1896 in de BAG) met kerk, toren en aanbouwen.
// Gebouwstelsel: u langs de langsgevels van het schip van west naar oost (17,17 graden in RD, de richting van de BAG-gevels en de
// nok), v 90 graden linksom (noord). De zuidwesthoek van het schip, RD 245440,31 / 447978,48, ligt op u = 0, v = 0.
// De oorsprong ligt midden in het schip (u = 11, v = 7,22); het model staat in x = u - 11, y = v - 7,22; het koor kijkt naar +x,
// de toren naar -x.
// Hoogtes ten opzichte van het maaiveld: AHN dtm_05m NAP +31,9 tot +32,0 langs de noordgevel (straat), +32,1 voor de toren,
// +32,5 langs de zuidgevel en oostelijk; 3D BAG-grondvlak +31,88. De modelnul op NAP +32,20.
const slug='kerk-meddo-winterswijk-meddo',G0=32.20,B=-.3,UO=11,VO=7.22;
const C0=[245440.31,447978.48],A=17.17*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]+VO*nx[0]).toFixed(2),+(C0[1]+UO*ax[1]+VO*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,z=40)=>trim(prism(poly,B,z),planes);
// Dakvlak boven een muurlijn P-Q met de goot op hoogte e en helling k naar binnen (inw = binnenwaartse normaal).
const wallPlane=([pu,pv],[iu,iv],e,k)=>[k*iu,k*iv,e-k*(pu*iu+pv*iv)];

// Schip (BAG): u = 0 tot 22,1, v = 0 tot 14,4. Zadeldak uit een vlakfit op het AHN-DSM: zuid 43,8 graden, noord 43,5 graden
// (rms 0,05-0,10 m), nok op v = 7,22 en NAP +48,23, goten op NAP +41,3 aan beide zijden.
const NW=14.4,VC=NW/2,E=41.30-G0,R=48.23-G0,K=(R-E)/VC;
const nave=roofed(rect(0,0,22.1,NW),[[0,K,E],[0,-K,E+K*NW]]);
// Steunberen langs beide langsgevels (foto's reliwiki: zes vensters tussen zeven steunberen, de westelijke travee blind):
// 0,9 m breed, 0,6 m uitspringend, tot 7,4 m met een afzaat onder 45 graden tegen de muur op 8,0 m.
const BU=[4.6,7.5,10.4,13.3,16.2,19.1,22.0];
const buttress=(u,v,dir)=>{const o=v+dir*.6,w=v-dir*.3,p=[];for(const uu of [u-.45,u+.45])p.push([uu,w,B],[uu,o,B],[uu,o,7.4],[uu,v,8.0],[uu,w,8.0]);return hull(p)};
const naveButtresses=BU.flatMap(u=>[buttress(u,0,-1),buttress(u,NW,1)]);

// Koor: rechte travee u = 22 tot 25,6 tussen v = 2,97 en 11,47 (BAG, symmetrisch om de as van het schip) en een driezijdige
// sluiting tot de oostgevel op u = 29,06 (v = 4,88 tot 9,56). Goten op NAP +44,0 (AHN 43,5-44,3, 3D BAG 43,3-43,8); alle
// dakvlakken lopen naar één top op de nok van het schip (u = 25,6, NAP +48,23): zijvlakken 44,9 graden (AHN-fit zuid 44,8),
// schuine vlakken 48,7 graden (AHN-fit 48,6), oostvlak 50,7 graden (AHN 46,0 op u = 28 buiten de dakkapel).
const EC=44.0-G0,CS=2.97,CN=11.47,UA=25.6,UE=29.06,ES=4.88,EN=9.56;
const choirPoly=[[21.9,CS],[UA,CS],[UE,ES],[UE,EN],[UA,CN],[21.9,CN]];
const dS=[UE-UA,ES-CS],dl=Math.hypot(...dS),tS=[dS[0]/dl,dS[1]/dl];
const inS=[-tS[1],tS[0]],inN=[-tS[1],-tS[0]];
const apexD=(P,inw)=>(UA-P[0])*inw[0]+(VC-P[1])*inw[1];
const choirPlanes=[[[UA,CS],[0,1]],[[UA,CN],[0,-1]],[[UA,CS],inS],[[UA,CN],inN],[[UE,VC],[-1,0]]].map(([P,inw])=>wallPlane(P,inw,EC,(R-EC)/apexD(P,inw)));
const choir=roofed(choirPoly,choirPlanes);
// Steunberen op de hoeken van de sluiting (foto's van de oostkant), langs de bissectrice, tot 10,4 m met een afzaat tegen de
// muur op 11,0 m.
const cornerButtress=([u,v],ang)=>{const c=Math.cos(ang),s=Math.sin(ang),p=[];
  for(const w of [-.45,.45])for(const [d,z] of [[-.3,B],[.7,B],[.7,10.4],[-.3,11.0]])p.push([u+d*c-w*s,v+d*s+w*c,z]);return hull(p)};
const bis=(a,b)=>Math.atan2(a[1]+b[1],a[0]+b[0]);
const choirButtresses=[cornerButtress([UA,CS],bis([0,-1],[-inS[0],-inS[1]])),cornerButtress([UA,CN],bis([0,1],[-inN[0],-inN[1]])),
  cornerButtress([UE,ES],bis([1,0],[-inS[0],-inS[1]])),cornerButtress([UE,EN],bis([1,0],[-inN[0],-inN[1]]))];
// Dakkapel op het oostvlak van de sluiting (AHN: verhoging tot NAP +46,26 op u = 28-28,5, v = 6-8; foto van de oostkant):
// 1,2 m breed, voorvlak op u = 28,65 tot 13,4 m, zadeldakje met de nok langs u op 14,1 m.
const dormer=roofed(rect(27.0,VC-.6,28.65,VC+.6),[[0,1.17,14.1-1.17*VC],[0,-1.17,14.1+1.17*VC]],16);

// Toren (BAG: u = -4,03 tot 0, v = 4,80 tot 9,81; het AHN toont de schouder tot u = 1,0, dus de toren staat 1 m in het schip):
// vierkante romp tot 20,9 m (AHN: spitsvoet NAP +53,6), daarop een vierzijdige ingesnoerde spits: voet 0,3 m buiten de muren
// met een kraag onder 45 graden, eerst 1,7 m steil (65 graden) in tot 0,5 m binnen de muur, daarna de naald tot de top op
// NAP +63,2 (AHN 63,0 in de cel van de top, foto's: kruis en haan daarboven niet gemodelleerd).
const T0=-4.03,T1=1.0,TS=4.80,TN=9.81,TU=(T0+T1)/2,TV=(TS+TN)/2,HU=(T1-T0)/2,HV=(TN-TS)/2,TW=53.1-G0,TIP=63.2-G0;
const sq=(du,dv,z)=>[[TU-du,TV-dv,z],[TU+du,TV-dv,z],[TU+du,TV+dv,z],[TU-du,TV+dv,z]];
const tower=prism(rect(T0,TS,T1,TN),B,TW+.1);
const spireFoot=hull([...sq(HU,HV,TW),...sq(HU+.3,HV+.3,TW+.3),...sq(HU-.5,HV-.5,TW+1.9)]);
const needle=hull([...sq(HU-.5,HV-.5,TW+.2),...sq(HU-.5,HV-.5,TW+1.9),[TU,TV,TIP]]);

// Lage aanbouw ten noorden van het koor (BAG u = 22,28 tot 25,6, v = 11,47 tot 14,4): lessenaarsdak van 5,8 m tegen het koor
// naar 4,6 m aan de straat (AHN NAP +37,97 tot +36,8).
const northAnnex=roofed(rect(22.0,11.3,25.6,NW),[[0,-.4,4.6+.4*NW]]);
// Verbindingsdeel ten zuiden van koor en sluiting (BAG u = 21,95 tot 30,73, v = -6,33 tot het koor): plat dak op NAP +36,1.
const link=prism([[21.95,-6.33],[30.8,-6.41],[30.73,2.19],[28.62,2.21],[28.64,4.65],[UA,CS],[21.95,CS]],B,36.1-G0);
// Zaal aan de zuidoostkant (BAG u = 18,75 tot 30,8, v = -14,05 tot -6,32): zadeldak met de nok langs u op v = -10,18 en
// NAP +41,3, hellingen 43 graden (AHN-fit noordvlak), goten op NAP +37,7; puntgevels aan de kopse kanten.
const HV0=-14.05,HV1=-6.32,HC=(HV0+HV1)/2,HR=41.3-G0,HK=.933;
const hall=roofed(rect(18.75,HV0,30.8,HV1),[[0,HK,HR-HK*HC],[0,-HK,HR+HK*HC]]);
// Plat aanbouwtje oostelijk van de zaal (BAG u = 30,8 tot 34,34, v = -14,1 tot -9,17): NAP +36,4.
const hallAnnex=prism(rect(30.75,-14.1,34.34,-9.17),B,36.4-G0);
// Stookruimte en schoorsteen tegen de oostgevel van het koor (BAG u = 29,06 tot 31,56, v = 5,15 tot 9,16; AHN plat op NAP
// +35,3, schoorsteen tot NAP +49,0 op u = 29,4-30,9, v = 5,3-6,8; foto's van de oostkant).
const boiler=prism(rect(29.0,5.15,31.56,9.16),B,35.3-G0);
const chimney=prism(rect(29.4,5.3,30.9,6.8),B,49.0-G0);

let solid=union([nave,...naveButtresses,choir,...choirButtresses,dormer,tower,spireFoot,needle,northAnnex,link,hall,hallAnnex,boiler,chimney]);

// Vensters, deuren en galmgaten als blinde nissen met een spitse bovenkant van 50 graden (de spitsbogen zijn zo benaderd).
// niche(u, v, hoek, breedte, z0, z1, diepte): (u, v) op het geveloppervlak, hoek = richting de muur in.
const niche=(u,v,ang,w,z0,z1,depth=.35)=>{const r=w/2,p=[];
  for(const [a,b] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])for(const d of [-.6,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,ang-90]).translate([u,v,0])};
const deg=(d)=>Math.atan2(d[1],d[0])*180/Math.PI;
const cuts=[];
// Westgevel van het schip (u = 0): twee spitsboogvensters naast de toren (foto 2009 van de voorkant).
for(const v of [2.4,12.1])cuts.push(niche(0,v,0,1.4,4.0,8.3));
// Toren, westzijde: ingang met boogveld, twee vensters boven elkaar en het galmgat onder de wijzerplaat.
cuts.push(niche(T0,TV,0,2.0,0,4.4),niche(T0,TV,0,1.3,5.8,10.8),niche(T0,TV,0,1.2,12.5,16.0),niche(T0,TV,0,1.1,16.8,19.6));
// Toren, noord- en zuidzijde: twee smalle vensters en het galmgat; oostzijde: galmgat boven de nok van het schip.
for(const [v,a] of [[TS,90],[TN,-90]])cuts.push(niche(-1.5,v,a,1.0,6.0,10.5),niche(-1.5,v,a,1.0,12.0,15.5),niche(TU,v,a,1.1,16.8,19.6));
cuts.push(niche(T1,TV,180,1.1,16.8,19.6));
// Langsgevels van het schip: zes spitsboogvensters tussen de steunberen; de westelijke travee is blind.
for(let k=0;k<6;k++){const u=(BU[k]+BU[k+1])/2;cuts.push(niche(u,0,90,1.35,3.1,8.1),niche(u,NW,-90,1.35,3.1,8.1))}
// Koor: vensters in de rechte travee boven de aanbouwen, in de schuine vlakken en in de oostgevel naast de schoorsteen.
cuts.push(niche(23.8,CS,90,1.2,5.0,10.3),niche(23.8,CN,-90,1.2,6.6,10.3));
cuts.push(niche((UA+UE)/2,(CS+ES)/2,deg(inS),1.2,5.0,10.3),niche((UA+UE)/2,(CN+EN)/2,deg(inN),1.2,4.5,10.3));
cuts.push(niche(UE,8.2,180,1.1,4.0,10.3));
// Dakkapel: venster in het voorvlak.
cuts.push(niche(28.65,VC,180,.8,12.5,13.3,.3));
solid=solid.subtract(union(cuts)).translate([-UO,-VO,0]);

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,5-1 m buiten de gevels: drie langs de noordgevel (straat), drie langs de zuidgevel, twee voor de westgevel
// en de toren, twee langs de zuidgevel van de zaal en één oostelijk van het verbindingsdeel.
const gp=[[3,15.3],[11,15.3],[19,15.3],[3,-1.0],[11,-1.0],[17,-1.0],[-4.9,7.3],[-.9,1.5],[22,-14.9],[29,-14.9],[31.6,-2]];
const groundSamplePoints=gp.map(([u,v])=>[+(u-UO).toFixed(2),+(v-VO).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Johannes de Doperkerk Meddo',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0294100000379208'],
  description:'Neogotische zaalkerk uit 1864: schip met steunberen en spitsboogvensters onder een zadeldak, smaller koor met driezijdige sluiting (+x), dakkapel en schoorsteen, westtoren met ingesnoerde vierzijdige spits (-x), lage aanbouwen en een zaal aan de zuidoostkant; oorsprong midden in het schip.',
  realWorld:{groundNapM:G0,naveEavesNapM:41.3,naveRidgeNapM:48.23,choirEavesNapM:44.0,towerWallNapM:53.1,spireTipNapM:63.2,chimneyNapM:49.0,hallRidgeNapM:41.3,naveM:[22.1,14.4],towerM:[5.03,5.01],pitchNaveDeg:+(Math.atan(K)*180/Math.PI).toFixed(1)},
  sources:['https://reliwiki.nl/index.php/Meddo,_Geldereschweg_25_-_Johannes_de_Doperkerk_(1864_-_2022)','https://nl.wikipedia.org/wiki/Johannes_de_Doperkerk_(Meddo)','https://commons.wikimedia.org/wiki/File:Kerk_Meddo.jpg','https://www.openstreetmap.org/way/275121389','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0294100000379208','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
