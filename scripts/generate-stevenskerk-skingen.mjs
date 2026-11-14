import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Stevenskerk Skingen (Schingen, geen monument): bakstenen zaalkerk uit 1877 van F. Foppes Brouwer op de terp, met een
// vijfzijdige oostsluiting (halve tienhoek) onder een schild, lisenen op de hoeken, een topgevel aan de westzijde en een
// half uitgebouwde westtoren met drie geledingen, een kroonlijst en een ingesnoerde achtkante spits. Eén BAG-pand
// 0083100000005786 (kerk en toren).
// Stelsel: u oost langs de nok (RD 11,7° vanaf oost, uit de BAG-langsgevels en de nok in het AHN-DSM), v noord;
// u = 0 / v = 0 op RD 170419,09 / 579544,56 (as van het schip); z boven maaiveld NAP +1,5 m (AHN-DTM 1,4..1,7 langs
// de gevels, terptop).
const slug='stevenskerk-skingen',B=-.5,NAP=1.5,O=[170419.09,579544.56],axis=[.979223,.202787];
const nap=z=>z-NAP;
const roofed=(poly,planes,z=40,s=null)=>{s=s??prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak boven een gevel met uitwendige normaal n op afstand d (n·p = d), goot op hoogte E, helling s: z = E + s (d - n·p).
const face=([nx,ny],d,E,s)=>[-s*nx,-s*ny,E+s*d];
const deg=Math.PI/180,unit=a=>[Math.cos(a*deg),Math.sin(a*deg)];

// Schip (BAG): westgevel u -8,45, zuid- en noordgevel v ∓4,28, oostkant op u 5,7. Dak (AHN-DSM en 3D BAG LoD2.2):
// 40° (0,84 per m) aan beide kanten, nok NAP +12,09 m (3D BAG 12,08), goot NAP +8,5 (3D BAG 8,41..8,55 op de overstek).
const UW=-8.45,A=4.28,S=.839,E=nap(8.5),ZR=E+S*A;
// Oostsluiting: halve tienhoek (vijf zijden; BAG-zijden onder 18, 54, 90, 126 en 162°) om u 5,7 met straal 4,28, zodat de
// eerste en laatste hoek in de langsgevels liggen; apothema 4,07 (oostzijde u 9,77 zoals de BAG). Schild van vijf vlakken
// met dezelfde helling (3D BAG 38,5..40°).
const UC=5.7,R=A,AP=R*Math.cos(18*deg),FA=[-72,-36,0,36,72];
const corner=a=>[UC+R*Math.cos(a*deg),R*Math.sin(a*deg)];
const CO=[-90,-54,-18,18,54,90].map(corner);
const FAC=FA.map(a=>{const n=unit(a);return [n,n[0]*UC+AP]});
const naveFoot=[[UW,-A],...CO,[UW,A]];
const nave=roofed(naveFoot,[face([0,-1],A,E,S),face([0,1],A,E,S),...FAC.map(([n,d])=>face(n,d,E,S))]);

// Westgevel van het schip (foto van het westen): topgevel met een afgedekte rand 0,3 m boven het dak en 0,4 m dik, en
// hoekschouders die 0,7 m boven de goot uitkomen.
const gableEdge=(()=>{const pts=[],t=.3/S;for(const u of [UW,UW+.4])for(const [v,z] of [[-A,B],[-A,E+.3],[-t,ZR],[t,ZR],[A,E+.3],[A,B]])pts.push([u,v,z]);return hull(pts)})();
const shoulders=[-1,1].map(s=>prism(rect(UW-.2,s>0?A-.6:-A-.2,UW+.5,s>0?A+.2:-A+.6),B,E+.7));

// Lisenen (BAG-hoekjes van 0,2..0,3 m, foto's): 0,6 m breed en 0,2 m voor de gevel, op de hoeken van het schip, op elke
// hoek van de sluiting en op u -5,6 in beide langsgevels (westelijk van de vensters).
const lisene=(c,n,z1=E-.1,w=.6,o=.2)=>{const t=[-n[1],n[0]],pts=[];for(const s of [-w/2,w/2])for(const d of [-.3,o])for(const z of [B,z1])pts.push([c[0]+t[0]*s+n[0]*d,c[1]+t[1]*s+n[1]*d,z]);return hull(pts)};
const lisenes=[];
for(const s of [-1,1]){const n=[0,s];lisenes.push(lisene([UW+.3,s*A],n),lisene([-5.6,s*A],n),lisene([UC-.3,s*A],n))}
for(const a of [-54,-18,18,54]){const [u,v]=corner(a);lisenes.push(lisene([u,v],unit(a)))}
lisenes.push(...[-1,1].map(s=>lisene([UW,s*(A-.3)],[-1,0])));

// Bakgoten (foto's: witte goot op klossen, circa 0,3 m uit de gevel): kraag van 47° langs elke goot.
const gutter=(P,Q,n,E,e0=.3,e1=.3)=>{const d=[Q[0]-P[0],Q[1]-P[1]],L=Math.hypot(...d),t=[d[0]/L,d[1]/L],pts=[];
  for(const [e,p] of [[-e0,P],[e1,Q]]){const b=[p[0]+t[0]*e,p[1]+t[1]*e];for(const [dn,z] of [[-.3,E-.85],[.3,E-.2],[.3,E+.1],[-.3,E+.1]])pts.push([b[0]+n[0]*dn,b[1]+n[1]*dn,z])}
  return hull(pts)};
const gutters=[gutter([UW-.2,-A],CO[0],[0,-1],E,0),gutter([UW-.2,A],CO[5],[0,1],E,0)];
for(let k=0;k<5;k++)gutters.push(gutter(CO[k],CO[k+1],FAC[k][0],E));
// Lijst op de westgevel op gootniveau (foto van het westen): kraag van 45°, 0,25 m uit de gevel.
const westCornice=hull([[UW,-A,E-.95],[UW,A,E-.95],[UW-.25,-A,E-.7],[UW-.25,A,E-.7],[UW-.25,-A,E-.45],[UW-.25,A,E-.45],[UW+.1,-A,E-.45],[UW+.1,A,E-.45]]);

// Toren (BAG, AHN-DSM): 3,6 × 3,6 m, u -10,0..-6,4, v -1,8..1,8, half voor de westgevel. Geledingen (foto's van het
// westen en zuiden, geschaald op de goot en de kroonlijst): lijst op NAP +8,0, lijst op +13,4, kroonlijst NAP +16,6..17,15
// (DSM-plateau 17,1) 0,45 m uitstekend. Onderste geleding met hoeklisenen.
const TW=-10.0,TE=-6.4,TH=1.8,TU=(TW+TE)/2,T1=nap(8.0),T2=nap(13.4),TC=nap(16.6),TT=nap(17.15);
const tower=prism(rect(TW,-TH,TE,TH),B,TT);
const band=(z,o=.2)=>hull([...rect(TW-o,-TH-o,TE+o,TH+o).flatMap(([u,v])=>[[u,v,z-.15],[u,v,z+.1]]),...rect(TW,-TH,TE,TH).map(([u,v])=>[u,v,z-.15-o])]);
const bands=[band(T1,.25),band(T2,.2)];
const cornice=hull([...rect(TW-.45,-TH-.45,TE+.45,TH+.45).flatMap(([u,v])=>[[u,v,TC+.45],[u,v,TT]]),...rect(TW,-TH,TE,TH).map(([u,v])=>[u,v,TC])]);
const towerLisenes=[];for(const [u,su] of [[TW,1],[TE,-1]])for(const sv of [-1,1]){const v=sv*TH;towerLisenes.push(prism(rect(Math.min(u-su*.15,u+su*.5),Math.min(v+sv*.15,v-sv*.5),Math.max(u-su*.15,u+su*.5),Math.max(v+sv*.15,v-sv*.5)),B,T1-.1))}
// Ingesnoerde spits (foto's; AHN-DSM: 17,8 op 1,4 m en 18,4..18,9 op 1 m van het hart, top 26,3 in één pixel): vierkante
// voet op de kroonlijst die in 0,75 m insnoert tot een achtkant met apothema 0,95 m, daarboven een achtkante naald tot
// NAP +26,2; bol, haan en kruis weggelaten.
const SA=.95,SR=SA/Math.cos(22.5*deg),SB=nap(17.9),STOP=nap(26.2);
const oct=z=>Array.from({length:8},(_,k)=>{const a=(22.5+45*k)*deg;return [TU+SR*Math.cos(a),SR*Math.sin(a),z]});
const spireFoot=hull([...rect(TW-.15,-TH-.15,TE+.15,TH+.15).map(([u,v])=>[u,v,TT-.05]),...oct(SB)]);
const needle=hull([...oct(SB-.05),[TU,0,STOP]]);

let solid=union([nave,gableEdge,...shoulders,...lisenes,...gutters,westCornice,tower,...bands,cornice,...towerLisenes,spireFoot,needle]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 in NAP. Spitse top (50°) of rechte bovenkant met
// een plafond van 45° naar binnen, zodat elke nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35,pointed=true)=>{z0=nap(z0);z1=nap(z1);const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.4,0,depth]){const prof=pointed?[[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]]:[[-r,z0],[r,z0],[r,z1-Math.max(0,dd)],[-r,z1-Math.max(0,dd)]];
    for(const [s,z] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z])}return hull(pts)};
const W_=[-1,0],N_=[0,1],S_=[0,-1],cuts=[];
// Langsgevels (foto's van het zuiden, zuidwesten en zuidoosten; noordzijde gelijk genomen): westelijk een blinde
// spitsboognis tussen de hoeklisene en de lisene, dan drie spitsboogvensters.
for(const n of [S_,N_]){const v=n[1]*A;cuts.push(niche([-7.1,v],n,1.2,3.4,7.1));for(const u of [-1.5,1.5,4.4])cuts.push(niche([u,v],n,1.2,3.7,7.3))}
// Sluiting: grote vensters in de eerste en laatste zijde, hoge blinde spitsboognissen in de drie andere (foto's).
FAC.forEach(([n],k)=>{const c=[UC+n[0]*AP,n[1]*AP];cuts.push(k===0||k===4?niche(c,n,1.6,3.6,7.6):niche(c,n,1.6,3.4,7.5))});
// Westgevel van het schip naast de toren: een venster aan elke kant.
for(const v of [-3.05,3.05])cuts.push(niche([UW,v],W_,1.0,3.4,6.6));
// Toren (foto's): westdeur met bovenlicht, daarboven in de middelste geleding een venster en de wijzerplaat (ook zuid en
// noord) en een rondboogvormig galmgat in elke zijde van de bovenste geleding.
cuts.push(niche([TW,0],W_,1.5,1.5,4.9,.45),niche([TW,0],W_,1.1,8.4,10.5));
for(const [c,n] of [[[TW,0],W_],[[TU,-TH],S_],[[TU,TH],N_]])cuts.push(niche(c,n,1.0,11.5,12.5,.2,false));
for(const [c,n] of [[[TW,0],W_],[[TE,0],[1,0]],[[TU,-TH],S_],[[TU,TH],N_]])cuts.push(niche(c,n,1.0,13.85,15.95,.4));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,7..0,8 m buiten de gevels langs beide langsgevels, de sluiting en de toren (terptop NAP 1,4..1,7).
const gp=[[-6,-5],[-1,-5],[4,-5],[-6,5],[-1,5],[4,5],[10.5,0],[UC+4.9*Math.cos(54*deg),-4.9*Math.sin(54*deg)],[UC+4.9*Math.cos(54*deg),4.9*Math.sin(54*deg)],[-10.75,0],[-9.2,-3],[-9.2,3]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Stevenskerk Skingen',origin:O,xAxis:axis,groundOffsetMetres:-.4,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0083100000005786'],description:'Bakstenen zaalkerk uit 1877 op de terp onder een zadeldak van 40° met een vijfzijdige oostsluiting onder een schild, lisenen, bakgoten, spitsboogvensters en blinde nissen, een westgevel met afgedekte topgevel en een half uitgebouwde westtoren met drie geledingen (deur, venster, wijzerplaten, galmgaten), kroonlijst en een ingesnoerde achtkante spits; oorsprong op de as van het schip, X-as oost langs de nok.',realWorld:{groundNapM:NAP,naveRidgeNapM:+(ZR+NAP).toFixed(2),naveEaveNapM:8.5,naveRoofPitchDeg:40,towerCorniceNapM:17.15,spireTopNapM:26.2,naveM:[+(UC+AP-UW).toFixed(2),2*A],towerM:[TE-TW,2*TH],built:1877,architect:'F. Foppes Brouwer'},sources:['https://reliwiki.nl/index.php/Skingen,_Buorren_29_-_Stevenskerk','https://commons.wikimedia.org/wiki/Category:Stevenstsjerke,_Skingen','https://www.openstreetmap.org/way/302099578','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0083100000005786','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
