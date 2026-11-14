import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Onze Lieve Vrouwe ten Hemelopnemingkerk (Mariakerk) in Apeldoorn (Hoofdstraat 18), rijksmonument 8161: neogotische
// kruisbasiliek. Schip met zijbeuken 1896-1898 naar ontwerp van J.W. Boerbooms, dwarsschip en koor 1901-1902 door J.Th.J. Cuypers
// en Jan Stuyt; de ontworpen westtoren van 70 m is nooit gebouwd, op de kruising staat een dakruiter. Koor met kooromgang-achtige
// zijbeuken die elk in een eigen veelhoekige apsis eindigen, naast het koor een sacristie met eigen kap. Alles is één BAG-pand:
// 0200100000085243 (BAG-bouwjaar 1897).
// Stelsel: u langs de nok van de westgevel naar het koor (RD 26,2 graden, oostnoordoost; uit de langsmuren in de BAG en de
// dakvlakken in de 3D BAG, die in dit stelsel recht staan), v naar het noordnoordwesten; u = 0 / v = 0 op RD 194653,66 / 469374,37
// (de kruising van de nokken, onder de dakruiter); z boven NAP +16,0, het laagste maaiveld rond de kerk (AHN-DTM 15,99 aan de
// koorkant tot 16,42 voor de westgevel; 3D BAG 15,83).
const slug='onze-lieve-vrouwe-ten-hemelopnemingkerk-apeldoorn',B=-.3,NAP=16.0,O=[194653.66,469374.37],axis=[.89726,.44151];
const nap=z=>z-NAP;
// Dakvlakken als z_NAP <= a u + b v + c.
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-(c-NAP)/n)}return s};
// Dakvlak dat vanaf een gootlijn door a met binnenwaartse normaal n (eenheidsvector) oploopt met helling k (z0 in NAP).
const eaveLine=(a,n,z0,k)=>[k*n[0],k*n[1],z0-k*(n[0]*a[0]+n[1]*a[1])];
// Schilden van een veelhoek (tegen de klok in): elk genoemd randstuk i krijgt een dakvlak dat binnenwaarts oploopt.
const hips=(poly,edges,z0,k)=>edges.map(i=>{const a=poly[i],b=poly[(i+1)%poly.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]);return eaveLine(a,[-(b[1]-a[1])/L,(b[0]-a[0])/L],z0,k)});
const mirror=poly=>poly.map(([u,v])=>[u,-v]).reverse();

// Middenschip en koor: één nok op NAP +39,65 (3D BAG 39,45..39,8, AHN-DSM 39,5..39,7) van de westgevel (BAG u = -35,6) tot de
// koorsluiting, dakvlakken van 58,3 graden (helling 1,62; 3D BAG 58,1..59,0) tot de goot op NAP +30,9 boven de muren op v = ±5,4.
const RIDGE=39.65,K=1.62,W=5.4,WEST=-35.6;
const nave=roofed(rect(WEST,-W,19.0,W),[[0,K,RIDGE],[0,-K,RIDGE]]);
// Zijbeuken van het schip (BAG v -10,2..10,23): lessenaarsdaken van 29 graden (3D BAG 0,554) van NAP +28,2 tegen de lichtbeuk
// tot de goot op NAP +25,5 (AHN 25,0..25,7).
const aisle=s=>roofed(rect(WEST,s>0?W-.4:-10.2,-5.2,s>0?10.2:-W+.4),[[0,-s*.56,31.2]]);
// Dwarsschip (BAG u -5,2..5,2, kopgevels op v = ±11,8): zadeldak met dezelfde nok en 58,5 graden (3D BAG 1,63) en steile
// schilden van 68 graden (3D BAG 2,49..2,57) op beide kopgevels; goten rondom op NAP +31,2.
const transept=roofed(rect(-5.2,-11.8,5.2,11.8),[[1.63,0,RIDGE],[-1.63,0,RIDGE],[0,2.5,RIDGE+2.5*8.42],[0,-2.5,RIDGE+2.5*8.42]]);
// Zijbeuken van het koor (BAG v ±11,7): lessenaarsdaken van 28 graden (3D BAG 0,543) van NAP +28,6 tot de goot op NAP +25,5.
const choirAisle=s=>roofed(rect(5.0,s>0?W-.4:-11.7,18.8,s>0?11.7:-W+.4),[[0,-s*.54,31.8]]);
// Koorsluiting: vijf zijden (BAG: oostzijde 2,8 m breed op u = 24,0, schuine zijden naar v = ±4,4), schilden van 58 graden vanaf
// de goot op NAP +31,0 tot de nok (3D BAG 56,4..58,2 graden, AHN: de nok loopt tot u = 18,8).
const APSE=[[18.6,-W],[19.0,-W],[21.9,-4.4],[24.0,-1.4],[24.0,1.4],[21.9,4.4],[19.0,W],[18.6,W]];
const apse=roofed(APSE,[...hips(APSE,[1,2,3,4,5],31.0,K),[0,K,RIDGE],[0,-K,RIDGE]]);
// Apsissen van de koorzijbeuken (BAG: drie zijden tot u = 21,9 rond v = ±8,2): halve piramide met de top op NAP +30,8 (AHN
// 30,7 op u = 18,6) vanaf de goot op NAP +25,5, westelijk een schild naar het lessenaarsdak.
const SIDE_APSE=[[16.8,-11.7],[18.6,-11.7],[20.8,-10.9],[21.9,-8.6],[21.9,-7.8],[20.8,-5.6],[19.0,-5.0],[16.8,-5.0]];
const sideApse=s=>{const P=s>0?mirror(SIDE_APSE):SIDE_APSE,i=s>0?[2,3,4,5,6]:[0,1,2,3,4];return roofed(P,[...hips(P,i,25.5,1.6),[1.6,0,30.8-1.6*18.6]])};

// Dakruiter op de kruising: achtkante lantaarn van 2,7 m tot NAP +44,0 (AHN-DSM 44,46 op de kruising) en een achtkante leien
// spits tot NAP +52,5 (foto's: de spits is ongeveer twee keer zo hoog als de lantaarn; geschat).
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4;return [r*Math.cos(a),r*Math.sin(a),z]});
const LR=1.35;
const lantern=prism(oct(LR,0).map(([x,y])=>[x,y]),nap(37.0),nap(44.0));
const spire=hull([...oct(LR,nap(43.99)),[0,0,nap(52.5)]]);
// Op elke tweede zijde van de lantaarn een wimperg (driehoekig geveltje in het gevelvlak) tot NAP +45,2.
const gablets=[0,1,2,3].map(k=>hull([[-.5,-.5,nap(43.6)],[.5,-.5,nap(43.6)],[-.5,0,nap(43.6)],[.5,0,nap(43.6)],[0,-.5,nap(45.2)],[0,0,nap(45.2)]]).translate([0,LR*Math.cos(Math.PI/8),0]).rotate([0,0,k*90]));

// Westgevel: de topgevel staat 0,35 m boven de dakvlakken; hoekpijlers van het middenschip (BAG v ±4,3..5,0, 1 m voor de gevel)
// tot NAP +32,6 met een pinakel tot NAP +34,6, de halve topgevels van de zijbeuken met een afdekking boven het lessenaarsdak en
// op de buitenhoeken een steunbeer naar voren en een naar opzij met een torentje tot NAP +27,4 (foto's van de westgevel).
const gable=roofed(rect(WEST,-W,WEST+.8,W),[[0,K,RIDGE+.35],[0,-K,RIDGE+.35]]);
const aisleGable=s=>roofed(rect(WEST,s>0?W-.4:-10.2,WEST+.8,s>0?10.2:-W+.4),[[0,-s*.56,31.55]]);
const pinnacle=(u0,v0,u1,v1,z0,z1)=>union([prism(rect(u0,v0,u1,v1),B,nap(z0)),hull([[u0,v0,nap(z0)-.01],[u1,v0,nap(z0)-.01],[u1,v1,nap(z0)-.01],[u0,v1,nap(z0)-.01],[(u0+u1)/2,(v0+v1)/2,nap(z1)]])]);
// Steunbeer: in het lokale stelsel x naar buiten (0 = muurvlak), y langs de muur; voorkant tot z1, schuin (45°) naar de muur.
const buttress=(x,y,deg,w,d,z1)=>{const p=[];for(const yy of [-w/2,w/2]){p.push([-.3,yy,B],[d,yy,B],[d,yy,nap(z1)],[-.3,yy,nap(z1)+d+.3])}return hull(p).rotate([0,0,deg]).translate([x,y,0])};
const westFront=[];
for(const s of [-1,1]){
  westFront.push(pinnacle(WEST-1.0,s*4.7-.45,WEST+.3,s*4.7+.45,32.6,34.6));
  westFront.push(aisleGable(s),buttress(WEST,s*9.55,180,.9,.8,23.0),buttress(-35.15,s*10.2,s>0?90:-90,.9,.85,23.0));
  westFront.push(pinnacle(WEST,s>0?9.25:-10.2,WEST+.95,s>0?10.2:-9.25,26.0,27.4));
}
// Steunberen tussen de traveeën van de zijbeuken (BAG: 0,9 m voor de muur, 0,66 m breed; hier 0,9 m), tot NAP +21,5 met een
// schuine afdekking (AHN-pieken 21,0..22,3); zuid twee (de rest valt achter de aanbouw), noord vier.
const aisleButtresses=[[-29.2,-1],[-23.15,-1],[-29.15,1],[-23.1,1],[-17.1,1],[-11.1,1]].map(([u,s])=>buttress(u,s*10.2,s>0?90:-90,.9,.9,21.5));
// Steunberen op de hoeken van de kopgevels van het dwarsschip en langs de koorzijbeuken (BAG), tot NAP +29,0 en +23,5.
const transeptButtresses=[-4.7,4.7].flatMap(u=>[-1,1].map(s=>buttress(u,s*11.8,s>0?90:-90,.9,.5,29.0)));
const choirButtresses=[11.0,16.0].flatMap(u=>[-1,1].map(s=>buttress(u,s*11.7,s>0?90:-90,.9,.5,23.5)));
// Steunberen rond de koorsluiting en de zijapsissen (BAG), loodrecht op de hoeken, tot NAP +29,5 en +24,5.
const radial=(p,deg,z)=>buttress(p[0],p[1],deg,.9,.8,z);
const apseButtresses=[radial([21.9,-4.4],-53,29.5),radial([24.0,-1.4],-17,29.5),radial([24.0,1.4],17,29.5),radial([21.9,4.4],53,29.5),
  ...[-1,1].flatMap(s=>[radial([20.8,s*10.9],s*48,24.5),radial([21.9,s*8.2],0,24.5)])];

// Lage aanbouwen (3D BAG, AHN): in de oksels van zijbeuk en dwarsschip platte portalen tot NAP +19,5; aan de zuidkant van het
// schip een platte aanbouw tot NAP +20,7 en +19,5; tegen de koorzijbeuken veelhoekige uitbouwen met een schild van 45 graden
// van NAP +19,2 tot +21,0; aan de noordkant van het koor een platte gang tot NAP +20,4 naar de sacristie.
const cornerPorches=[-1,1].map(s=>prism(rect(-8.3,s>0?10.0:-12.1,-5.0,s>0?12.1:-10.0),B,nap(19.5)));
const southAnnex=union([prism(rect(-17.5,-15.5,-13.7,-10.0),B,nap(20.7)),prism(rect(-13.8,-15.5,-11.3,-10.0),B,nap(19.5))]);
const BAY=[[5.7,-11.5],[5.7,-13.1],[6.8,-14.1],[8.9,-14.05],[9.8,-13.1],[9.8,-11.5]];
const bay=s=>{const P=s>0?mirror(BAY):BAY,i=[0,1,2,3,4];return roofed(P,[...hips(P,i,19.2,1),[0,0,21.0]])};
const LINK=[[13.5,11.4],[18.8,11.3],[19.4,13.3],[17.46,16.49],[16.44,16.77],[15.51,15.76],[15.65,14.2],[13.47,13.86]];
const link=prism(LINK,B,nap(20.4));
// Sacristie (BAG, 15,3 graden gedraaid ten opzichte van de kerk): twee bouwlagen onder een zadeldak van 58,8 graden met de nok
// op NAP +28,3 en de goten op NAP +22,9 (3D BAG), oostkant een topgevel, westkant een schild van 63,5 graden.
const SAC=[[19.36,13.26],[27.31,11.09],[29.0,17.37],[18.56,20.25],[17.46,16.49]];
const SN=[.264,.965],SS=[.965,-.264],ST=21.17,SK=1.65,SR=28.3;
const sacristy=roofed(SAC,[[SK*SN[0],SK*SN[1],SR-SK*ST],[-SK*SN[0],-SK*SN[1],SR+SK*ST],[2.0*SS[0],2.0*SS[1],SR-2.0*15.2]]);
// Dakkapellen: op het middenschip twee per zijde, op de schilden van het dwarsschip één, op de sacristie twee aan de noordkant
// (foto's; 1,1 m breed met een puntdakje).
const dormer=(u,s,z1,z2,f,b,w=1.1)=>hull([[u-w/2,s*f,nap(z1)-1],[u+w/2,s*f,nap(z1)-1],[u-w/2,s*b,nap(z1)-1],[u+w/2,s*b,nap(z1)-1],
  [u-w/2,s*f,nap(z2)],[u+w/2,s*f,nap(z2)],[u-w/2,s*b,nap(z2)],[u+w/2,s*b,nap(z2)],[u,s*f,nap(z2)+.6],[u,s*b,nap(z2)+.6]]);
const dormers=[...[-27,-15].flatMap(u=>[-1,1].map(s=>dormer(u,s,33.5,34.6,3.8,1.6))),...[-1,1].map(s=>dormer(0,s,33.5,34.6,10.9,9.2))];
const sacDormers=[17.0,20.5].map(sv=>{const c=[SS[0]*sv+SN[0]*23.6,SS[1]*sv+SN[1]*23.6];return hull([[-.55,-.6,nap(22.5)],[.55,-.6,nap(22.5)],[-.55,1.4,nap(22.5)],[.55,1.4,nap(22.5)],
  [-.55,-.6,nap(25.0)],[.55,-.6,nap(25.0)],[-.55,1.4,nap(25.0)],[.55,1.4,nap(25.0)],[0,-.6,nap(25.6)],[0,1.4,nap(25.6)]].map(([a,b,z])=>[c[0]+SS[0]*a-SN[0]*b,c[1]+SS[1]*a-SN[1]*b,z]))});

let solid=union([nave,aisle(-1),aisle(1),transept,choirAisle(-1),choirAisle(1),apse,sideApse(-1),sideApse(1),lantern,spire,...gablets,
  gable,...westFront,...aisleButtresses,...transeptButtresses,...choirButtresses,...apseButtresses,...cornerPorches,southAnnex,bay(-1),bay(1),
  link,sacristy,...dormers,...sacDormers]);

// Vensters en deuren als blinde nissen van 0,4 m met een spitse top (45 graden); maten geschaald op de foto's (Commons 2010-2020,
// Reliwiki 1998-2014, RCE). deg = richting van de muur met de binnenkant links.
const niche=(x,y,deg,w,z0,z1,depth=.5)=>{const r=w/2,p=[];for(const [a,b] of [[-r,nap(z0)],[r,nap(z0)],[r,nap(z1)-r],[0,nap(z1)],[-r,nap(z1)-r]])for(const d of [0,depth])p.push([a,d,b]);
  const t=deg*Math.PI/180,n=[-Math.sin(t),Math.cos(t)];return hull(p).rotate([0,0,deg]).translate([x-n[0]*.1,y-n[1]*.1,0])};
const on=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI];
const cuts=[];
// Westgevel: groot venster in het middenschip, drie lancetten in de top, middenportaal en per zijbeuk een deur met een venster erboven.
cuts.push(niche(WEST,0,-90,2.8,23.4,31.0),niche(WEST,0,-90,1.0,32.2,36.8),niche(WEST,-1.5,-90,.9,32.2,35.4),niche(WEST,1.5,-90,.9,32.2,35.4));
cuts.push(niche(WEST,0,-90,2.4,16.1,21.6));
for(const s of [-1,1])cuts.push(niche(WEST,s*7.3,-90,1.5,16.1,19.8),niche(WEST,s*7.3,-90,1.4,20.6,25.0));
// Zijbeuken: één hoog venster per travee; lichtbeuk: één venster per travee boven het lessenaarsdak.
for(const u of [-32.4,-26.2,-20.1])cuts.push(niche(u,-10.2,0,1.8,19.0,24.5));
for(const u of [-32.4,-26.2,-20.1,-14.1])cuts.push(niche(u,10.2,180,1.8,19.0,24.5));
for(const u of [-32.4,-26.2,-20.1,-14.1,-8.1])for(const s of [-1,1])cuts.push(niche(u,s*W,s>0?180:0,1.4,28.6,30.7));
// Kopgevels van het dwarsschip: groot venster; koorzijbeuken: hoge vensters, noordelijk boven de gang.
for(const s of [-1,1])cuts.push(niche(0,s*11.8,s>0?180:0,3.0,20.0,29.6));
cuts.push(niche(13.5,-11.7,0,1.8,18.5,24.2),niche(17.8,-11.7,0,1.4,18.5,24.2),niche(13.5,11.7,180,1.6,21.0,24.6));
// Koorsluiting: een hoog venster per zijde (de schuine zijden boven de zijapsissen).
for(const i of [1,2,3,4,5]){const [x,y,d]=on(APSE[i],APSE[i+1],.5);cuts.push(niche(x,y,d,i===3?2.0:1.8,i===1||i===5?26.4:21.5,30.2))}
// Zijapsissen: een venster per schuine zijde (op de korte oostzijde staat een steunbeer).
for(const s of [-1,1]){const P=s>0?mirror(SIDE_APSE):SIDE_APSE;for(const i of s>0?[2,4,5]:[1,2,4]){const [x,y,d]=on(P[i],P[i+1],.5);cuts.push(niche(x,y,d,1.3,19.0,24.2))}}
// Sacristie: twee vensters en een gevelvenster in de oostgevel, vensters in de noord- en zuidgevel.
for(const [i,t,w,z0,z1] of [[1,.3,1.9,17.5,22.3],[1,.7,1.9,17.5,22.3],[1,.5,1.3,23.0,26.3],[2,.3,1.3,17.5,21.5],[2,.6,1.3,17.5,21.5],[0,.45,1.3,17.5,21.5],[0,.8,1.3,17.5,21.5]]){
  const [x,y,d]=on(SAC[i],SAC[(i+1)%SAC.length],t);cuts.push(niche(x,y,d,w,z0,z1))}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());

// Maaiveldpunten 0,7..0,9 m buiten de gevels (AHN-DTM 15,99 aan de koorkant tot 16,42 voor de westgevel).
const groundSamplePoints=[[-36.5,-2.5],[-36.5,2.5],[-26.2,-10.9],[-26.2,10.9],[-14.1,10.9],[0,-12.5],[0,12.5],[13.5,-12.4],[22.6,-9.0],[24.8,0],[28.9,14.0],[24.0,19.6]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Onze Lieve Vrouwe ten Hemelopnemingkerk',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0200100000085243'],
  description:'Neogotische kruisbasiliek (Mariakerk, 1896-1902, J.W. Boerbooms, J.Th.J. Cuypers en J. Stuyt) met zijbeuken, dwarsschip met schilden, vijfzijdige koorsluiting tussen twee zijapsissen, dakruiter op de kruising en een sacristie; X langs de nok van de westgevel naar het koor, oorsprong op de kruising op NAP +16,0.',
  realWorld:{groundNapM:NAP,ridgeNapM:RIDGE,naveEavesNapM:30.9,aisleEavesNapM:25.5,lanternTopNapM:44.0,spireTopNapM:52.5,sacristyRidgeNapM:SR},
  sources:['https://reliwiki.nl/index.php/Apeldoorn,_Hoofdstraat_18_-_O.L._Vrouw_ten_Hemelopneming','https://nl.wikipedia.org/wiki/Mariakerk_(Apeldoorn)','https://monumentenregister.cultureelerfgoed.nl/monumenten/8161','https://www.openstreetmap.org/way/263083723','https://commons.wikimedia.org/wiki/Category:Mariakerk,_Apeldoorn','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0200100000085243','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
