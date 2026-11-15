// Oude Minderbroederskerk (Eerste Franciscanerkerk), Sint Pieterstraat, Maastricht.
// Mergelstenen kloosterkerk in Maasgotiek (begonnen omstreeks 1300, koor 1300-1310), sinds 1996 studiezaal van het
// Regionaal Historisch Centrum Limburg. Torenloze basiliek: driebeukig schip van zes traveeën, in het verlengde van de
// noordbeuk de voormalige sacristie en van de zuidbeuk de Sterre-der-Zeekapel (samen acht traveeën aan de buitenkant),
// koor van vier traveeën met een vijfzijdige sluiting (5/10), één leien zadeldak over schip en koor, lessenaarsdaken op de
// zijbeuken, luchtbogen met gezadelde pinakels en kleine dakkapellen met spits. Aan de noordkant diepe steunberen tot op
// straat; aan de zuidkant staan de pijlers op het zijbeukdak (de kruisgang ligt ertegenaan).
// Bouwstelsel (u, v): u langs de nok naar het koor (3,7 graden linksom van RD-oost, vlakfit op het AHN-DSM), v naar het
// noorden; (0, 0) op RD 176510,81 / 317390,78 (westgevel, onder de nok). Hoogtes boven maaiveld NAP +47,6 m (AHN-DTM
// Achter de Minderbroeders); de onderkant ligt op -1,4 m, omdat het koor aan de zuidkant in een circa 1 m lagere binnenhof staat.
// Contour uit de BAG (koorsluiting past op een halve tienhoek met straal 5,58 m), nok, goten,
// dakhellingen en luchtbogen uit AHN dsm_05m en de 3D BAG (LoD2.2), vensters en pinakels uit Commons-foto's.
import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='oude-minderbroederskerk-maastricht',B=-1.4,G=47.6;
const TH=3.7*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)],EY=[-Math.sin(TH),Math.cos(TH)],P0=[176510.81,317390.78],U0=29.3;
const O=[+(P0[0]+U0*EX[0]).toFixed(2),+(P0[1]+U0*EX[1]).toFixed(2)];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// blinde spitsboognis: c op het geveloppervlak, n buitennormaal, van z0 tot de top z1
const niche=([cu,cv],[nu,nv],w,z0,z1,depth=.35)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const r=w/2,t=[-nv,nu],p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[-r,z1-1.2*r],[0,z1]])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// steunbeer met afzaat onder 45 graden: p uit de muur, top h tegen de muur
const buttress=([cu,cv],[nu,nv],w,p,h)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const r=w/2,t=[-nv,nu],q=[];for(const a of [-r,r]){const s=[cu+a*t[0],cv+a*t[1]];q.push([s[0]-.3*nu,s[1]-.3*nv,B],[s[0]-.3*nu,s[1]-.3*nv,h],[s[0]+p*nu,s[1]+p*nv,B],[s[0]+p*nu,s[1]+p*nv,h-p])}return hull(q)};
// blok u0..u1 x v0..v1 van z0 tot z1 met een zadelkapje (nok langs v) tot z1+cap
const capped=(u0,u1,v0,v1,z0,z1,cap)=>union([prism(rect(u0,v0,u1,v1),z0,z1),hull([[u0,v0,z1],[u1,v0,z1],[u0,v1,z1],[u1,v1,z1],[(u0+u1)/2,v0,z1+cap],[(u0+u1)/2,v1,z1+cap]])]);

// Hoofdbeuk en koor: muren op v = ±5,6, nok 26,4 m (NAP +74,0), dakhelling 1,56 (57 graden), goot met loopgoot op 18,4 m.
// Koorsluiting 5/10: middelpunt u = 52,95, straal 5,58 m, oostpunt u = 58,26; elk sluitingsvlak een eigen dakvlak.
const K=1.56,RIDGE=26.4,EAVE=18.4,W=5.6,UC=52.95,R=5.58;
const apse=[-90,-54,-18,18,54,90].map(a=>[UC+R*Math.cos(a*Math.PI/180),R*Math.sin(a*Math.PI/180)]);
const vesselPoly=[[0.4,-W],[UC,-W],...apse.slice(1,5),[UC,W],[0.4,W]];
const roofPlanes=[[0,-K,RIDGE],[0,K,RIDGE],...[-72,-36,0,36,72].map(f=>{const c=Math.cos(f*Math.PI/180),s=Math.sin(f*Math.PI/180);return [-K*c,-K*s,RIDGE+K*c*UC]})];
const vessel=union([prism(vesselPoly,B,EAVE),roofed(vesselPoly,roofPlanes)]);

// Zijbeuken met lessenaarsdak van 11,8 m tegen de hoofdbeuk, helling 0,45 (24 graden); noordbeuk tot u = 45,5
// (inclusief sacristie), zuidbeuk tot u = 45,6 (inclusief Mariakapel), beide muren licht scheef zoals in de BAG.
const wN=u=>10.55+.4*(u-.4)/45.1,wS=u=>-11.95-.4*(u-1.9)/43.7;
const aisleN=roofed([[0.4,W-.2],[45.5,W-.2],[45.5,wN(45.5)],[0.4,wN(0.4)]],[[0,-.45,11.8+.45*W]]);
const aisleS=roofed([[0.4,-W+.2],[0.4,-10.3],[1.9,-10.3],[1.9,wS(1.9)],[45.6,wS(45.6)],[45.6,-W+.2]],[[0,.45,11.8+.45*W]]);

// Westgevel: onderbouw tot 6,5 m 0,3 m voor de gevel met een afzaat, hoeksteunberen van de hoofdbeuk tot 17,5 m,
// pinakel op de geveltop tot 27,4 m (DSM).
const westBase=hull([[0.1,-10.3,B],[0.1,wN(0.4),B],[0.1,-10.3,6.2],[0.1,wN(0.4),6.2],[0.4,-10.3,6.5],[0.4,wN(0.4),6.5],[0.4,-10.3,B],[0.4,wN(0.4),B]]);
const westButtresses=[-1,1].map(s=>buttress([0.4,s*W],[-1,0],1.0,.6,18.1));
const gablePin=capped(0.4,1.3,-.45,.45,20,26.9,.5);

// Steunberen en luchtbogen op u = 2,4 + 5,31 k (BAG-tanden aan de noordkant, pieken in het DSM aan beide kanten).
const parts=[];const STEP=5.31,BU=[...Array(9)].map((_,k)=>2.4+STEP*k);
for(const u of BU){
  const a=u-.5,b=u+.5,n=wN(u),s=wS(u);
  // noord: buitenbeer tot 1,45 m uit de muur (plint tot 4 m), pinakel tot 13,0; pijler op het zijbeukdak tot 15,1
  parts.push(hull([[a,n-.3,B],[b,n-.3,B],[a,n+1.45,B],[b,n+1.45,B],[a,n+1.45,4],[b,n+1.45,4],[a,n+1.2,4.25],[b,n+1.2,4.25],[a,n-.3,4.25],[b,n-.3,4.25]]));
  parts.push(capped(a,b,n-.3,n+1.2,B,12.4,.6),capped(a,b,n-1.35,n+.15,9,14.4,.7));
  // zuid: pijler en buitenpinakel staan op het zijbeukdak, gelijk met de muur
  parts.push(capped(a,b,-11.3,-9.9,8.5,14.4,.7),capped(a,b,s,-11.2,8.2,12.4,.6));
  // luchtbogen: schijf van 0,9 m met een doorgang eronder (onderkant 47 graden, dus printbaar)
  const fly=(v0,v1)=>{const sg=Math.sign(v1),zLow=14.9-1.08*Math.abs(v1-v0),a0=v0-.15*sg,a1=v1+.15*sg,fin=hull([[u-.45,a0,9],[u+.45,a0,9],[u-.45,a1,9],[u+.45,a1,9],[u-.45,a0,16.1],[u+.45,a0,16.1],[u-.45,a1,14.2],[u+.45,a1,14.2]]);
    const hole=hull([[u-.6,v0-.05*sg,8.5],[u+.6,v0-.05*sg,8.5],[u-.6,v1+.05*sg,8.5],[u+.6,v1+.05*sg,8.5],[u-.6,v1+.05*sg,zLow],[u+.6,v1+.05*sg,zLow],[u-.6,v0-.05*sg,14.9],[u+.6,v0-.05*sg,14.9]]);return fin.subtract(hole)};
  parts.push(fly(W,n-1.35),fly(-W,-9.9));
}
// plint langs de noordbeuk
parts.push(hull([[0.4,wN(0.4)-.3,B],[45.5,wN(45.5)-.3,B],[0.4,wN(0.4)+.3,B],[45.5,wN(45.5)+.3,B],[0.4,wN(0.4)+.3,1.5],[45.5,wN(45.5)+.3,1.5],[0.4,wN(0.4),1.8],[45.5,wN(45.5),1.8],[0.4,wN(0.4)-.3,1.8],[45.5,wN(45.5)-.3,1.8]]));

// Koorsteunberen: midden en einde van de rechte koortraveeën (u = 49,3 en 52,95) en op de hoeken van de sluiting.
for(const sg of [-1,1])for(const u of [49.3,UC])parts.push(buttress([u,sg*W],[0,sg],.95,1.4,16.6));
for(const a of [-54,-18,18,54]){const r=a*Math.PI/180;parts.push(buttress([UC+R*Math.cos(r),R*Math.sin(r)],[Math.cos(r),Math.sin(r)],.95,1.4,16.6))}

// Dakkapellen met spits (Commons-foto's, luchtfoto): vier per dakschild.
const DORM=[9.2,20.2,31.2,41.4];
for(const u of DORM)for(const sg of [-1,1]){const v1=sg*4.5,v0=sg*2.6;parts.push(prism(rect(u-.5,Math.min(v0,v1),u+.5,Math.max(v0,v1)),18,20.6),hull([[u-.5,v0,20.6],[u+.5,v0,20.6],[u-.5,v1,20.6],[u+.5,v1,20.6],[u,sg*4.0,21.6]]))}

let solid=union([vessel,aisleN,aisleS,westBase,...westButtresses,gablePin,...parts]);

// Vensters als blinde nissen.
const cuts=[];
for(let k=0;k<8;k++){const u=2.4+STEP*(k+.5);
  cuts.push(niche([u,wN(u)],[0,1],2.4,2.3,8.4),niche([u,wS(u)],[0,-1],2.4,3.2,8.2)); // zijbeuken
  cuts.push(niche([u,W],[0,1],1.8,12.1,16.3),niche([u,-W],[0,-1],1.8,12.1,16.3)); // lichtbeuk boven de zijbeukdaken
}
cuts.push(niche([0.4,0],[-1,0],4.6,7.2,17.4,.4),niche([0.1,0],[-1,0],1.7,-.3,3.4,.5),niche([0.4,0],[-1,0],2.0,19.8,24.2)); // westgevel
for(const u of [47.3,51.1])for(const sg of [-1,1])cuts.push(niche([u,sg*W],[0,sg],1.8,4.2,16.2));
for(const f of [-72,-36,0,36,72]){const r=f*Math.PI/180,d=R*Math.cos(18*Math.PI/180);cuts.push(niche([UC+d*Math.cos(r),d*Math.sin(r)],[Math.cos(r),Math.sin(r)],1.8,4.2,16.2))}
solid=solid.subtract(union(cuts)).translate([-U0,0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
const S=(u,v)=>[+(u-U0).toFixed(2),+v.toFixed(2)];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Oude Minderbroederskerk Maastricht',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.3,
  groundSamplePoints:[S(-0.6,-8),S(-0.6,0),S(-0.6,8),S(5,12.9),S(18.4,12.9),S(31.7,12.9),S(44,12.9),S(59,0),S(6.5,-12.9),S(14,-12.9)],
  replacesBuildings:['NL.IMBAG.Pand.0935100000020868'],
  description:'Gotische franciscanenkerk zonder toren (omstreeks 1300, nu studiezaal RHCL) met lichtbeuk, luchtbogen en vijfzijdig koor; oorsprong midden op de as op maaiveld, +X langs de nok naar het koor (oost).',
  realWorld:{groundNapM:G,ridgeNapM:74.0,eavesNapM:66.0,aisleRoofTopNapM:59.4,aisleEavesNapM:57.0,flyerPierTopNapM:62.7,gablePinnacleNapM:75.0,lengthM:58.3,widthM:24.3},
  sources:['https://nl.wikipedia.org/wiki/Oude_Minderbroedersklooster_(Maastricht)','https://commons.wikimedia.org/wiki/Category:Eerste_Franciscanerkerk_(Maastricht)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000020868','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
