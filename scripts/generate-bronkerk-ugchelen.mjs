import {union,hull,prism,rect,circle,writeLandmark,scale,Manifold,CrossSection,ccw} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Bronkerk in Ugchelen (gemeente Apeldoorn, Gelderland), Hoenderloseweg 10: hervormde zaalkerk, eerste steen 30 juni 1924, in
// gebruik 2 november 1924; de toren is in 1932 bijgebouwd, in 1991-1992 kwam de halfronde aanbouw aan de oostkant (gedenksteen
// "Bronkerk 28 maart 1992"). Schip onder een steil zadeldak (56 graden) met lage goten, lisenen langs de zijgevels, een hoog
// glazen erker met dakkapel aan de noordwestkant, en een slanke voortoren met zadeldak (nok evenwijdig aan het schip) midden voor
// de zuidelijke topgevel. Eén BAG-pand (0200100000301077, bouwjaar 1924) met kerk, toren en aanbouw.
// Gebouwstelsel: u langs de zijgevels van de voorgevel naar achteren (noord-noordwest, 110,4 graden in RD, de richting van de
// BAG-langsgevels en van de nok in AHN en 3D BAG), v 90 graden linksom (west-zuidwest). De zuidwesthoek van de voorgevel,
// RD 192329,904 / 466493,689, ligt op u = 0, v = 0. De oorsprong ligt midden in het schip op de nok (u = 8,75, v = -5,6);
// het model staat in x = u - 8,75, y = v + 5,6, de voorgevel met de toren kijkt naar -x.
// Hoogtes ten opzichte van het maaiveld: AHN dtm_05m NAP +28,90 tot +28,97 langs de zijgevels (+29,2 tot +29,3 op het
// verhoogde voorplein), de modelnul op +28,95.
const slug='bronkerk-ugchelen',G0=28.95,B=-.3,UO=8.75,VO=-5.6;
const C0=[192329.904,466493.689],A=Math.atan2(16.201,-6.025),ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]+VO*nx[0]).toFixed(2),+(C0[1]+UO*ax[1]+VO*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a x + b y + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(poly,z)=>poly.map(([x,y])=>[x,y,z]);

// Schip (BAG): voorgevel op u = 0,1, achtergevel op u = 17,4 (tegen het pand uit 1968), zijgevels op v = -0,2 en -11,0
// (BAG -0,22..-0,40 en -10,93..-11,19, symmetrisch om de nok gelegd). Zadeldak met helling 1,52 (56,7 graden; AHN 1,52 aan
// beide kanten, 3D BAG 1,40-1,60) tot de nok op NAP +41,62 (3D BAG 41,58, AHN 41,4-41,5) op v = -5,59; het dakvlak snijdt de
// zijgevels op +33,41 (3D BAG-goten 33,3-33,7).
const X0=.1-UO,X1=17.4-UO,HW=5.4,K=1.52,R=41.62-G0,E=R-K*HW;
const roofs=[[0,K,R],[0,-K,R]];
const nave=trim(prism(rect(X0,-HW,X1,HW),B,20),roofs);
// Overstek langs de zijgevels met witte gootlijst (foto's): 0,35 m voorbij de muur, plaat 0,3 m dik aan de buitenrand, onderkant
// onder 45 graden terug naar de muur.
const DS=.35,eaves=[-1,1].map(s=>{const yw=s*(HW-.1),yo=s*(HW+DS),zo=R-K*(HW+DS)-.3;
  return trim(hull([...at([[X0,yw],[X1,yw]],zo-DS-.1),...at([[X0,yo],[X1,yo]],zo),...at([[X0,yo],[X1,yo],[X0,yw],[X1,yw]],R+1)]),roofs)});
// Topgevels voor en achter: de muur steekt 0,3 m boven het dak uit (foto voorgevel: gemetselde gevelrand), 0,45 m dik; aan de
// voet van de voorgevelrand staan twee korte penanten op de hoeken.
const coping=[X0,X1-.45].map(x=>trim(prism(rect(x,-HW-DS,x+.45,HW+DS),B,20),[[0,K,R+.3],[0,-K,R+.3]]));
const kneelers=[-1,1].map(s=>prism(rect(X0-.15,s*5.05,X0+.6,s*5.9),B,E+.3));
// Lisenen (BAG-sprongen van 0,3-0,5 m): west op u = 0-0,36 (hoek), 4,1-4,58, 7,55-8,0, 10,18-10,54, 13,03-13,48; oost op
// u = 0,1-0,45 (hoek), 4,19-4,56 en 7,17-7,55. 0,4 m diep, tot onder de gootlijst.
const pil=(u0,u1,s)=>prism(rect(u0-UO,s>0?HW-.1:-HW-.4,u1-UO,s>0?HW+.4:-HW+.1),B,E-DS-.45);
const pilasters=[[0,.36],[4.1,4.58],[7.55,8.0],[10.18,10.54],[13.03,13.48]].map(([a,b])=>pil(a,b,1))
  .concat([[0.1,.45],[4.19,4.56],[7.17,7.55]].map(([a,b])=>pil(a,b,-1)));

// Toren (1932): BAG u = -2,80 tot 0,93 (nok in 3D BAG van u = -2,75 tot 0,93), 3,8 m breed, midden op de as van het schip
// (3D BAG-nok op v = -5,57..-5,70; de BAG-contour ligt 0,3 m oostelijker). Muren tot NAP +43,06, zadeldak met de nok langs de
// as op +46,10 (3D BAG 46,15, AHN 45,9-46,0), helling 1,6 (58 graden); de topgevels kijken naar voren en naar achteren.
const TX0=-2.78-UO,TX1=.93-UO,TH=1.9,TR=46.10-G0,TK=1.6;
const tower=trim(prism(rect(TX0,-TH,TX1,TH),B,30),[[0,TK,TR],[0,-TK,TR]]);

// Glazen erker aan de noordkant van de westgevel (foto's; AHN: tot v = +0,65, top NAP +35,0-35,1 op u = 14,5-16,5): aan de
// muur 2,6 m breed, voorvlak 1,8 m, onderkant onder 45 graden van 0,15 m aan de muur tot 1,1 m aan de voorkant, voorvlak tot
// 5,7 m, schuin dakje naar een plat dak op 6,1 m dat als dakkapel in het schipdak loopt.
const bay=hull([[5.25,4.0,.15],[7.85,4.0,.15],[5.25,5.3,.15],[7.85,5.3,.15],[5.65,6.25,1.1],[7.45,6.25,1.1],
  [5.65,6.25,5.7],[7.45,6.25,5.7],[5.45,5.85,6.1],[7.65,5.85,6.1],[5.25,4.0,6.1],[7.85,4.0,6.1]]);

// Halfronde aanbouw (1991-1992) tegen de noordelijke twee derde van de oostgevel: BAG-boog met middelpunt u = 17,50,
// v = -9,10 en straal 11,47 (fout < 1 cm), plat dak op NAP +33,05 (3D BAG 33,03-33,09, AHN 33,0-33,15); witte dakrand die
// 0,4 m uitsteekt met een schuine onderkant, en daaronder een doorlopende lichtstrook (foto's), 0,25 m verdiept.
const AC=[17.5-UO,-9.1-VO],AR=11.47,AH=33.05-G0,a0=Math.atan2(-12.93-VO-AC[1],6.69-UO-AC[0]),a1=Math.atan2(-20.56-VO-AC[1],17.54-UO-AC[0]);
const arc=(r,n=48)=>Array.from({length:n+1},(_,k)=>{const t=a0+(a1-a0)*k/n;return [AC[0]+r*Math.cos(t),AC[1]+r*Math.sin(t)]});
const annexPoly=[[7.55-UO,-HW],[7.55-UO,-12.35-VO],...arc(AR),[17.45-UO,-HW]];
const annex=prism(annexPoly,B,AH);
const disc=(r,z0,z1,r1=r)=>Manifold.extrude(new CrossSection([ccw(circle([0,0],r,160))]),z1-z0,0,0,[r1/r,r1/r]).translate([AC[0],AC[1],z0]);
const outside=prism([[X1+.02,-HW-.05],[-4,-HW-.05],[-4,-30],[X1+.02,-30]],B,10);
const sector=prism([AC,...arc(AR+2)],B,10);
const rim=union([disc(AR,AH-.8,AH-.4,AR+.4),disc(AR+.4,AH-.4,AH)]).subtract(disc(AR-.1,AH-1,AH+.1)).intersect(outside).intersect(sector);
const band=disc(AR+1,AH-1.4,AH-.8).subtract(union([disc(AR-.25,AH-1.5,AH-1.05),disc(AR-.25,AH-1.05,AH-.8,AR)]))
  .intersect(prism([[X1-.3,-6.2],[-1.8,-6.2],[-1.8,-30],[X1-.3,-30]],B,10));

let solid=union([nave,...eaves,...coping,...kneelers,...pilasters,tower,bay,annex,rim]);

// Vensters en deuren als blinde nissen, 0,35 m diep, met een spitse bovenkant van 45 graden (printbaar).
// niche(x, y, hoek, breedte, z0, z1): (x, y) op het geveloppervlak, hoek = richting de muur in (graden).
const niche=(x,y,ang,w,z0,z1,depth=.35)=>{const r=w/2,p=[];
  for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.05,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,ang-90]).translate([x,y,0])};
const W=(u,w,z0,z1)=>niche(u-UO,HW,-90,w,z0,z1),Eo=(u,w,z0,z1)=>niche(u-UO,-HW,90,w,z0,z1);
const cuts=[band];
// Westgevel (foto's van het noordwesten): bij de voorgevel een rondboogvenster en een smal venster, dan drie brede vensters.
cuts.push(W(1.05,.9,.9,2.7),W(3.35,.6,1.2,2.6),W(6.05,1.5,1.0,2.6),W(9.1,1.5,1.0,2.6),W(11.75,1.9,1.0,2.6));
// Oostgevel vóór de aanbouw: rondboogvenster en een breed venster.
cuts.push(Eo(1.15,.9,.9,2.7),Eo(5.85,1.5,1.0,2.6));
// Voorgevel (frontale foto, 43 px/m): rondboogdeuren 1,15 m op 4,1 m naast de as, smalle vensters naast de toren.
for(const s of [-1,1])cuts.push(niche(X0,s*4.1,0,1.15,0,2.4),niche(X0,s*2.4,0,.5,1.4,2.4),niche(X0,s*2.4,0,.5,3.6,5.1));
// Toren: rondboogdeur, hoog spleetvenster, wijzerplaat als ronde nis (r 1,0 m op 13,4 m), galmgaten in de zijgevels.
cuts.push(niche(TX0,0,0,1.2,0,2.6),niche(TX0,0,0,.5,5.5,10.2));
cuts.push(Manifold.cylinder(.35,1.0,1.0,24).rotate([0,90,0]).translate([TX0-.05,0,13.4]));
for(const s of [-1,1])cuts.push(niche((TX0+TX1)/2-.4,s*TH,s>0?-90:90,.9,11.0,13.0));
// Erker: het glasvlak 0,2 m terug.
cuts.push(niche(6.55,6.25,-90,1.5,1.4,5.5,.2));
// Aanbouw: kleine vensters in de boog.
for(const t of [.12,.3,.48,.66,.84]){const a=a0+(a1-a0)*t;cuts.push(niche(AC[0]+AR*Math.cos(a),AC[1]+AR*Math.sin(a),a*180/Math.PI+180,.9,1.1,2.1))}
solid=solid.subtract(union(cuts));

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,5-1 m buiten de gevels: langs de westgevel, de oostgevel vóór de aanbouw, de boog en voor de voorgevel.
const groundSamplePoints=[[-7,6.4],[-2,6.4],[3,6.4],[6.5,7.0],[-7,-6.4],[-3,-6.4],[-1,-12.5],[4,-15.4],[-12.3,0],[-9.6,3.5],[-9.6,-3.5]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Bronkerk Ugchelen',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0200100000301077'],
  description:'Hervormde zaalkerk (1924) onder een steil zadeldak met voortoren met zadeldak (1932) aan de voorgevel (-x), glazen erker aan de westgevel en halfronde aanbouw (1992) aan de oostkant; oorsprong midden in het schip.',
  realWorld:{groundNapM:G0,ridgeNapM:41.62,eavesWallNapM:+(E+G0).toFixed(2),roofPitchDeg:56.7,towerEavesNapM:43.06,towerRidgeNapM:46.10,annexRoofNapM:33.05,annexRadiusM:AR,naveLengthM:17.3,naveWidthM:10.8,towerPlanM:[3.71,3.8]},
  sources:['https://reliwiki.nl/index.php/Ugchelen,_Hoenderloseweg_10_-_Bronkerk','https://www.openstreetmap.org/way/262885977','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0200100000301077','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
