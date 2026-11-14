import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde Kerk Noordhorn, Torenpad 1 (gemeente Westerkwartier), rijksmonument 41089. Eenbeukige kerk uit de 13e eeuw met
// rechte koorsluiting op een enigszins verhoogd kerkhof: bakstenen zaal onder een steil zadeldak met pannen, aan de oostkant
// een topgevel met twee rondboogvensters en drie (wit gepleisterde) spaarvelden, hoeklisenen; in de noordgevel lisenen en
// smalle rondboogvensters, in de zuidgevel grotere rondboogvensters. Aan de westkant een forse onversneden toren (1765) met
// een ingesnoerde spits: een lage vierzijdige voet die overgaat in een hoge achtkante naald.
// Stelsel: u langs de nok naar het oosten (RD +4,68° vanaf oost, uit de BAG-langsgevels), v haaks naar het noorden;
// (u, v) = (0, 0) op RD 222297,77 / 586519,35 (BAG: zuidwesthoek van de zaal tegen de toren). De oorsprong van het model
// ligt midden in de zaal op (u, v) = (12,4, 4,92); z boven NAP +5,30 (AHN-DTM rondom de kerk 5,3..5,4).
const slug='hervormde-kerk-noordhorn',B=-.3,G=5.3,U0=12.4,V0=4.92,P0=[222297.77,586519.35],ANG=4.68*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const O=[+(P0[0]+U0*axis[0]-V0*axis[1]).toFixed(3),+(P0[1]+U0*axis[1]+V0*axis[0]).toFixed(3)];
const roofed=(poly,planes,z=60)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-G;

// Zaal (BAG): u -1,2 .. 26,0 (de westmuur ligt achter de toren, BAG-hoek noordwest op u -1,25), v 0 .. 9,84. Goot NAP +10,95
// (AHN-DSM 10,9..11,1 aan de muur, 3D BAG 10,95), nok NAP +17,2 op v 4,92 (AHN 16,9..17,2, 3D BAG 17,22), helling 51,8°
// (3D BAG 51,3 en 51,9°). Rechte topgevel aan de oostkant (AHN: volle nokhoogte tot u 25,5).
const UW=-1.2,UE=26.0,W=9.84,VC=W/2,E=nap(10.95),R=nap(17.2),S=(R-E)/VC;
const nave=roofed(rect(UW,0,UE,W),[[0,S,E],[0,-S,E+S*W]]);

// Goot langs beide langsgevels: kraag van 45° tot 0,3 m buiten de muur (witte bakgoot op de foto's).
const gut=(u0,u1,v,nv)=>{const p=[];for(const u of [u0,u1])for(const [d,z] of [[-.3,E-.8],[.3,E-.2],[.3,E+.1],[-.3,E+.1]])p.push([u,v+nv*d,z]);return hull(p)};
const gutters=[gut(UW,UE+.3,0,-1),gut(UW,UE+.3,W,1)];
// Hoeklisenen aan de oostgevel (0,9 m breed, 0,3 m vooruit op beide gevels, tot onder de goot) en lisenen in de noordgevel
// tussen de vensters (foto's vanuit het noordoosten).
const pil=[];
for(const [v0,v1] of [[-.3,.6],[W-.6,W+.3]])pil.push(prism(rect(UE-.6,v0,UE+.3,v1),B,E-.3));
for(const u of [6.5,13,19.5])pil.push(prism(rect(u-.45,W-.05,u+.45,W+.25),B,E-.3));

// Toren (BAG u -7,08, v 1,38 .. 8,06; AHN: oostgevel boven het dak op u -0,45, dus 6,63 bij 6,68 m). Muren tot de goot op
// NAP +24,2 (AHN 24,4..25,2 op de voet vlak achter de goot). Kroonlijst als kraag van 45°, 0,2 m uit. Ingesnoerde spits: een
// vierzijdige voet van de goot tot NAP +26,3 (AHN 25,2..26,0 op 1..1,5 m binnen de gevels; foto 1939: voet ~2 m hoog), daar
// overgaand in een achtkant met apothema 1,65 m (foto: naald half zo breed als de toren; AHN ~1,6 m). De naald loopt tot
// NAP +42,3 (AHN-DSM 42,3 in het midden; het kruis met windvaan reikt tot circa +44).
const TU0=-7.08,TU1=-.45,TV0=1.38,TV1=8.06,TUC=(TU0+TU1)/2,TVC=(TV0+TV1)/2,TE=nap(24.2),NB=nap(26.3),AP=1.65;
const tower=prism(rect(TU0,TV0,TU1,TV1),B,TE-.2);
const tcorn=hull([...rect(TU0,TV0,TU1,TV1).map(([x,y])=>[x,y,TE-.45]),...rect(TU0-.2,TV0-.2,TU1+.2,TV1+.2).flatMap(([x,y])=>[[x,y,TE-.25],[x,y,TE]])]);
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4,rr=r/Math.cos(Math.PI/8);return [TUC+rr*Math.cos(a),TVC+rr*Math.sin(a),z]});
const foot=hull([...rect(TU0-.2,TV0-.2,TU1+.2,TV1+.2).map(([x,y])=>[x,y,TE-.01]),...oct(AP,NB)]);
const needle=hull([...oct(AP,NB-.05),[TUC,TVC,nap(42.3)]]);

let solid=union([nave,...gutters,...pil,tower,tcorn,foot,needle]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP; rondboog als spitse top (50°); een vlak
// afgesloten veld (spaarveld) met een bovenkant onder 50° naar binnen, zodat de nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const dd of [-.4,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const win=(c,n,w,z0,z1,depth=.3)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const [dd,zt] of [[-.4,z1+.48],[depth,z1-1.2*depth]])for(const [s,z] of [[-r,z0],[r,z0],[r,zt],[-r,zt]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const N_=[0,1],S_=[0,-1],E_=[1,0],W_=[-1,0],cuts=[];
// Zuidgevel (foto's vanuit het zuiden): ingang bij de toren, rondboogvensters van 1,3 m en een blinde rondboog.
cuts.push(niche([1.0,0],S_,1.2,G,7.9));
for(const u of [4.6,8.6,16.4,20.4,23.8])cuts.push(niche([u,0],S_,1.3,7.3,10.2));
cuts.push(niche([12.5,0],S_,1.4,7.0,10.2,.3));
// Noordgevel: smalle rondboogvensters van 0,8 m tussen de lisenen, ingang bij de toren.
for(const u of [3.4,9.75,16.25,22.75])cuts.push(niche([u,W],N_,.8,7.3,10.2));
cuts.push(niche([.6,W],N_,1.1,G,7.8));
// Oostgevel: twee rondboogvensters naast het midden en drie spaarvelden in de top (middelste hoger).
for(const v of [3.7,6.14])cuts.push(niche([UE,v],E_,1.0,7.9,10.6));
cuts.push(win([UE,VC],E_,1.45,11.5,14.4),win([UE,2.95],E_,1.15,11.5,13.4),win([UE,W-2.95],E_,1.15,11.5,13.4));
// Toren: galmgat (rondboog) in elke zijde onder de goot (foto 1939 en foto's vanuit het oosten).
for(const [c,n] of [[[TU0,TVC],W_],[[TU1,TVC],E_],[[TUC,TV0],S_],[[TUC,TV1],N_]])cuts.push(niche(c,n,1.0,20.6,23.0));
solid=solid.subtract(union(cuts)).translate([-U0,-V0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,7..0,9 m buiten de gevels: zuid en noord (AHN-DTM 5,3..5,4), oostgevel (5,3) en voor de toren (5,3..5,4).
const gp=[[3,-.8],[13,-.8],[23,-.8],[3,10.7],[13,10.7],[23,10.7],[26.9,2],[26.9,7.8],[-7.9,3],[-7.9,6.5]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Hervormde Kerk Noordhorn',origin:O,xAxis:axis,groundOffsetMetres:-.55,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0056100000001024'],description:'Eenbeukige middeleeuwse kerk met steil zadeldak, rechte oostgevel met spaarvelden en een westtoren (1765) met ingesnoerde achtkante naaldspits; oorsprong midden in de zaal, X-as langs de nok naar het oosten (toren aan -X).',realWorld:{groundNapM:G,eaveNapM:10.95,ridgeNapM:17.2,roofPitchDeg:+(Math.atan(S)*180/Math.PI).toFixed(1),towerEaveNapM:24.2,spireFootNapM:26.3,spireTopNapM:42.3,naveM:[27.2,9.84],towerM:[6.63,6.68],built:'13e eeuw (schip), 1765 (toren)',rijksmonument:41089},sources:['https://reliwiki.nl/index.php/Noordhorn,_Torenpad_1_-_Hervormde_Kerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/41089','https://www.openstreetmap.org/way/278912666','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0056100000001024','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
