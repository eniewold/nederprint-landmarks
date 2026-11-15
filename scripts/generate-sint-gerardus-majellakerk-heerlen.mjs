import {union,hull,prism,rect,box,circle,dome,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Gerardus Majellakerk Heerlen (Heerenweg, wijk Heksenberg): rooms-katholieke kerk van Alphons Boosten, gebouwd 1936-1938,
// rijksmonument 512778. Niet-georiënteerde bakstenen kerk met neoromaanse invloeden: driebeukig schip van vier traveeën onder één
// zadeldak (pseudobasiliek), tussen twee haaks liggende zadeldaken: de narthex aan de Heerenweg (oost) en het dwarspand (viering)
// met asymmetrische topgevels en grote ronde vensters. Daarachter een ronde apsis als toren onder een rond tentdak, voor de helft
// omsloten door een lagere kooromgang met sacristie onder een flauw rond dakschild. Vierkante toren met terugliggend tentdak rechts
// van de narthex (noordoost) met een rond trappenhuis op de hoek; een lagere strook met plat dak links van de narthex; een portaal
// met plat dak en dakschild voor de noordgevel van het dwarspand.
// Stelsel: u langs de nok van het schip van de apsis (west) naar de voorgevel aan de Heerenweg (oost), -13,0° vanaf oost (BAG-
// langsmuren -13,02 en -13,04°); v haaks naar het noorden; (0, 0) op RD 196245,11 / 324985,49 op de nok van het schip, op de
// oostgevel van het dwarspand. z boven NAP +97,3 (AHN-DTM langs de lange gevels en aan de straat 97,2..97,9); het gazon rond de
// apsis ligt 1,7 m lager (NAP 95,3..95,7), daarom ligt de vlakke onderkant op -2,3.
const slug='sint-gerardus-majellakerk-heerlen',B=-2.3,G=97.3,O=[196245.11,324985.49],ANG=-13.0*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>+(z+G).toFixed(2);
const roofed=(poly,planes,z=45,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
// Overstek van een goot: dakvlakken over de vergrote rechthoek r1 vanaf zc, op een kraag van 45° vanaf de muurrechthoek r0.
const eave=(r0,r1,planes,zc,o)=>union([roofed(r1,planes,45,zc),hull([...at(r0,zc-o),...at(r1,zc)])]);
// Blinde nis in een muur door c met uitwendige normaal n (rondboog of ovaal met een plafond onder 45°).
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch='round'}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const zc=(z0+z1)/2,hh=(z1-z0)/2;
  const prof=arch==='oval'?Array.from({length:24},(_,k)=>{const a=2*Math.PI*k/24;return [r*Math.cos(a),zc+hh*Math.sin(a),Math.sin(a)>0?1:0]}):arch==='round'?[[-r,z0,0],[r,z0,0],...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [r*Math.cos(a),z1-r+r*Math.sin(a),1]})]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const S=[0,-1],N=[0,1],E=[1,0],W=[-1,0];

// Schip (BAG: langsmuren op v -8,65 en 8,64, oostgevel dwarspand u -1,2): zadeldak met de nok op NAP +116,9 (AHN 116,8..117,0) en
// een helling van 0,83 per m (39,7°, AHN noord en zuid gelijk), goot daardoor op NAP +109,7; overstek van 0,35 m.
const NS=-8.65,NN=8.65,R=19.6,K=.83,NE=R-K*NN,np=[[0,K,R],[0,-K,R]];
const nave=union([roofed(rect(-1.4,NS,14.3,NN),np),roofed(rect(14,-6.7,15.6,NN),np),
  eave(rect(-1.2,NS,14.3,-7.5),rect(-1.2,NS-.35,14.3,-7.5),np,NE-K*.35-.25,.35),eave(rect(-1.2,7.5,15.0,NN),rect(-1.2,7.5,15.0,NN+.35),np,NE-K*.35-.25,.35)]);
// Dwarspand (viering, BAG u -14,1 .. -1,2, even breed als het schip): haaks zadeldak met de nok langs v op u -8,75 op NAP +117,75
// (AHN 117,7), helling 1,06 per m (46,7°) naar beide kanten; aan de oostkant komt de goot uit op die van het schip (u -1,2), aan de
// westkant op NAP +112,1 tegen de apsis: vandaar de asymmetrische topgevels.
const TW=-14.1,TE=-1.2,TC=-8.75,TR=20.45,TK=1.06,tp=[[TK,0,TR-TK*TC],[-TK,0,TR+TK*TC]],TWE=TR-TK*(TC-TW);
const transept=union([roofed(rect(TW,NS,TE+.2,NN),tp),eave(rect(TW,NS,TW+1,NN),rect(TW-.35,NS,TW+1,NN),tp,TWE-TK*.35-.25,.35)]);
// Narthex (u 15,0 .. 24,05, van de lage strook op v -6,7 tot de toren): haaks zadeldak met de nok langs v op u 19,5 op NAP +117,4
// (AHN 117,4), helling 1,2 per m (50°), goot boven de voorgevel op NAP +111,9 met een overstek van 0,35 m; aan de zuidkant een
// topgevel met vijf kleine rondboogvensters.
const XU0=15.0,XU1=24.05,XV0=-6.7,XC=19.5,XR=20.1,XK=1.2,xp=[[XK,0,XR-XK*XC],[-XK,0,XR+XK*XC]],XE=XR-XK*(XU1-XC);
const narthex=union([roofed(rect(XU0,XV0,XU1,5.6),xp),eave(rect(23,XV0,XU1,5.05),rect(23,XV0,XU1+.35,5.05),xp,XE-XK*.35-.25,.35)]);
// Lage strook links van de narthex (u 14,3 .. 24,05, v -8,65 .. -6,7): plat dak op NAP +108,8 (AHN 108,8).
const strip=box(14.3,NS,B,XU1,XV0,11.5);
// Toren (AHN-DSM: muren u 15,0 .. 23,85 en v 5,05 .. 12,75, tot NAP +129,3): terugliggend tentdak dat 1,6 m binnen de muren begint
// en tot NAP +134,6 reikt (AHN 134,9 met het kruis).
const TU=[15.0,5.05,23.85,12.75],TO=[(TU[0]+TU[2])/2,(TU[1]+TU[3])/2],TT=32.0,TP=37.3;
const tower=union([box(TU[0],TU[1],B,TU[2],TU[3],TT),hull([...at(rect(TU[0]+1.6,TU[1]+1.6,TU[2]-1.6,TU[3]-1.6),TT-.01),[TO[0],TO[1],TP]])]);
// Rond trappenhuis op de noordoosthoek van de toren (BAG-boog: midden u 23,0, v 13,5, straal 1,3) met een koperen kegeldak tot
// NAP +113,2 (AHN 113,2) op een kraag.
const TC0=[23.0,13.5];
const turret=union([prism(circle(TC0,1.3,24),B,14.4),hull([...at(circle(TC0,1.3,24),14.35),...at(circle(TC0,1.5,24),14.55)]),hull([...at(circle(TC0,1.5,24),14.55),[TC0[0],TC0[1],15.9]])]);
// Apsis: ronde toren (midden u -14,15 op de westgevel van het dwarspand, straal 4,1 m uit het AHN), muur tot de kraag onder het
// ronde tentdak; tentdak met 0,45 m overstek van NAP +115,2 tot de top op NAP +120,05 (AHN 120,0), helling 1,07 (47°).
const A=[-14.15,0],AR=4.1,AE=17.9,AT=22.75;
const apse=union([prism(circle(A,AR,48),B,AE-.4),hull([...at(circle(A,AR,48),AE-.45),...at(circle(A,AR+.45,48),AE)]),hull([...at(circle(A,AR+.45,48),AE),[A[0],A[1],AT]])]);
// Kooromgang en sacristie: halve ring om de westkant van de apsis (BAG-straal 8,45 m) onder een flauw rond dakschild van NAP +104,6
// aan de buitenmuur tot +106,1 tegen de apsis (AHN, 19°).
const amb=dome(A,[[8.45,B],[8.45,7.28],[AR-.1,8.8]],48).intersect(box(-30,-12,B-1,-14.0,12,20));
// Portaal van de zij-ingang voor de noordgevel van het dwarspand (BAG u -14,7 .. -5,9, tot v 11,3): het westelijke deel van twee
// lagen onder een dakschild naar het noorden (AHN NAP +103,4 tegen de gevel, +101,6 aan de goot), het oostelijke deel onder een
// plat dak op NAP +100,6.
const porch=union([roofed(rect(-14.7,8,-8.8,11.3),[[0,-.67,6.1+.67*8.64]]),box(-8.85,8,B,-5.9,11.3,3.3)]);
// Steunberen met afdeksteen onder de vensters van het schip (RCE-beschrijving en foto van het zuidwesten).
const WU=[.9,5.05,9.2,13.35],buttress=(u,v,n)=>hull([[u-.6,v-n*.1,B],[u+.6,v-n*.1,B],[u-.6,v+n*.6,B],[u+.6,v+n*.6,B],[u-.6,v-n*.1,3.2],[u+.6,v-n*.1,3.2],[u-.6,v+n*.6,2.6],[u+.6,v+n*.6,2.6]]);
const buttresses=WU.flatMap(u=>[buttress(u,NS,-1),buttress(u,NN,1)]);

let solid=union([nave,transept,narthex,strip,tower,turret,apse,amb,porch,...buttresses]);

// Gevelreliëf als blinde nissen van 0,3 m (dieper waar de foto's een portiek of verdiepte lijst tonen).
const cuts=[];
// Schip: vier hoge rondboogvensters per zijde boven de steunberen, 1,3 bij 6,5 m.
for(const u of WU)cuts.push(opening([u,NS],S,1.3,3.9,10.4),opening([u,NN],N,1.3,3.9,10.4));
// Dwarspand: groot rond venster in beide topgevels (5 m, foto van het zuidwesten), deur in de zuidgevel.
cuts.push(opening([TC,NS],S,5.0,7.2,12.2,{arch:'oval'}),opening([TC,NN],N,5.0,7.2,12.2,{arch:'oval'}),opening([TC,NS],S,1.6,-1.3,1.9));
// Voorgevel: portiek met rondboog (0,9 m diep) en het grote ronde venster in een verdiepte lijst erboven.
cuts.push(opening([XU1,0],E,3.8,.1,4.6,{depth:.9}),opening([XU1,0],E,4.2,8.0,12.2,{arch:'oval',depth:.2}),opening([XU1-.2,0],E,3.4,8.4,11.8,{arch:'oval'}));
// Zuidelijke topgevel van de narthex: vijf kleine rondboogvensters; lage strook: een rondboogvenster.
for(const u of [17.5,18.5,19.5,20.5,21.5])cuts.push(opening([u,XV0],S,.75,12.3,14.0));
cuts.push(opening([19.5,NS],S,1.3,2.0,6.5));
// Toren: voorzijde één hoge nis met de vensters boven elkaar, drie kleine vensters en de wijzerplaat; de andere zijden drie nissen
// over de hoogte (galmgaten bovenin), waar ze vrij liggen boven het schip, de narthex en het trappenhuis.
cuts.push(opening([TU[2],6.9],E,1.6,2.5,20.5),opening([TU[2],8.4],E,2.6,26.2,28.8,{arch:'oval'}));
for(const v of [7.6,8.4,9.2])cuts.push(opening([TU[2],v],E,.6,22.8,24.6));
for(const d of [-2.2,0,2.2]){
  cuts.push(opening([TO[0]+d,TU[3]],N,1.3,d>1?16.5:1.0,30.6),opening([TO[0]+d,TU[1]],S,1.3,21.0,30.6),opening([TU[0],TO[1]+d],W,1.3,16.5,30.6));
}
// Apsis: negen vensters in de band onder het tentdak aan de vrije westkant.
for(let k=0;k<9;k++){const a=(100+20*k)*Math.PI/180,n=[Math.cos(a),Math.sin(a)];cuts.push(opening([A[0]+AR*n[0],A[1]+AR*n[1]],n,.9,15.4,17.0,{arch:'flat'}))}
// Kooromgang: zeven traveeën met elk een nis met twee vensters boven elkaar.
for(let k=0;k<7;k++){const a=(105+25*k)*Math.PI/180,n=[Math.cos(a),Math.sin(a)];cuts.push(opening([A[0]+8.45*n[0],A[1]+8.45*n[1]],n,1.1,-1.0,5.6))}
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,75 m buiten de lange gevels van het schip, de lage strook, de voorgevel en de toren (AHN-DTM NAP 97,2..97,9).
// Niet rond de apsis, de kooromgang en het noordportaal: daar ligt het gazon 1,2 tot 1,9 m lager en zou het model wegzakken.
const gp=[[2,NS-.75],[8,NS-.75],[13,NS-.75],[20,NS-.75],[XU1+.75,-4],[XU1+.75,2],[2,NN+.75],[8,NN+.75],[12,NN+.75],[17,TU[3]+.75]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Gerardus Majellakerk Heerlen',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0917100000016442'],description:'Rooms-katholieke kerk van Alphons Boosten (1936-1938) aan de Heerenweg in Heksenberg: driebeukig schip onder één zadeldak tussen de haakse zadeldaken van de narthex en het dwarspand (asymmetrische topgevels met grote ronde vensters), ronde apsistoren met rond tentdak en een halve kooromgang onder een flauw rond dakschild, vierkante toren met terugliggend tentdak en rond trappenhuis, lage strook naast de narthex en een noordportaal; oorsprong op de nok van het schip tegen het dwarspand, X-as langs de nok naar de voorgevel (oost), Y naar het noorden.',realWorld:{groundNapM:G,lawnWestNapM:95.5,naveRidgeNapM:nap(R),naveEaveNapM:nap(NE),naveRoofSlopeDeg:39.7,naveM:[15.5,17.3],transeptRidgeNapM:nap(TR),transeptRoofSlopeDeg:46.7,narthexRidgeNapM:nap(XR),narthexEaveNapM:nap(XE),narthexRoofSlopeDeg:50.2,apseRadiusM:AR,apseEaveNapM:nap(AE),apseTopNapM:nap(AT),ambulatoryRadiusM:8.45,towerM:[8.85,7.7],towerWallNapM:nap(TT),towerTopNapM:nap(TP),towerTopAhnNapM:134.9,built:'1936-1938 (eerste steen 18 september 1937, inwijding 18 juli 1938); dak gerestaureerd 1986, toren 1991'},sources:['https://nl.wikipedia.org/wiki/Sint-Gerardus_Majellakerk_(Heerlen)','https://monumentenregister.cultureelerfgoed.nl/monumenten/512778','https://commons.wikimedia.org/wiki/Category:Gerardus_Majellakerk_(Heerlen)','https://www.wikidata.org/wiki/Q17464099','https://www.openstreetmap.org/way/284893386','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0917100000016442','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
