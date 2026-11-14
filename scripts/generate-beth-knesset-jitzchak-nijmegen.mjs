import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Synagoge Beth Knesset Jitzchak, Nonnenstraat 19-21 Nijmegen (1756, rijksmonument 31157), met links het
// schooltje in quasi-oosterse trant (1872). Modelstelsel: X langs de Nonnenstraat (ENE, 18 graden in RD),
// Y van de straatgevel (-Y, ZZW) naar achteren; z = NAP - 18,80 (straat voor de gevels).
// De achterzijde staat op een binnenplaats van NAP +16,6 (AHN) en de Nonnenplaats daalt tot +15,3; het gladdere
// PDOK-terrein ligt langs de achtergevel zelfs op circa +14,5. De voet loopt daarom vlak door tot NAP +13,8 en
// de maaiveldpunten liggen alleen in de straat.
const slug='beth-knesset-jitzchak-nijmegen',Z0=18.8,B=13.8-Z0,O=[187814,429045],axis=[.95106,.30902];
const nap=h=>h-Z0;
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Blinde nis: (px,py) op het gevelvlak, deg = richting van de buitennormaal, spitse top van 50 graden.
const niche=(px,py,deg,w,z0,z1,depth=.35)=>{const r=w/2,s=Math.max(z0+.1,z1-1.2*r),p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,s],[0,z1],[-r,s]])for(const d of [-depth,.3])p.push([d,a,z]);return hull(p).rotate([0,0,deg]).translate([px,py,0])};

// ---------- synagoge (1756): rechthoek met dubbel schilddak (twee evenwijdige schilddaken, kilgoot in het midden) ----------
// Dakvlakken uit de 3D BAG (LoD2.2), z = a u + b v + c in NAP; hellingen 56-59 graden, nokken +31,28, kilgoot +28,46.
const SW=-3.65,SE=11.15,SF=-5.34,SR=4.92,syn=rect(SW,SF,SE,SR);
const hipW=[1.578,0,nap(31.79)],hipE=[-1.577,0,nap(43.56)];
const frontRoof=roofed(syn,[[0,1.516,nap(33.95)],[0,-1.661,nap(28.38)],hipW,hipE]);
const rearRoof=roofed(syn,[[0,1.559,nap(28.53)],[0,-1.587,nap(34.04)],hipW,hipE]);
// Witte kroonlijst rondom op de goot (+25,9..26,2): uitkraging 0,35 m met een onderkant van 45 graden.
// Eén convexe plaat over de hele rechthoek, zodat de lijst rondom zonder naden aansluit.
const EAVE=nap(26.0),cornices=[hull([...rect(SW,SF,SE,SR).map(([x,y])=>[x,y,EAVE-.6]),...rect(SW-.35,SF-.35,SE+.35,SR+.35).flatMap(([x,y])=>[[x,y,EAVE-.25],[x,y,EAVE]])])];
// Classicistische ingangspartij: twee pilasters en een hoofdgestel met opschrift, deur met bovenlicht.
const PC=-1.6;
const pilasters=[-1,1].map(k=>prism(rect(PC+k*1.35-.35,SF-.3,PC+k*1.35+.35,SF+.05),B,nap(23.0)));
const entab=hull([[PC-1.95,SF+.05,nap(23.0)],[PC+1.95,SF+.05,nap(23.0)],[PC-1.95,SF+.05,nap(23.7)],[PC+1.95,SF+.05,nap(23.7)],[PC-1.95,SF-.45,nap(23.55)],[PC+1.95,SF-.45,nap(23.55)],[PC-1.95,SF-.45,nap(23.7)],[PC+1.95,SF-.45,nap(23.7)]]);

// ---------- tussenlid met deur 19 (plat dak +22,97, gevel met segmentboog) ----------
const BW=-5.45,bay=prism(rect(BW,-5.3,SW+.05,3.25),B,nap(22.97));
const bayArch=hull([...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8,r=(SW-BW)/2;return [BW+r-r*Math.cos(a),0,nap(23.0)+.6*Math.sin(a)]}).flatMap(([x,,z])=>[[x,-5.3,z],[x,-4.8,z]]),[BW,-5.3,B],[SW,-5.3,B],[BW,-4.8,B],[SW,-4.8,B]]);

// ---------- schooltje (1872) in een eigen stelsel langs de straatgevel ----------
// s langs de voorgevel vanaf de westhoek (RD-BAG), t naar achteren; de westgevel aan de Nonnenplaats
// loopt 12 graden scheef. Zadeldak met de nok haaks op de straat (+27,6 m), achter afgewolfd, voor een
// geschulpte topgevel met zeven ronde lobben tussen hoekpilasters.
const P0=[-13.71,-4.89],TH=Math.atan2(-.38,8.41),e=[Math.cos(TH),Math.sin(TH)],n=[-e[1],e[0]];
const loc=([u,v])=>{const d=[u-P0[0],v-P0[1]];return [d[0]*e[0]+d[1]*e[1],d[0]*n[0]+d[1]*n[1]]};
const L=8.42,REAR=8.49,WR=1.80,SR_=L/2,RIDGE=nap(27.6),SLOPE=1.06,EAVE_S=RIDGE-SLOPE*SR_;
const school=roofed([[0,0],[L,0],[L,REAR],[WR,REAR]],[[SLOPE,0,RIDGE-SLOPE*SR_],[-SLOPE,0,RIDGE+SLOPE*SR_],[0,-SLOPE,EAVE_S+SLOPE*REAR]]);
// Lage aanbouw achter de westhoek, plat dak +21,7.
const annex=prism([[-11.6,3.2],[-9.45,3.4],[-9.43,4.81],[-9.99,4.92],[-11.11,5.09],[-11.22,4.68]].map(loc),B,nap(21.7));
// Schoorsteen op het westelijke dakvlak bij de afwolving (foto Nonnenplaats).
const chimney=prism(rect(2.0,5.0,2.9,5.9),B+1,nap(28.2));
// Topgevel: per lob een kolom met halfronde top (r 0,6 m), toppen 0,9 m boven het dakvlak; de hoeklobben
// staan op de grijze hoekpilasters die 0,15 m verder uitsteken.
const FT=-.15,lobe=(c,top,t0)=>{const p=[];for(let k=0;k<=8;k++){const a=Math.PI*k/8;for(const t of [t0,.5])p.push([c+.6*Math.cos(a),t,top-.6+.6*Math.sin(a)])}for(const t of [t0,.5])p.push([c-.6,t,B],[c+.6,t,B]);return hull(p)};
const lobes=[];for(let k=0;k<7;k++){const c=.6+k*(L-1.2)/6,roof=RIDGE-SLOPE*Math.abs(c-SR_);lobes.push(lobe(c,roof+.9,k===0||k===6?FT-.15:FT))}
let schoolSolid=union([school,annex,chimney,...lobes]);
const schoolCuts=[];
// Twee paren rondboogvensters (met grijze hoefijzerbogen) en het klaverbladvenster in de top.
for(const c of [SR_-1.65,SR_+1.65])for(const k of [-1,1])schoolCuts.push(niche(c+k*.6,FT,-90,.95,1.4,4.3));
schoolCuts.push(niche(SR_,FT,-90,1.0,6.0,7.2));
// Westgevel aan de Nonnenplaats: blinde rondboogdeur en kelderraam in de gepleisterde onderbouw.
const wn=Math.atan2(2.05,-9.67)*180/Math.PI,onW=t=>[2.05*t/9.67,t];
schoolCuts.push(niche(...onW(6.0),wn,1.1,-2.4,0),niche(...onW(3.5),wn,1.0,-1.0,0));
schoolSolid=schoolSolid.subtract(union(schoolCuts)).rotate([0,0,TH*180/Math.PI]).translate([P0[0],P0[1],0]);

let solid=union([frontRoof,rearRoof,...cornices,...pilasters,entab,bay,bayArch,schoolSolid]);
const cuts=[
  // straatgevel synagoge: deur met bovenlicht, halfrond venster boven het hoofdgestel, drie hoge rondboogvensters
  niche(PC,SF,-90,1.8,0,4.0),niche(PC,SF,-90,1.6,nap(23.8),nap(24.9)),
  ...[2.5,5.6,8.75].map(u=>niche(u,SF,-90,2.2,3.1,6.2)),
  // tussenlid: deur 19 met rond bovenlicht
  niche((BW+SW)/2,-5.3,-90,1.1,0,3.4),
  // oostgevel: twee rondboogvensters
  ...[-2.3,1.9].map(v=>niche(SE,v,0,1.9,3.1,6.2)),
  // achtergevel: drie hoge vensters, klein rondboogvenster boven een rechthoekig venster, vier kelderramen
  ...[9.0,6.0,3.0].map(u=>niche(u,SR,90,2.0,3.1,6.2)),niche(.3,SR,90,1.0,4.9,6.2),niche(.3,SR,90,1.0,1.0,3.9),
  ...[9.5,7.2,4.6,2.0].map(u=>niche(u,SR,90,.9,-1.9,-.9)),
];
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
const gp=[-12,-9,-6,-3,0,3,6,9,10.8].map(u=>[u,-6.05]);
await writeLandmark({slug,base:B,nodes:[['building:synagoge',solid]],catalog:{name:'Beth Knesset Jitzchak Nijmegen',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0268100000045637','NL.IMBAG.Pand.0268100000045529'],description:'Synagoge uit 1756 met dubbel schilddak, kroonlijst, classicistische ingangspartij en hoge rondboogvensters, met links het tussenlid met deur 19 en het schooltje uit 1872 met geschulpte topgevel; X langs de Nonnenstraat, voorgevel naar -Y, voet tot NAP +13,8 omdat het terrein achter en aan de Nonnenplaats 2,2 tot 4,3 m lager ligt dan de straat.',realWorld:{streetNapM:18.8,courtyardNapM:16.6,synagogueRidgeNapM:31.28,synagogueValleyNapM:28.46,synagogueEaveNapM:26.0,schoolRidgeNapM:27.6,schoolGableTopNapM:28.5,schoolEaveNapM:23.1,bayRoofNapM:22.97,annexRoofNapM:21.7,footprintM:[14.8,10.3]},sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/31157','https://nl.wikipedia.org/wiki/Synagoge_(Nijmegen)','https://www.openstreetmap.org/way/280744316','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0268100000045637','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0268100000045529','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://commons.wikimedia.org/wiki/Category:Synagogue,_Nijmegen']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),cnt=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<cnt;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
