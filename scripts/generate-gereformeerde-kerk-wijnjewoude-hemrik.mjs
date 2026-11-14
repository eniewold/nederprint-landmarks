import {union,hull,prism,rect,box,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Gereformeerde Kerk Wijnjewoude-Hemrik (Merkebuorren 34, Wijnjewoude): zaalkerk uit 1908 van Tjeerd Kuipers in rationalistische
// trant met neoromaanse invloed. Schip onder een zadeldak met een getrapte voorgevel naar de Merkebuorren (noordwest), een sobere
// risaliet met de rondboogingang, en achter de geveltop een slanke, overhoeks geplaatste dakruiter met uurwerk en naaldspits.
// Lisenen verdelen de zijgevels in zes traveeën met gekoppelde rondboogvensters. Aan de noordoostkant een dwarse uitbouw uit 1930
// (nok even hoog als het schip, topgevel met vier lancetvensters, dakkapel), achter het schip een plat tussenlid en een
// verenigingszaal onder een flauw zadeldak. Alles is één BAG-pand: 0086100000355997.
// Stelsel: v langs de nok van het schip naar de voorgevel (RD 137,2° vanaf oost, uit de BAG-gevels en de 3D BAG-nok), u 90° rechtsom
// (noordoost); u = 0 / v = 0 op RD 209649,50 / 563639,68 (nok op de voorgevel); z boven maaiveld NAP +3,9 (AHN-DTM 3,87..3,96).
const slug='gereformeerde-kerk-wijnjewoude-hemrik',B=-.3,NAP=3.9,O=[209649.50,563639.68],axis=[.679441,.733730];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-NAP;

// Schip (BAG u -4,92..5,12, v -20,1..0): nok NAP +14,55 (AHN-DSM 14,4..14,6, 3D BAG 14,50..14,59) op het midden, helling 1,1 per m
// (48°, AHN 1,1..1,13, 3D BAG 47,6°); goten NAP +9,0..9,1 (3D BAG 8,93..9,3).
const P=1.1,R=nap(14.55),UC=.1,UW=-4.92,UE=5.12,VB=-20.1,HW=5.02,E0=R-P*HW;
const nave=roofed(rect(UW,VB,UE,0),[[P,0,R-P*UC],[-P,0,R+P*UC]]);
// Getrapte voorgevel (foto's 1991..2023: tandjes met een witte deklaag); zes treden van 0,84 x 0,92 m per kant in plaats van de
// werkelijke tien kleine, zodat ze op 1:1000 te zien zijn; 0,25 m boven het dakvlak aan de binnenkant, gevel 0,9 m dik.
const steps=[];for(let k=0;k<6;k++){const hw=HW-k*HW/6;steps.push(box(UC-hw,-.9,B,UC+hw,0,E0+(k+1)*(R-E0)/6+.25))}
const gableCap=hull([[UC-HW/6,-.9,R+.25],[UC+HW/6,-.9,R+.25],[UC-HW/6,0,R+.25],[UC+HW/6,0,R+.25],[UC,-.9,R+.85],[UC,0,R+.85]]);
// Bakgoten met witte gootklossen langs de langsgevels (foto's): kraag van 47° tot 0,3 m buiten de muur.
const gut=([a0,a1],[b0,b1],n,E)=>{const p=[];for(const [x,y] of [[a0,a1],[b0,b1]])for(const [d,z] of [[-.3,E-.85],[.3,E-.2],[.3,E+.1],[-.3,E+.1]])p.push([x+n[0]*d,y+n[1]*d,z]);return hull(p)};
const EW=R-P*(UC-UW),EE=R-P*(UE-UC);
const gutters=[gut([UW,-.9],[UW,VB],[-1,0],EW),gut([UE,-.9],[UE,-7.24],[1,0],EE)];
// Lisenen (foto's: zes traveeën, smalle hoeklisenen): 0,3 m voor de gevel, 0,7 m breed, tot onder de goot.
const BAY=-VB/6,lis=[];
for(const [u0,u1,E] of [[UW-.3,UW,EW],[UE,UE+.3,EE]])for(let k=0;k<=6;k++){const v=-k*BAY;if(u0>0&&v<-6)continue;
  const [a,b]=k===0?[-.6,0]:k===6?[VB,VB+.6]:[v-.35,v+.35];lis.push(box(u0,a,B,u1,b,E-.2))}
// Risaliet met de ingang (foto's: 3,8 m breed, schouders 3,1 m, top 4,9 m boven maaiveld, 0,4 m voor de gevel).
const risalit=hull([...[-1.9,1.9].flatMap(du=>[-.2,.4].flatMap(v=>[[UC+du,v,B],[UC+du,v,3.1]])),[UC,-.2,4.9],[UC,.4,4.9]]);

// Dakruiter, overhoeks op de nok achter de geveltop (Reliwiki; AHN-DSM 17,8..18,0 NAP rond u 0, v -1,4 en een spitstop tot 23,2):
// vierkante, met zink beklede schacht van 1,3 m tot NAP +17,5, kroonlijst op een kraag van 45°, vier frontonnetjes boven de
// uurwerken en een vierkante leien naaldspits tot NAP +22,9 (windhaan en bol weggelaten).
const DC=[UC,-1.4],sq=(r,z)=>[[-r,-r,z],[r,-r,z],[r,r,z],[-r,r,z]];
const zc=nap(17.5);
let ruiter=union([
  box(-.65,-.65,R-1.3,.65,.65,zc),
  hull([...sq(.65,zc-.15),...sq(.85,zc+.05),...sq(.85,zc+.2)]),
  hull([[-.85,-.85,zc+.2],[.85,-.85,zc+.2],[-.85,.85,zc+.2],[.85,.85,zc+.2],[0,-.85,zc+.75],[0,.85,zc+.75]]),
  hull([[-.85,-.85,zc+.2],[.85,-.85,zc+.2],[-.85,.85,zc+.2],[.85,.85,zc+.2],[-.85,0,zc+.75],[.85,0,zc+.75]]),
  hull([...sq(.62,zc+.2),[0,0,nap(22.9)]])]);
// Galmborden onder de wijzerplaten als nissen van 0,6 x 1,4 m in elk vlak.
const louver=[];for(const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]){const t=[-ny,nx],pts=[];for(const d of [-.2,.2])for(const s of [-.3,.3])for(const z of [zc-2.3,zc-.85])pts.push([nx*(.65-d)+t[0]*s,ny*(.65-d)+t[1]*s,z]);louver.push(hull(pts))}
ruiter=ruiter.subtract(union(louver)).rotate([0,0,45]).translate([DC[0],DC[1],0]);

// Dwarse uitbouw van 1930 aan de noordoostkant (BAG u 5,12..9,24, v -19,55..-7,24): nok dwars op het schip op v -14,5, even hoog
// als de schipnok (3D BAG 14,50..14,59, AHN 14,0..14,3), zelfde helling; lage goot aan de noordwestkant (NAP +6,6), topgevel aan
// de noordoostkant. Het dakvlak loopt over het schip door tot de nok, zodat de kilgoten vanzelf ontstaan.
const VR=-14.5,VW=-7.24,VS=-19.55,UX=9.24;
const wing=roofed(rect(UC,VS,UX,VW),[[0,P,R-P*VR],[0,-P,R+P*VR]]);
const wingGut=gut([UE,VW],[UX,VW],[0,1],R-P*(VW-VR));
// Dakkapel met plat dak op de lage noordwestgoot (foto 1991): 1,9 m breed, bovenkant NAP +8,0.
const dormer=box(5.5,-9.6,B,7.4,VW+.05,nap(8.0)),dormerCap=hull([...[[5.4,-9.6],[7.5,-9.6],[7.5,VW+.15],[5.4,VW+.15]].map(([u,v])=>[u,v,nap(8.0)]),...[[5.5,-9.6],[7.4,-9.6],[7.4,VW+.05],[5.5,VW+.05]].map(([u,v])=>[u,v,nap(7.9)])]);

// Plat tussenlid achter het schip (BAG/3D BAG u -8,9..9,21, v -24,6..-19,3, dak NAP +6,95, AHN 6,9..7,0).
const link=prism(rect(-8.9,-24.6,9.21,-19.3),B,nap(6.95));
// Verenigingszaal achter (BAG u -15,9..9,2, v -32,95..-22,97): zadeldak met de nok in de lengte op v -27,96, NAP +10,6 (AHN 10,5..10,7,
// 3D BAG 10,58), helling 0,65 per m (33°), goten NAP +7,35; topgevels aan beide kopse kanten. In het midden ligt het tussenlid
// tot v -24,55 in het dakvlak (AHN 7,0 tegen 8,7..8,8 ernaast).
const HR=nap(10.6),HP=.65,HV=-27.96;
const hall=roofed(rect(-15.9,-32.95,9.2,-22.97),[[0,HP,HR-HP*HV],[0,-HP,HR+HP*HV]]).subtract(box(-8.25,-24.55,nap(6.95),4.04,-22,20));
const hallE=HR-HP*(HV+32.95);
const hallGut=[gut([-15.9,-32.95],[9.2,-32.95],[0,-1],hallE),gut([-15.9,-22.97],[-8.25,-22.97],[0,1],hallE)];

let solid=union([nave,...steps,gableCap,...gutters,...lis,risalit,ruiter,wing,wingGut,dormer,dormerCap,link,hall,...hallGut]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven maaiveld, spitse top (50°) voor rondbogen.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
// Rechthoekig venster: bovenkant onder 50° naar binnen, zodat de nis zonder steun print.
const win=(c,n,w,z0,z1,depth=.3)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const [dd,zt] of [[-.3,z1+.36],[depth,z1-1.2*depth]])for(const [s,z] of [[-r,z0],[r,z0],[r,zt],[-r,zt]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const N_=[0,1],S_=[0,-1],E_=[1,0],W_=[-1,0],cuts=[];
// Voorgevel (foto's 2010..2023): rondboogdeur in de risaliet, twee slanke rondboogvensters ernaast, drie gekoppelde in de top.
cuts.push(niche([UC,.4],N_,1.8,0,3.4,.75));
for(const du of [-2.95,2.95])cuts.push(niche([UC+du,0],N_,.6,2.45,5.0));
cuts.push(niche([UC,0],N_,.7,5.25,8.3));for(const du of [-.85,.85])cuts.push(niche([UC+du,0],N_,.55,5.25,7.9));
// Zijgevels: per travee twee rondboogvensters (zuidwest zes traveeën, noordoost twee vóór de uitbouw).
for(let k=0;k<6;k++){const v=-(k+.5)*BAY;for(const dv of [-.42,.42]){cuts.push(niche([UW,v+dv],W_,.55,2.2,4.6));if(v>-7)cuts.push(niche([UE,v+dv],E_,.55,2.2,4.4))}}
// Uitbouw: vier gelijke lancetvensters in de topgevel (Opsterland-beschrijving, foto 1991), rechthoekige vensters eronder en in
// de noordwestgevel, venster in de dakkapel.
for(const [dv,top] of [[-1.35,6.4],[-.45,7.2],[.45,7.2],[1.35,6.4]])cuts.push(niche([UX,VR+dv],E_,.55,2.6,top));
for(const v of [-9.6,-11.3,-17.3,-18.7])cuts.push(win([UX,v],E_,1.0,.9,2.1));
cuts.push(win([8.5,VW],N_,1.0,.9,2.0),win([6.45,VW+.05],N_,1.5,2.75,3.75,.25));
// Rondboogvensters in de achtergevel van het schip boven het tussenlid (geschat, als de voorgevel).
cuts.push(niche([UC,VB],S_,.7,4.0,7.4));for(const du of [-.85,.85])cuts.push(niche([UC+du,VB],S_,.55,4.0,7.0));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels rondom (voorplein, beide zijgevels, uitbouw, zaal); niet in de schuur ten oosten
// van de uitbouw (u > 10,17, v -14,45..-25,9).
const gp=[[-3,.8],[3.2,.8],[5.9,-3],[6.5,-6.4],[10,-10],[10,-30],[5,-33.8],[-4,-33.7],[-16.7,-28],[-9.7,-20.5],[-5.7,-12],[-5.7,-4]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Gereformeerde Kerk Wijnjewoude-Hemrik',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0086100000355997'],description:'Zaalkerk uit 1908 (Tjeerd Kuipers) onder een zadeldak van 48° met een getrapte voorgevel, risaliet met rondboogingang, lisenen en gekoppelde rondboogvensters, een overhoeks geplaatste dakruiter met naaldspits achter de geveltop, een dwarse uitbouw uit 1930 aan de noordoostkant en achter het schip een plat tussenlid en een verenigingszaal onder een zadeldak; oorsprong op de nok boven de voorgevel, X-as naar het noordoosten haaks op het schip.',realWorld:{groundNapM:NAP,eaveNapM:+(E0+NAP).toFixed(2),ridgeNapM:14.55,roofPitchDeg:48,ruiterCorniceNapM:17.5,spireTopNapM:22.9,wingRidgeNapM:14.55,linkRoofNapM:6.95,hallRidgeNapM:10.6,hallEaveNapM:+(hallE+NAP).toFixed(2),naveWidthM:10.04,naveLengthM:20.1,lengthM:33.0,built:1908,wingBuilt:1930,architect:'Tjeerd Kuipers'},sources:['https://reliwiki.nl/index.php/Wijnjewoude,_Merkebuorren_34_-_Gereformeerde_Kerk','https://en.opsterland.nl/32-gereformeerde-kerk','https://commons.wikimedia.org/wiki/File:2023_Wynjew%C3%A2ld,_Grifformearde_tsjerke_Wynjew%C3%A2ld-De_Himrik_(1).jpg','https://commons.wikimedia.org/wiki/File:2023_Wynjew%C3%A2ld,_Grifformearde_tsjerke_Wynjew%C3%A2ld-De_Himrik_(2).jpg','https://commons.wikimedia.org/wiki/File:Religieus_Erfgoed_Gereformeerde_Kerk_Wijnjeterp,_05-02-1991,_signatuur_76060.jpg','https://www.openstreetmap.org/way/289391672','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0086100000355997','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
