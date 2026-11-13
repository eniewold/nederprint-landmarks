import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Doopsgezinde kerk Makkum (Tuinstraat 16 / Bleekstraat, 1909, H.H. Kramer; rijksmonument 516524): bakstenen zaalkerk
// onder een steil schilddak met plat bovenvlak (mansardvorm, twee lichtstraten), in de zuidoosthoek een 'toren' met
// piramidedak, aan de Bleekstraat (oost) een klokgevel met portiek onder een plat dak, een terugliggend tussendeel en de
// klokgevel van de aangebouwde kosterswoning. De kosterswoning (noord, één BAG-pand met de kerk) heeft een zadeldak met
// schild aan de westkant, een klokgevel midden in de Tuinstraatgevel en vier dakkapellen.
// Gebouwstelsel: u naar het oosten langs de zuidgevel (-3,0 graden in RD), v naar het noorden; oorsprong RD 156110, 563305.
const slug='doopsgezinde-kerk-makkum',B=-.3,O=[156110,563305],deg=-3,axis=[+Math.cos(deg*Math.PI/180).toFixed(5),+Math.sin(deg*Math.PI/180).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const above=(s,[a,b,c])=>{const n=Math.hypot(a,b,1);return s.trimByPlane([-a/n,-b/n,1/n],c/n)};
// Hoogtes in m boven maaiveld NAP +0,50 (AHN dtm_05m: 0,4 aan de Bleekstraat tot 0,7 in de tuin).
// BAG-contour 0710100000153391 in het gebouwstelsel: westgevel u = -9,25, zuidgevel v = -6,32, oostgevel van toren en
// portiek u = 9,55 (tot v = -0,4), tussendeel u = 6,92, klokgevel kosterij u = 7,62 (v = 1,85 tot 6,88), noordgevel v = 6,88.
const W0=-9.25,S0=-6.32,N0=6.88,TE=9.55,MID=6.92,KE=7.62,OV=.25;
// Kerk (3D BAG LoD2.2 en AHN dsm_05m): goot +5,6 (NAP 6,1) op zuid- en westgevel, dakvlakken 65 graden (2,2), plat
// bovenvlak +8,3 (NAP 8,8) van u = -8,0 tot de toren en van v = -5,1 tot 1,1; aan de noordkant zakt het dak even steil
// naar de kilgoot met de kosterij (v = 2,4); boven het tussendeel een schild van 65 graden naar een goot op +4,9.
const E=5.6,FLAT=8.3,SL=2.2,CN=2.4;
const churchPlanes=[[0,SL,E+SL*-S0],[SL,0,E-SL*W0],[0,-SL,E+SL*CN],[0,0,FLAT]];
const block=(r,o,zK,zF,planes)=>trim(hull([...r.flatMap(([u,v])=>[[u,v,B],[u,v,zK]]),...o.flatMap(([u,v])=>[[u,v,zF],[u,v,30]])]),planes);
// Overstek van 0,25 m op een kraag van 45 graden aan zuid- en westgevel (gootlijst op de foto's).
const zF=E-SL*OV-.05,zK=zF-OV;
let church=block(rect(W0,S0,MID,CN),rect(W0-OV,S0-OV,MID,CN),zK,zF,churchPlanes);
church=church.subtract(prism(rect(6.6,S0-1,9,-.4),B-1,40));
church=church.subtract(above(prism(rect(3,-.4,9,CN+.5),B-1,40),[-SL,0,4.9+SL*MID]));
// Toren (trappenhuis) in de zuidoosthoek, 3,25 x 3,12 m, piramidedak van 64 graden vanaf de goot +5,6 naar +9,0
// (3D BAG-nok NAP 9,6); gootlijst loopt door op zuid- en oostzijde.
const TW=6.3,TN=-3.2,TC=[(TW+TE)/2,(S0+TN)/2],TA=9.0,su=(TA-E)/((TE-TW)/2),sv=(TA-E)/((TN-S0)/2);
const tower=block(rect(TW,S0,TE,TN),rect(TW,S0-OV,TE+OV,TN),zK,zF,[[0,sv,E+sv*-S0],[0,-sv,E+sv*TN],[-su,0,E+su*TE],[su,0,E-su*TW]]);
// Dwars zadeldak achter de klokgevel van de kerk (v = -3,2 tot -0,4), nok +8,3 in de as v = -1,8, goot +5,6.
const GC=-1.8,GS=(FLAT-E)/1.4;
const gableRoof=trim(prism(rect(5.5,TN-.1,7.2,-.4),B,30),[[0,-GS,FLAT-GS*-GC],[0,GS,FLAT+GS*-GC]]);
// Klokgevels als platen van 0,9 m dik (frontale foto RCE 66019, geschaald op de goot van de toren en de AHN-pieken):
// verticale zijden tot de schouder, holle klokvorm naar een hals van 1,1 m en een witte schelpbekroning (halve schijf).
const crown=(z,r=.55)=>[[r,z],[r*Math.cos(Math.PI/6),z+r*Math.sin(Math.PI/6)],[r*Math.cos(Math.PI/3),z+r*Math.sin(Math.PI/3)],[0,z+r]];
const outline=half=>[...half.map(([w,z])=>[w,z]),...half.slice().reverse().map(([w,z])=>[-w,z])].filter((p,i,a)=>i===0||p[0]!==a[i-1][0]||p[1]!==a[i-1][1]);
const halfKerk=[[1.45,B],[1.45,5.6],[1.36,6.0],[1.22,6.5],[1.0,7.0],[.75,7.5],[.57,7.85],[.55,8.6],...crown(8.6)];
const halfKoster=[[2.515,B],[2.515,4.9],[2.2,5.3],[1.8,5.85],[1.4,6.4],[1.0,6.95],[.7,7.35],[.55,7.6],[.55,7.75],...crown(7.75)];
const halfNoord=[[1.75,B],[1.75,4.6],[1.5,5.0],[1.2,5.6],[.9,6.3],[.7,6.8],[.55,7.05],[.55,7.5],...crown(7.5)];
const sym=h=>outline(h.filter(([w])=>w>0).concat([[0,h[h.length-1][1]]]));
const eastGable=(half,u1,vc,T=.9)=>prism(sym(half),0,T).warp(p=>{const [w,z,d]=p;p[0]=u1-T+d;p[1]=vc+w;p[2]=z});
const kerkGable=eastGable(halfKerk,8.0,GC);
const kosterGable=eastGable(halfKoster,KE,(1.85+N0)/2);
// Portiek voor de kerkgevel tot de rooilijn van de toren, plat dak met borstwering tot +3,6 (3D BAG NAP 3,6 tot 3,9).
const portiek=prism(rect(7.9,TN-.1,TE,-.4),B,3.6);
// Kosterswoning: goot +4,4 aan de Tuinstraat (NAP 4,8), noordvlak 47 graden, nok +7,15 op v = 4,43 (NAP 7,6),
// zuidvlak 37 graden naar de kilgoot met de kerk, schild van 65 graden aan de westkant (3D BAG en AHN).
const KN=[0,-1.08,4.4+1.08*N0],KS=[0,.75,7.15-.75*4.43],KW=[2.19,0,4.4-2.19*W0];
const zFk=3.8,zKk=zFk-OV;
const koster=block(rect(W0,1.85,KE,N0),rect(W0-OV,1.85,KE,N0+OV),zKk,zFk,[KN,KS,KW]);
// Klokgevel midden in de Tuinstraatgevel (u = -0,6, 3,5 m breed, 0,15 m uit de gevel) met dwarskap tot de nok.
const NC=-.6,NS=1.45,NT=.9,NV=N0+.15;
const northGable=prism(sym(halfNoord),0,NT).warp(p=>{const [w,z,d]=p;p[0]=NC-w;p[1]=NV-NT+d;p[2]=z});
const crossRoof=trim(prism(rect(NC-1.75,3.5,NC+1.75,N0),B,30),[[-NS,0,7.15-NS*-NC],[NS,0,7.15+NS*-NC]]);
// Vier dakkapellen in het noordvlak (luchtfoto), 1,5 m breed, plat dak +6,15.
const dormers=[-6.8,-3.6,2.6,5.8].map(u=>prism(rect(u-.75,5.0,u+.75,6.75),3.5,6.15));
// Schoorstenen op de AHN-pieken (0,9 x 0,9 m): achter de oostgevel van de kosterij en twee in de kilgoot.
const chimneys=[[3.3,4.0,8.8],[-.5,2.4,9.0],[-3.0,2.4,8.4]].map(([u,v,z])=>prism(rect(u-.45,v-.45,u+.45,v+.45),5,z));
// Twee lichtstraten op het platte dak (luchtfoto, AHN tot +9,2): 1,5 m breed, nok 0,75 m boven het dak.
const skylights=[-1.1,-4.0].map(vc=>hull([-7.4,3.4].flatMap(u=>[[u,vc-.75,FLAT-.1],[u,vc+.75,FLAT-.1],[u,vc,FLAT+.75]])));
let solid=union([church,tower,gableRoof,kerkGable,kosterGable,portiek,koster,northGable,crossRoof,...dormers,...chimneys,...skylights]);
// Zuidwesthoek onderaan afgeschuind (BAG-contour), daarboven een gemetseld pendentief van 45 graden naar de hoek.
const P1=[W0,-5.5],P2=[-8.6,S0],Q=[-9.9,-6.97];
solid=solid.subtract(hull([...[P1,P2,Q].map(([u,v])=>[u,v,B-1]),[...P1,2.6],[...P2,2.6],[...Q,4.1]]));
// Vensters en deuren als blinde nissen met een spitse top.
const niche=(u,v,n,w,z0,z1,depth=.35)=>{const r=w/2,t=[-n[1],n[0]],p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.3,depth])p.push([u-n[0]*d+t[0]*a,v-n[1]*d+t[1]*a,b]);return hull(p)};
const cuts=[];
// Tuingevel (zuid): vier hoge vensters onder een segmentboog, geflankeerd door twee lage vensters hoog in de gevel.
for(const u of [-5.7,-2.9,-.1,2.7])cuts.push(niche(u,S0,[0,-1],1.3,1.2,4.7));
for(const u of [-8.0,4.9])cuts.push(niche(u,S0,[0,-1],1.0,3.1,4.6));
// Toren (oost): hoog dubbel venster met daaronder een liggend ovaal venster.
cuts.push(niche(TE,TC[1],[1,0],1.6,2.2,5.0),niche(TE,TC[1],[1,0],1.0,.7,1.6));
// Kerkgevel: dubbel venster boven de portiek en ovaal venster in de hals; portiek met toegang onder een segmentboog
// en een halve boog in de noordflank.
cuts.push(niche(8.0,GC,[1,0],1.3,4.0,5.9),niche(8.0,GC,[1,0],.9,6.6,7.5));
cuts.push(niche(TE,GC,[1,0],1.9,B,2.9,.9),niche(8.75,-.4,[0,1],.9,0,2.4,.4));
// Tussendeel: dubbel venster op de verdieping en op de begane grond.
cuts.push(niche(MID,.75,[1,0],1.0,3.4,4.5),niche(MID,.75,[1,0],1.0,.9,2.6));
// Klokgevel kosterij: dubbel venster onder een rondboog en een pui met drie vensters.
cuts.push(niche(KE,4.37,[1,0],1.2,3.6,5.1),niche(KE,4.37,[1,0],2.0,.8,3.0));
// Tuinstraatgevel: ingangsportiek met daarboven een dubbel venster onder een rondboog; twee vensters links, drie rechts.
cuts.push(niche(NC,NV,[0,1],1.4,B,2.7,.5),niche(NC,NV,[0,1],1.3,3.3,5.0));
for(const u of [-6.6,-4.0,2.0,3.8,5.6])cuts.push(niche(u,N0,[0,1],1.0,.9,3.0));
// Dakkapellen: venster in de voorkant.
for(const u of [-6.8,-3.6,2.6,5.8])cuts.push(niche(u,6.75,[0,1],.9,4.7,5.9,.3));
// Achtergevel (west): drie dubbele vensters, één op de verdieping en twee op de begane grond.
cuts.push(niche(W0,-2.3,[-1,0],1.3,3.3,4.6),niche(W0,-.6,[-1,0],1.3,.9,2.4),niche(W0,-4.2,[-1,0],1.3,.9,2.4));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,5 tot 1 m buiten de gevels (tuin zuid, Tuinstraat noord, Bleekstraat oost, achterplein west).
const gp=[[-6,-7.1],[0,-7.1],[5,-7.1],[-6,7.6],[0,7.8],[5,7.6],[-10,-3],[-10,4],[10.3,-4.5],[10.3,-1.8],[8.4,4.4]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Doopsgezinde Kerk Makkum',origin:O,xAxis:axis,groundOffsetMetres:-.4,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0710100000153391'],
  description:'Zaalkerk uit 1909 (H.H. Kramer) onder een steil schilddak met plat bovenvlak, toren met piramidedak en klokgevel met portiek aan de Bleekstraat, met aangebouwde kosterswoning met klokgevels en dakkapellen; X langs de zuidgevel naar de Bleekstraat.',
  realWorld:{groundNapM:.5,eavesNapM:6.1,flatRoofNapM:8.8,roofPitchDeg:65,towerTopNapM:9.5,gableTopNapM:9.65,kosterEavesNapM:4.9,kosterRidgeNapM:7.65,planM:[18.9,13.2]},
  sources:['https://reliwiki.nl/index.php/Makkum,_Bleekstraat_16_-_Doopsgezinde_Kerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/516524','https://commons.wikimedia.org/wiki/Category:Doopsgezinde_kerk,_Makkum','https://commons.wikimedia.org/wiki/File:2023_Makkumer_fermanje.jpg','https://commons.wikimedia.org/wiki/File:Bleekstraat11_Makkum.jpg','https://commons.wikimedia.org/wiki/File:Doopsgezinde_kerk_en_kosterswoning_in_Makkum,_05-02-1997,_signatuur_66019.jpg','https://commons.wikimedia.org/wiki/File:Doopsgezinde_Kerk_en_Kosterswoning_in_Makkum,_05-02-1997,_signatuur_66021.jpg','https://commons.wikimedia.org/wiki/File:Religieus_erfgoed_in_Makkum_Doopsgezinde_kerk,_05-02-1997,_signatuur_66018.jpg','https://www.openstreetmap.org/way/293145110','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0710100000153391','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
