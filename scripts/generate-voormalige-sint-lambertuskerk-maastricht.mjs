// Voormalige Sint-Lambertuskerk, Koningin Emmaplein (Maastricht).
// Neoromaans-neobyzantijnse kruiskerk van J.H.H. van Groenendael (1914-1916), niet geöriënteerd: de
// dubbeltorenfront met roosvenster en portaal staat aan het plein (zuidoost), de halfronde apsis met
// halve kegel wijst naar het noordwesten. Boven de viering een achtkante tamboer met galerij en
// pinakels en een achtzijdige, spits toelopende koepel met lantaarn (43 m, "Maastrichtse Sacré-Coeur").
// Schip, dwarsschip en koor onder zadeldaken (34 graden), zijbeuken met een vlak boven en een steil
// afhangend dakvlak, halfronde kapellen, twee ronde traptorentjes met koperen spits naast de apsis, een
// kleiner rond torentje bij de sacristie, sacristie en lage aanbouwen.
// Bouwstelsel (u, v): u langs de kerkas naar de voorgevel (zuidoost, 42 graden rechtsom van RD-oost,
// gemeten aan nokken en gevels), v naar het noordoosten; oorsprong onder het hart van de koepel op
// maaiveld voor de ingang, NAP +65,25 m (het terrein loopt naar de apsis op tot NAP +66,0 m).
// Maten uit BAG (contour), AHN dsm_05m (nokken, goten, tamboer, koepelprofiel, torens) en 3D BAG
// (dakhellingen); vensters, pinakels, lantaarn en dakkapellen van foto's (Commons, RCE).
import {union,hull,prism,rect,circle,ring3,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='voormalige-sint-lambertuskerk-maastricht',B=-.3;
const TH=-42*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)];
const O=[175400.97,317821.57];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=60)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// blinde nis met spitse top (47 graden) in een gevel: c op het geveloppervlak, n buitennormaal
const niche=([cu,cv],[nu,nv],w,z0,z1,depth=.35)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const r=w/2,t=[-nv,nu],p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-1.1*r],[-r,z1-1.1*r],[0,z1]])for(const d of [.4,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// rond venster met spitse bovenkant (onderste helft cirkel, top op 45 graden)
const rose=([cu,cv],[nu,nv],r,zc,depth=.35)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const t=[-nv,nu],p=[];const pr=[];for(let k=0;k<=12;k++){const a=Math.PI+Math.PI*k/12;pr.push([r*Math.cos(a),zc+r*Math.sin(a)])}for(const a of [Math.PI/4,3*Math.PI/4])pr.push([r*Math.cos(a),zc+r*Math.sin(a)]);pr.push([0,zc+r*Math.SQRT2]);for(const [a,z] of pr)for(const d of [.4,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
const sq=(cu,cv,h,z)=>[[cu-h,cv-h,z],[cu+h,cv-h,z],[cu+h,cv+h,z],[cu-h,cv+h,z]];
const pinnacle=(cu,cv,h,z0,z1,top)=>union([prism(rect(cu-h,cv-h,cu+h,cv+h),z0,z1),hull([...sq(cu,cv,h,z1-.01),[cu,cv,top]])]);
// achthoek met platte zijden langs u en v, apothema a
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,k)=>{const ang=(22.5+45*k)*Math.PI/180,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(ang),cv+r*Math.sin(ang),z]});
// ronde spits met koperen kraag: schacht r tot z0, kraag 45 graden naar rc, kegel tot top
const cone=(c,r,rc,z0,top,n=24)=>union([hull([...ring3(circle(c,r,n),z0-(rc-r)-.01),...ring3(circle(c,rc,n),z0)]),hull([...ring3(circle(c,rc,n),z0-.01),[c[0],c[1],top]])]);

// Schip, dwarsschip en koor: muren v ±8,2 (dwarsschip u -8,15..7,56), goot 18,05 m, nok 23,3 m.
const SL=.64,RIDGE=23.3,W=8.2,TU0=-8.15,TU1=7.56,TC=(TU0+TU1)/2;
const FRONT=25.7,CHOIR_END=-16.0;
const nave=roofed(rect(TU1-.2,-W,FRONT,W),[[0,SL,RIDGE],[0,-SL,RIDGE]]);
// voorgevel tussen de torens steekt 0,7 m boven het dak uit
const frontGable=roofed(rect(FRONT-.6,-4.73,FRONT,5.1),[[0,SL,RIDGE+.7],[0,-SL,RIDGE+.7]]);
const choir=roofed(rect(CHOIR_END,-W,TU0+.2,W),[[0,SL,RIDGE],[0,-SL,RIDGE]]);
// dwarsschip: noordoostgevel v 17,25, zuidwestgevel v -17,0
const transept=roofed(rect(TU0,-17.0,TU1,17.25),[[SL,0,RIDGE-SL*TC],[-SL,0,RIDGE+SL*TC]]);
// Viering: vierkant blok tot 21,5 m, tamboer (apothema 7,5) tot de galerij op 30,65 m.
const DC=[-.25,0],GAL=30.65;
const crossing=prism(rect(TU0,-W,TU1,W),B,21.5);
const drum=hull([...oct(DC[0],DC[1],7.5,20),...oct(DC[0],DC[1],7.5,GAL)]);
// Koepel: achtzijdig, steile voet en spits toelopend profiel uit het AHN, lantaarn met peer.
const prof=[[6.2,GAL-.01],[6.1,34.3],[5.4,35.6],[4.6,36.8],[3.6,38.1],[2.6,39.2],[1.6,40.4],[.9,41.0]];
const cupola=hull(prof.flatMap(([a,z])=>oct(DC[0],DC[1],a,z)));
const lantern=union([prism(oct(DC[0],DC[1],.9,0).map(([x,y])=>[x,y]),40.9,42.4),hull([...oct(DC[0],DC[1],.9,42.39),...oct(DC[0],DC[1],1.05,42.95),...oct(DC[0],DC[1],.6,43.6),[DC[0],DC[1],44.75]])]);
// pinakels op de acht hoeken van de tamboer en vier aedicula-dakkapellen op de galerij
const drumParts=[];
for(let k=0;k<8;k++){const a=(22.5+45*k)*Math.PI/180,r=7.0;drumParts.push(pinnacle(DC[0]+r*Math.cos(a),DC[1]+r*Math.sin(a),.45,GAL-.1,32.0,33.3))}
for(const [nu,nv] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const t=[-nv,nu],p=[];
  for(const w of [-.9,.9])for(const d of [5.6,7.1]){const P=z=>[DC[0]+w*t[0]+d*nu,DC[1]+w*t[1]+d*nv,z];p.push(P(GAL-.1),P(33.3))}
  for(const d of [5.6,7.1])p.push([DC[0]+d*nu,DC[1]+d*nv,34.4]);
  drumParts.push(hull(p));
}

// Torens aan de voorgevel: vierkante schacht u 21,24..26,92 tot 21,8 m met hoekpinakels, ronde
// bovenbouw r 2,6 tot 29,0 m en koperen kegelspits (top 39,0 m, AHN 37,5 m op de hoogste 0,5 m-cel).
const TU=[21.24,26.92],TOWERS=[[5.10,11.15],[-10.78,-4.73]];
const towers=[];
for(const [v0,v1] of TOWERS){
  const c=[(TU[0]+TU[1])/2,(v0+v1)/2];
  towers.push(prism(rect(TU[0],v0,TU[1],v1),B,21.8));
  for(const su of [-1,1])for(const sv of [-1,1])towers.push(pinnacle(su<0?TU[0]+.45:TU[1]-.45,sv<0?v0+.45:v1-.45,.45,21.7,24.6,25.8));
  towers.push(prism(circle(c,2.6,24),21.7,29.0));
  towers.push(cone(c,2.6,2.95,29.05,39.0));
}
// Portaal met puntgevel voor de ingang.
const porch=roofed(rect(FRONT-.1,-3.0,26.6,3.4),[[0,.63,9.6-.63*.2],[0,-.63,9.6+.63*.2]]);
// Zijbeuken langs schip en koor: vlak boven op 13,15 m tot |v| 11, dan 45 graden naar de goot.
const aisle=(u0,u1,side,vout)=>roofed(side>0?rect(u0,W-.1,u1,vout):rect(u0,-vout,u1,-W+.1),[[0,0,13.15],[0,-side,13.15+11]]);
const aisles=[aisle(TU1-.1,TU[0]+.1,1,14.85),aisle(TU1-.1,TU[0]+.1,-1,14.4),aisle(CHOIR_END,TU0+.1,1,14.4),aisle(-14.8,TU0+.1,-1,14.4)];
// Lage aanbouwen naast de torens (plat, 4,8 m).
const annexes=[prism(rect(TU[0]-.1,11.1,24.17,14.26),B,4.8),prism(rect(TU[0]-.1,-14.41,24.17,-10.7),B,4.8)];
// Aanbouw aan de noordoostzijde van het schip: zadeldak dwars op de as (nok 13,15 m).
const neAnnex=roofed(rect(5.97,14.3,14.17,21.07),[[.83,0,13.15-.83*10.07],[-.83,0,13.15+.83*10.07]]);
// Halfronde kapellen met halve kegel: zuidwest van het schip en aan het eind van de zuidwestelijke koorbeuk.
const halfChapel=(c,r,dir,wall,apex)=>{const pts=[];for(let k=0;k<=16;k++){const a=Math.PI*k/16,d=[Math.cos(a),Math.sin(a)];pts.push(dir==='v-'?[c[0]+r*d[0],c[1]-r*d[1]]:[c[0]-r*d[1],c[1]+r*d[0]])}
  return union([prism(pts,B,wall),hull([...ring3(pts,wall-.01),[c[0],c[1],apex]])])};
const chapelS=halfChapel([16.65,-14.3],3.65,'v-',6.3,8.8);
const chapelC=halfChapel([-14.8,-10.45],3.05,'u-',6.8,9.4);
// Apsis: halve cirkel r 6,55 om u -18,2, korte rechte travee tot de koorgevel, halve kegel tot 19,75 m.
const AC=-18.2,AR=6.55;
const apsePts=[[CHOIR_END+.2,AR]];for(let k=0;k<=16;k++){const a=Math.PI/2+Math.PI*k/16;apsePts.push([AC+AR*Math.cos(a),AR*Math.sin(a)])}apsePts.push([CHOIR_END+.2,-AR]);
const apse=union([prism(apsePts,B,13.25),hull([...ring3(apsePts,13.24),[AC,0,19.75],[CHOIR_END+.2,0,19.75]])]);
// Ronde traptorentjes naast de apsis met koperen spits, en een kleiner torentje bij de sacristie.
const turrets=[];
for(const s of [1,-1]){turrets.push(prism(circle([-15.0,s*7.3],1.6,20),B,20.8),cone([-15.0,s*7.3],1.6,1.9,21.1,25.8,20))}
turrets.push(prism(circle([-14.6,14.6],1.2,16),B,12.8),hull([...ring3(circle([-14.6,14.6],1.2,16),12.79),[-14.6,14.6,14.7]]));
// Uitbouw aan de noordoostelijke koorbeuk (plat), sacristie met zadeldak dwars op de as, lage verbinding.
const choirExt=prism(rect(-17.65,7.4,CHOIR_END+.1,14.4),B,9.6);
const sacristy=roofed(rect(-20.15,14.3,-13.4,22.6),[[1,0,10.15+16.8],[-1,0,10.15-16.8]]);
const sacristy2=roofed(rect(-13.5,17.5,-11.2,21.6),[[1,0,11.15+12.3],[-1,0,11.15-12.3]]);
const link=prism(rect(-13.5,14.3,-7.2,20.6),B,3.85);
// Portaal in de zuidwestgevel van het dwarsschip en halfronde uitbouw aan de noordoostgevel.
const portalT=roofed(rect(-3.67,-18.45,2.94,-16.9),[[.62,0,9.35+.62*.37],[-.62,0,9.35-.62*.37]]);
const bayT=prism([[2.56,17.0],[2.56,17.28],[2.51,17.88],[2.06,17.89],[.85,18.56],[-.53,18.83],[-1.71,18.47],[-2.64,17.89],[-3.10,17.87],[-3.19,17.30],[-3.19,17.0]],B,7.05);

let solid=union([nave,frontGable,choir,transept,crossing,drum,cupola,lantern,...drumParts,...towers,porch,...aisles,...annexes,neAnnex,chapelS,chapelC,apse,...turrets,choirExt,sacristy,sacristy2,link,portalT,bayT]);

const cuts=[];
for(const s of [1,-1]){
  // lichtbeuk en zijbeuken van het schip
  for(const u of [10.0,14.4,18.8]){cuts.push(niche([u,s*W],[0,s],1.2,14.0,17.3));if((s<0&&u<12)||(s>0&&u>15))cuts.push(niche([u,s<0?-14.4:14.85],[0,s],1.4,2.5,7.2))}
  // koor: lichtbeuk en zijbeuk
  for(const u of [-10.4,-13.6])cuts.push(niche([u,s*W],[0,s],1.2,14.0,17.3));
  cuts.push(niche([-11.5,s*14.4],[0,s],1.4,2.5,7.2));
  // dwarsschip: drie lancetten en een rond venster in de kopgevels, vensters in de zijmuren
  const ve=s>0?17.25:-17.0;
  for(const u of [-2.5,-.3,1.9])cuts.push(niche([u,ve],[0,s],1.2,s>0?8.4:10.2,15.4));
  cuts.push(rose([-.3,ve],[0,s],1.4,18.1));
  for(const [u,n] of [[TU0,-1],[TU1,1]]){cuts.push(niche([u,s*15.7],[n,0],1.2,3.0,15.0));cuts.push(niche([u,s*11.6],[n,0],1.2,13.9,16.9))}
}
// tamboer: twee vensters per zijde
for(let k=0;k<8;k++){const a=45*k*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]];for(const o of [-1.4,1.4])cuts.push(niche([DC[0]+7.5*n[0]+o*t[0],DC[1]+7.5*n[1]+o*t[1]],n,1.0,23.4,28.8))}
// torens: drie smalle vensters per buitenzijde van de schacht, galmgaten in de ronde bovenbouw
for(const [v0,v1] of TOWERS){
  const c=[(TU[0]+TU[1])/2,(v0+v1)/2],out=c[1]>0?1:-1;
  for(const o of [-1.5,0,1.5]){cuts.push(niche([TU[1],c[1]+o],[1,0],.9,11.5,18.0));cuts.push(niche([c[0]+o,out>0?v1:v0],[0,out],.9,11.5,18.0))}
  for(let k=0;k<4;k++){const a=(45+90*k)*Math.PI/180,n=[Math.cos(a),Math.sin(a)];cuts.push(niche([c[0]+2.6*n[0],c[1]+2.6*n[1]],n,1.0,24.0,27.8))}
}
// voorgevel: roosvenster, drie nissen onder de top, ingang in het portaal
cuts.push(rose([FRONT,.2],[1,0],2.1,13.4,.4));
for(const o of [-1.3,0,1.3])cuts.push(niche([FRONT,.2+o],[1,0],.9,17.6,20.4));
cuts.push(niche([26.6,.2],[1,0],2.4,B,6.6,.6));
// apsis: vijf hoge vensters met ronde vensters eronder
for(const d of [120,150,180,210,240]){const a=d*Math.PI/180,n=[Math.cos(a),Math.sin(a)];cuts.push(niche([AC+AR*n[0],AR*n[1]],n,1.3,6.0,11.2));cuts.push(rose([AC+AR*n[0],AR*n[1]],n,.6,2.9))}
// portaal dwarsschip, aanbouwen en sacristie
cuts.push(niche([-.37,-18.45],[0,-1],2.0,B,5.6,.5));
for(const u of [8.5,11.6])cuts.push(niche([u,21.07],[0,1],1.2,2.5,7.0));
for(const u of [-18.5,-15.0])cuts.push(niche([u,22.6],[0,1],1.1,2.2,5.6));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Voormalige Sint-Lambertuskerk Maastricht',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.3,
  groundSamplePoints:[[27.5,-7.8],[27.5,8.1],[27.4,.2],[18.8,-15.3],[18.8,15.7],[10,21.9],[-.4,-19.3],[-.5,19.6],[-11.5,-15.2],[-25.5,0],[-17,23.4],[-18.5,-11]],
  replacesBuildings:['NL.IMBAG.Pand.0935100000103132'],
  description:'Neoromaans-neobyzantijnse kruiskerk van Van Groenendael (1914-1916) met dubbeltorenfront aan het Koningin Emmaplein, achtkante tamboer met spits toelopende koepel en halfronde apsis; oorsprong onder de koepel op maaiveld voor de ingang, +X langs de as naar de voorgevel (zuidoost).',
  realWorld:{groundNapM:65.25,naveRidgeNapM:88.55,naveEavesNapM:83.3,drumGalleryNapM:95.9,domeTopNapM:110.0,frontTowerTopNapM:104.25,lengthM:51.8,widthTranseptM:34.25},
  sources:['https://nl.wikipedia.org/wiki/Sint-Lambertuskerk_(Maastricht)','https://www.wikidata.org/wiki/Q3816575','https://www.openstreetmap.org/way/276230348','https://commons.wikimedia.org/wiki/Category:Sint-Lambertuskerk_(Maastricht)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000103132','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
