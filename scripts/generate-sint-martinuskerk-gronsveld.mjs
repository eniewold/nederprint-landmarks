import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Martinuskerk Gronsveld (Rijksweg, gemeente Eijsden-Margraten): rooms-katholieke kerk, rijksmonument 34698. Mergelstenen
// toren uit de 13e eeuw (verhoogd in de 15e-16e eeuw) tussen het koor en de noordelijke transeptarm, met een ingesnoerde spits:
// een brede vierkante voet met overstek die overgaat in een achtkante naald. Driezijdig gesloten laatgotisch koor (16e eeuw,
// verhoogd 1705-1711), eenbeukig classicistisch schip van twee traveeën (1690-1699) met een westgevel met fronton, een dwarspand
// met schilden op de armen (voltooid 1711), en een sacristie met een mansardedak in de hoek van het koor en de zuidarm (1787-1789).
// Baksteen en mergel in speklagen met mergelstenen pilasters; daken van leien.
// Stelsel: u langs de nok van het schip van de westgevel naar het koor (oost), 12,8° vanaf oost (BAG-langsmuren van het schip
// 12,7°, 3D BAG-dakvlakken op azimut -13 en 167); v haaks naar het noorden; (0, 0) op RD 179152 / 313650, op de lengteas van het
// schip vlak voor de viering. z boven NAP +60,0 (AHN-DTM rond de kerk 59,7 aan de westkant tot 60,3 aan de oostkant).
const slug='sint-martinuskerk-gronsveld',B=-.4,G=60.0,O=[179152,313650],ANG=12.8*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
const oct=(c,r,ph=Math.PI/8)=>Array.from({length:8},(_,k)=>[c[0]+r*Math.cos(ph+k*Math.PI/4),c[1]+r*Math.sin(ph+k*Math.PI/4)]);
// Kroonlijst langs de muur p0→p1 met uitwendige normaal n: bovenkant E+0,1, uitkraging o op een kraag van 45°.
const cor=(p0,p1,n,E,o=.35)=>{const L=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),t=[(p1[0]-p0[0])/L,(p1[1]-p0[1])/L],pts=[];
  for(const [e,s] of [[p0,-1],[p1,1]]){const q=[e[0]+t[0]*o*s,e[1]+t[1]*o*s],P=(d,z)=>[q[0]+n[0]*d,q[1]+n[1]*d,z];
    pts.push(P(-.05,E-o-.1),P(0,E-o-.1),P(o,E-.1),P(o,E+.1),P(-.05,E+.1))}return hull(pts)};
// Pilaster van 1 m breed en 0,3 m dik op de muur door c met uitwendige normaal n, tot z1.
const pil=(c,n,z1,w=1,d=.3)=>{const t=[-n[1],n[0]],P=(s,e)=>[c[0]+t[0]*s+n[0]*e,c[1]+t[1]*s+n[1]*e];return prism([P(-w/2,-.1),P(w/2,-.1),P(w/2,d),P(-w/2,d)],B,z1)};

// Hoofdmaten (AHN-DSM 0,5 m en 3D BAG LoD2.2): alle nokken op NAP +76,9 (schip, dwarspand en koor, AHN 76,8..77,0).
const R=nap(76.9);
// Schip (BAG: westgevel u -15,0, langsmuren v -5,20 en 5,65): zadeldak van 45° (3D BAG 44,9 en 45,5°) met de nok op v 0,22,
// goot daardoor op NAP +71,45 (3D BAG 71,3..71,6); loopt door tot de nok van het dwarspand op u 2,85.
const NC=.22,NS=-5.2,NN=5.65,NW=-15.0,NE=R-(NN-NC);
const nave=roofed(rect(NW,NS,2.85,NN),[[0,1,R-NC],[0,-1,R+NC]]);
// Dwarspand (BAG u -1,9 .. 7,6, armen tot v -9,2 en 9,75; 3D BAG-nok langs v op u 3,0 van v -4,4 tot 4,7): zadeldak met schilden
// op beide armen, helling 1,147 per m (49°) vanaf dezelfde goot als het schip.
const TU=[-1.9,7.6],TV=[-9.2,9.75],TC=(TU[0]+TU[1])/2,TK=(R-NE)/((TU[1]-TU[0])/2);
const transept=roofed(rect(TU[0],TV[0],TU[1],TV[1]),[[TK,0,R-TK*TC],[-TK,0,R+TK*TC],[0,TK,NE-TK*TV[0]],[0,-TK,NE+TK*TV[1]]]);
// Koor (BAG-sluiting vanaf u 14,2 tot de oostgevel op u 17,0): 8 m breed rond v 0,2, zadeldak van 50° (3D BAG 49,5 en 50,7°) met
// de goot op NAP +72,1 (AHN 72,2..72,4); driezijdige sluiting met schilden van 56° (3D BAG 53..57°), nok tot u 13,8.
const CC=.2,CH=4.0,CE=nap(72.1),CK=(R-CE)/CH,AK=1.5;
const apse=[[2.85,CC-CH],[14.2,CC-CH],[17.0,-1.95],[17.0,2.35],[14.2,CC+CH],[2.85,CC+CH]];
const facet=(p0,p1)=>{const L=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),m=[-(p1[1]-p0[1])/L,(p1[0]-p0[0])/L];return [AK*m[0],AK*m[1],CE-AK*(p0[0]*m[0]+p0[1]*m[1])]};
const choir=roofed(apse,[[0,CK,R-CK*CC],[0,-CK,R+CK*CC],facet(apse[1],apse[2]),facet(apse[2],apse[3]),facet(apse[3],apse[4])]);
// Westgevel: fronton als schijf van 0,6 m die 0,3 m voor de gevel en 0,35 m boven het dak staat, op de kroonlijst.
const front=roofed(rect(NW-.3,NS-.35,NW+.3,NN+.35),[[0,1,R+.35-NC],[0,-1,R+.35+NC]],40,NE-.1);
// Kroonlijsten op een kraag van 45° langs alle goten.
const S=[0,-1],N=[0,1],E=[1,0],W=[-1,0];
const cornices=[cor([NW,NS],[TU[0],NS],S,NE),cor([NW,NN],[TU[0],NN],N,NE),cor([NW,NS],[NW,NN],W,NE),
  cor([TU[0],TV[0]],[TU[1],TV[0]],S,NE),cor([TU[0],TV[1]],[6.2,TV[1]],N,NE),cor([TU[0],TV[0]],[TU[0],NS],W,NE),cor([TU[0],NN],[TU[0],TV[1]],W,NE),
  cor([TU[1],CC-CH],[14.2,CC-CH],S,CE),...[[1,2],[2,3],[3,4]].map(([i,j])=>{const p0=apse[i],p1=apse[j],L=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]);return cor(p0,p1,[(p1[1]-p0[1])/L,-(p1[0]-p0[0])/L],CE)})];
// Pilasters (foto's): hoeken en midden van de langsgevels van het schip, hoeken van de armen, vier op de westgevel.
const pz=NE-.45,pils=[];
for(const [v,n] of [[NS,S],[NN,N]])for(const u of [NW+.5,(NW+TU[0])/2,TU[0]-.5])pils.push(pil([u,v],n,pz));
for(const u of [TU[0]+.5,TC,TU[1]-.5])pils.push(pil([u,TV[0]],S,pz));
for(const u of [TU[0]+.5,(TU[0]+6.2)/2,5.7])pils.push(pil([u,TV[1]],N,pz));
pils.push(pil([TU[0],TV[0]+.5],W,pz),pil([TU[0],TV[1]-.5],W,pz));
for(const v of [NS+.5,NC-2,NC+2,NN-.5])pils.push(pil([NW,v],W,pz));

// Toren (AHN-DSM: dakvoet u 5,6..13,2 en v 3,8..12,1 met 0,45 m overstek; de BAG-contour ligt aan de oostkant 0,9 m te ver):
// muren u 6,2..12,9 en v 4,2..11,3 tot NAP +80,3, dakvoet met overstek op +80,75 (AHN 80,7), vierkante voet van 65° tot de
// achtkante naald op +83,3 (AHN-knik op 2,6 m uit het hart), naald van 81° tot +99,3 (AHN-helling 5,9..6,2 per m, hoogste
// punt +101,0 is het kruis).
const TW=[6.2,4.2,12.9,11.3],TO=[(TW[0]+TW[2])/2,(TW[1]+TW[3])/2],TE=nap(80.3),SB=nap(83.3),SR=2.6;
const shaft=prism(rect(...TW),B,TE+.05);
const plinth=hull([...at(grow(TW,.2),B),...at(grow(TW,.2),.6),...at(rect(...TW),.8)]);
const skirt=hull([...at(rect(...TW),TE-.05),...at(grow(TW,.45),TE+.4),...at(grow(TW,.45),TE+.45),...at(oct(TO,SR),SB)]);
const needle=hull([...at(oct(TO,SR),SB-.1),[TO[0],TO[1],nap(99.3)]]);
// Sacristie (BAG u 7,6 .. 14,5, v -9,2 tot het koor): mansardedak, steil onderschild van 70° vanaf de goot op NAP +63,7 tot de
// knik op +66,1 (3D BAG-vlak van 72°), daarboven een flauw dak tot +67,3 tegen het koor (3D BAG 12°); drie dakkapellen.
const SU=[TU[1],14.5],SV=[-9.2,CC-CH-.1],SE=nap(63.7),SK=nap(66.1);
const sacristy=roofed(rect(SU[0],SV[0],SU[1],SV[1]),[[0,2.7,SE-2.7*SV[0]],[-2.7,0,SE+2.7*SU[1]],[0,.24,SK-.24*(SV[0]+.9)],[-.24,0,SK+.24*(SU[1]-.9)]]);
const dormer=(c,n)=>{const t=[-n[1],n[0]],P=(s,d,z)=>[c[0]+t[0]*s-n[0]*d,c[1]+t[1]*s-n[1]*d,z],pts=[];
  for(const d of [.2,1.6]){for(const s of [-.55,.55])pts.push(P(s,d,SE+.2),P(s,d,SE+1.5));pts.push(P(0,d,SE+2.0))}return hull(pts)};
const dormers=[dormer([9.6,SV[0]],S),dormer([12.4,SV[0]],S),dormer([SU[1],-6.6],E)];
// Schoorsteen op de nok van de zuidarm (AHN-DSM-piek NAP +78,1 op u 2, v -4).
const chimney=prism(rect(1.55,-4.5,2.5,-3.55),R-2,nap(78.15));

let solid=union([nave,transept,choir,front,...cornices,...pils,shaft,plinth,skirt,needle,sacristy,...dormers,chimney]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1; rondboog, ovaal of recht, met een plafond dat onder
// 45° de muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch='round'}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const zc=(z0+z1)/2,hh=(z1-z0)/2;
  const prof=arch==='oval'?Array.from({length:16},(_,k)=>{const a=2*Math.PI*k/16;return [r*Math.cos(a),zc+hh*Math.sin(a),Math.sin(a)>0?1:0]}):arch==='round'?[[-r,z0,0],[r,z0,0],...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [r*Math.cos(a),z1-r+r*Math.sin(a),1]})]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const cuts=[];
// Schip: twee rondboogvensters per zijde (foto's van het noorden, noordwesten en zuidwesten), 1,6 bij 5,2 m.
for(const [v,n] of [[NS,S],[NN,N]])for(const u of [-11.7,-5.2])cuts.push(opening([u,v],n,1.6,3.6,8.8));
// Dwarspand: twee vensters in de kopgevel van elke arm, één in de westgevel van elke arm.
for(const u of [.45,5.25])cuts.push(opening([u,TV[0]],S,1.6,3.6,8.8));
for(const u of [.3,4.0])cuts.push(opening([u,TV[1]],N,1.6,3.6,8.8));
cuts.push(opening([TU[0],(TV[0]+NS)/2],W,1.4,3.8,8.6),opening([TU[0],(TV[1]+NN)/2],W,1.4,3.8,8.6));
// Koor: een rondboogvenster in elke zijde van de sluiting (foto's van het oosten).
for(const [i,j] of [[1,2],[2,3],[3,4]]){const p0=apse[i],p1=apse[j],L=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]);
  cuts.push(opening([(p0[0]+p1[0])/2,(p0[1]+p1[1])/2],[(p1[1]-p0[1])/L,-(p1[0]-p0[0])/L],1.5,4.6,9.6))}
// Westgevel: deur met rechte omlijsting, beeldnis erboven, liggend ovaal venster in het fronton.
cuts.push(opening([NW,NC],W,1.7,.1,3.5,{arch:'flat',depth:.45,out:.25}),opening([NW,NC],W,1.3,5.0,8.2),opening([NW-.3,NC],W,1.6,13.0,14.1,{arch:'oval'}));
// Toren: twee galmgaten op elke zijde van de klokverdieping, twee vensters in de middengeleding (niet aan de koorkant), één
// venster onderin de noordgevel.
const tf=[[[TO[0],TW[1]],S],[[TO[0],TW[3]],N],[[TW[0],TO[1]],W],[[TW[2],TO[1]],E]];
for(const [c,n] of tf){const t=[-n[1],n[0]];for(const s of [-1,1]){const q=[c[0]+t[0]*s*1.0,c[1]+t[1]*s*1.0];cuts.push(opening(q,n,.95,15.6,18.2));if(n!==S&&n!==W)cuts.push(opening(q,n,.9,11.4,13.2))}}
cuts.push(opening([TO[0],TW[3]],N,.9,5.5,7.4));
// Sacristie: twee vensters in de zuidgevel, deur in de oostgevel.
for(const u of [9.6,12.4])cuts.push(opening([u,SV[0]],S,1.0,1.0,2.8,{arch:'flat'}));
cuts.push(opening([SU[1],-6.6],E,1.0,.1,2.4,{arch:'flat'}));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de westgevel, beide langsgevels, de armen, de sacristie, het koor en de toren (AHN-DTM
// 59,7 aan de westkant tot 60,3 aan de oostkant). Niet voor het midden van de sacristie: daar ligt een kelderhals op NAP +58,0.
// Het laagste punt is het plein voor de westgevel (59,75); het kerkhof en het PDOK-maaiveld binnen de muren liggen 0,4 m hoger,
// dus groundOffsetMetres +0,1 (met -0,3 lag het PDOK-maaiveld binnen de muren in de mediaan 1,15 m boven de voet). De onderkant
// ligt dan nog 0,3 m onder het plein.
const gp=[[-15.9,NC],[-8.45,NS-.8],[-8.45,NN+.8],[-2.7,-7.2],[-2.7,7.7],[TC,TV[0]-.8],[2.2,TV[1]+.8],[8.4,SV[0]-.8],[15.3,-6.6],[17.8,.2],[TO[0],TW[3]+.8],[13.7,9.5]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Martinuskerk Gronsveld',origin:O,xAxis:axis,groundOffsetMetres:.1,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0905100000012515'],description:'Rooms-katholieke kerk in Gronsveld: mergelstenen toren (13e eeuw) tussen koor en noordarm met een ingesnoerde spits (vierkante voet met overstek en achtkante naald), classicistisch schip van twee traveeën met een westgevel met fronton en pilasters, dwarspand met schilden op de armen, driezijdig gesloten koor en een sacristie met mansardedak en dakkapellen; oorsprong op de as van het schip voor de viering, X-as langs de nok van de westgevel naar het koor (oost).',realWorld:{groundNapM:G,ridgeNapM:76.9,naveEaveNapM:+(G+NE).toFixed(2),naveRoofSlopeDeg:45,naveM:[12.9,10.85],transeptM:[9.5,18.95],choirEaveNapM:72.1,choirM:[14.15,8.0],sacristyEaveNapM:63.7,sacristyTopNapM:67.3,towerM:[6.7,7.1],towerEaveNapM:80.75,spireBaseNapM:83.3,spireTopNapM:99.3,spireTopAhnNapM:101.0,built:'toren 13e eeuw (verhoogd 15e-16e eeuw), koor 16e eeuw, schip 1690-1699, dwarspand en koorverhoging 1705-1711, sacristie 1787-1789'},sources:['https://nl.wikipedia.org/wiki/Sint-Martinuskerk_(Gronsveld)','https://monumentenregister.cultureelerfgoed.nl/monumenten/34698','https://commons.wikimedia.org/wiki/Category:Sint-Martinuskerk_(Gronsveld)','https://www.wikidata.org/wiki/Q1856005','https://www.openstreetmap.org/way/274881604','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0905100000012515','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
