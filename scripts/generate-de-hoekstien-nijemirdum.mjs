import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// De Hoekstien Nijemirdum (Lyklamawei 11): voormalige gereformeerde zaalkerk, in gebruik genomen in 1898 (Reliwiki; BAG
// noemt 1910), sinds de vorming van PKN Oudemirdum-Nijemirdum-Sondel "De Hoekstien", in 2018 van binnen verbouwd.
// Bakstenen zaal onder een zadeldak met een schild aan de achterkant; voorgevel op het oostzuidoosten met hoeklisenen,
// twee binnenlisenen onder een rondboog, een oculus, een rondboogdeur en twee hoge rondboogvensters. Vlak achter de
// topgevel een vierkante houten dakruiter met galmgaten onder een vierzijdige, uitgezwenkte leien spits. Langsgevels met
// vijf rondboogvensters, een klein oculus bij de voorgevel, een gele fries onder de bakgoot en (zuidwest) een zijdeur.
// Achter de kerk een plat tussenlid met entreepui en lichtkoepels en een laag zaalgebouw onder een schilddak.
// Alles is één BAG-pand: 0653100000147621.
// Stelsel: u oostzuidoost langs de nok (RD -28,51°, uit beide BAG-langsgevels; 3D BAG-nok ligt op v 0), v noordnoordoost,
// u = 0 / v = 0 op RD 167019,99 / 540839,155 (midden van de voorgevel); z boven maaiveld NAP +1,70 m (AHN-DTM 1,6..1,8).
const slug='de-hoekstien-nijemirdum',B=-.3,NAP=1.7,O=[167019.99,540839.155],axis=[.878703,-.477369];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};

// Zaal: BAG u -19,53..0, v -4,79..4,79. Zadeldak 42° (3D BAG 0,912 per m aan beide kanten) met de nok op NAP +12,0
// (3D BAG 12,0, AHN-DSM 11,8..12,0) op v 0; goot NAP +7,63 (AHN 7,5 op de bakgoot). Achterschild 49,7° (3D BAG 1,178 per m)
// van de goot tot de nok op u -15,8 (AHN 8,5 / 9,8 / 11,1 op u -19 / -18 / -17).
const U0=-19.53,VS=-4.79,VN=4.79,S=.912,H=1.178,RN=12.0-NAP,E=RN-S*VN;
const nave=roofed(rect(U0,VS,0,VN),[[0,S,RN],[0,-S,RN],[H,0,E-H*U0]]);
// Topgevel: de voorgevel steekt 0,3 m boven de dakvlakken uit (foto's: gemetselde gevelrand met zinken afdekking).
const gable=roofed(rect(-.4,VS,0,VN),[[0,S,RN+.3],[0,-S,RN+.3]]);
// Bakgoot met gele fries langs beide langsgevels en het achterschild: kraag van 47° tot 0,3 m buiten de muur.
const gutterV=(u0,u1,v,d)=>{const p=[];for(const u of [u0,u1])for(const [dv,z] of [[-.3,E-.85],[.3,E-.2],[.3,E+.1],[-.3,E+.1]])p.push([u,v+d*dv,z]);return hull(p)};
const gutterU=(v0,v1,u,d)=>{const p=[];for(const v of [v0,v1])for(const [du,z] of [[-.3,E-.85],[.3,E-.2],[.3,E+.1],[-.3,E+.1]])p.push([u+d*du,v,z]);return hull(p)};
const gutters=[gutterV(U0-.3,0,VN,1),gutterV(U0-.3,0,VS,-1),gutterU(VS-.3,VN+.3,U0,-1)];
// Hoeklisenen van de voorgevel (foto's 2010 en 2022): 0,8 m breed, 0,3 m voor beide gevels, met een kap 0,35 m boven de goot.
const corners=[prism(rect(-.8,VN-.8,.3,VN+.3),B,E+.35),prism(rect(-.8,VS-.3,.3,VS+.8),B,E+.35)];
// Binnenlisenen op v ±1,45 (0,6 m breed, 0,3 m uit de gevel) tot de aanzet op 7,8 m, verbonden door een rondboog
// (hart straal 1,45 m, top 9,55 m) met een onderkant van 45°.
const AZ=7.8,AR=1.45,AW=.3,AD=.3;
const pil=[prism(rect(-.05,-AR-AW,AD,-AR+AW),B,AZ+.05),prism(rect(-.05,AR-AW,AD,AR+AW),B,AZ+.05)];
const arch=[];for(let k=0;k<12;k++){const a0=Math.PI*k/12-.01,a1=Math.PI*(k+1)/12+.01,p=[];
  for(const a of [a0,a1]){const c=Math.cos(a),s=Math.sin(a);for(const [r,u] of [[AR-AW-AD,-.05],[AR+AW,-.05],[AR+AW,AD],[AR-AW,AD]])p.push([u,r*c,AZ+r*s])}
  arch.push(hull(p))}

// Dakruiter vlak achter de topgevel (AHN-DSM: kroonlijst NAP +13,6..13,9 op u -2,0..-0,5, v -1..1,5; spitspixel 18,6 op
// u -1,5, v 0): vierkant 2,2 m, kroonlijst tot NAP +13,7 met een kraag van 45°, daarop een vierzijdige spits met een
// uitgezwenkte voet tot NAP +19,0 (bol; het kruis en de windwijzer zijn te dun).
const TU=-1.3,TV=0,TH=1.1,TC=13.7-NAP,TOP=19.0-NAP;
const turret=prism(rect(TU-TH,TV-TH,TU+TH,TV+TH),RN-2,TC-.35);
const sq=(r,z)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[TU+a*r,TV+b*r,z]);
const cornice=hull([...sq(TH,TC-.6),...sq(TH+.25,TC-.35),...sq(TH+.25,TC)]);
const spireFoot=hull([...sq(TH+.25,TC-.05),...sq(.85,TC+.6)]);
const spire=hull([...sq(.85,TC+.55),[TU,TV,TOP]]);

// Tussenlid achter de kerk (BAG u -27,23..-19,53, v -8,93..4,78; 3D BAG en AHN plat dak NAP +4,9) met een witte
// dakrand van 0,3 m langs de zuidwestgevel (foto 2022), en twee lichtkoepels van 1,2 m (luchtfoto).
const ZF=4.9-NAP;
const link=prism(rect(-27.23,-8.93,-19.4,4.78),B,ZF);
const fascia=hull([[-27.53,-8.93+.3,ZF-.6],[-19.4,-8.93+.3,ZF-.6],[-27.53,-9.23,ZF-.3],[-19.4,-9.23,ZF-.3],[-27.53,-9.23,ZF+.15],[-19.4,-9.23,ZF+.15],[-27.53,-8.93+.3,ZF+.15],[-19.4,-8.93+.3,ZF+.15]]);
const dome=(u,v)=>hull([[u-.6,v-.6,ZF-.2],[u+.6,v-.6,ZF-.2],[u+.6,v+.6,ZF-.2],[u-.6,v+.6,ZF-.2],[u-.6,v-.6,ZF+.3],[u+.6,v-.6,ZF+.3],[u+.6,v+.6,ZF+.3],[u-.6,v+.6,ZF+.3],[u-.25,v-.25,ZF+.65],[u+.25,v-.25,ZF+.65],[u+.25,v+.25,ZF+.65],[u-.25,v+.25,ZF+.65]]);
const domes=[dome(-23.9,0),dome(-21.5,.15)];
// Zaalgebouw: muren u -32,32..-24,7, v -7,22..5,28 onder een schilddak (3D BAG): nok NAP +8,29 op u -28,7 van v -5,28 tot
// 3,29, zijvlakken 0,84 per m, schilden 1,44 (zuid) en 1,39 (noord); goten NAP +4,9..5,5 (AHN 4,9..5,5).
const ZH=8.29-NAP,HU=-28.7;
const hall=roofed(rect(-32.32,-7.22,-24.7,5.28),[[.84,0,ZH+.84*-HU],[-.84,0,ZH-.84*-HU],[0,1.44,ZH+1.44*5.28],[0,-1.39,ZH+1.39*3.29]]);

let solid=union([nave,gable,...gutters,...corners,...pil,...arch,turret,cornice,spireFoot,spire,link,fascia,...domes,hall]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 hoogte, top van 50°.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.4,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const ruit=(c,n,d,zc,depth=.35)=>{const t=[-n[1],n[0]],r=d/2,pts=[];for(const dd of [-.4,depth])for(const [s,z] of [[0,-r],[r,0],[0,r],[-r,0]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,zc+z]);return hull(pts)};
const ESE=[1,0],WNW=[-1,0],NNE=[0,1],SSW=[0,-1],cuts=[];
// Voorgevel (foto's 2010 en 2022, perspectief teruggerekend): rondboogdeur 1,3 m tot 3,1 m, rondboogvensters van 1,3 m
// op v ±2,85 (2,2..5,2 m), oculus van 0,9 m op 7,1 m.
cuts.push(niche([0,0],ESE,1.3,0,3.1),niche([0,-2.85],ESE,1.3,2.2,5.2),niche([0,2.85],ESE,1.3,2.2,5.2),ruit([0,0],ESE,.9,7.1));
// Langsgevels: vijf rondboogvensters van 1,2 m (1,8..4,8 m), een klein oculus tussen het eerste en tweede venster, en aan
// de zuidwestkant een zijdeur tussen het vierde en vijfde venster (foto's 1983, 2010 en 2022).
for(const u of [-2.6,-6.4,-9.6,-12.8,-16.6])cuts.push(niche([u,VN],NNE,1.2,1.8,4.8),niche([u,VS],SSW,1.2,1.8,4.8));
cuts.push(ruit([-4.4,VN],NNE,.7,4.0),ruit([-4.4,VS],SSW,.7,4.0),niche([-14.7,VS],SSW,1.0,0,2.4));
// Dakruiter: galmgat in elk vlak.
cuts.push(niche([TU+TH,TV],ESE,.6,TC-1.3,TC-.6,.3),niche([TU-TH,TV],WNW,.6,TC-1.3,TC-.6,.3),niche([TU,TV+TH],NNE,.6,TC-1.3,TC-.6,.3),niche([TU,TV-TH],SSW,.6,TC-1.3,TC-.6,.3));
// Tussenlid: witte entreepui in de zuidwestgevel (foto's 2010 en 2022: deuren en ramen over circa 4 m).
cuts.push(niche([-24.4,-8.93],SSW,1.8,0,2.6),niche([-22.1,-8.93],SSW,1.8,0,2.6));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,7..1 m buiten de gevels (voorgevel, beide langsgevels, tussenlid en zaalgebouw).
const gp=[[1.0,-3],[1.0,3],[-5,5.6],[-15,5.6],[-5,-5.6],[-15,-5.6],[-29,6.1],[-23,-9.8],[-30,-8.0],[-33.2,-3],[-33.2,3]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'De Hoekstien Nijemirdum',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0653100000147621'],description:'Zaalkerk uit 1898 onder een zadeldak met achterschild, voorgevel met hoek- en binnenlisenen onder een rondboog, rondboogvensters en oculus, dakruiter met vierzijdige uitgezwenkte spits vlak achter de topgevel, en daarachter een plat tussenlid met lichtkoepels en een zaalgebouw onder een schilddak; oorsprong midden voor de voorgevel, X-as oostzuidoost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:+(E+NAP).toFixed(2),ridgeNapM:12.0,turretCorniceNapM:13.7,spireTopNapM:19.0,linkRoofNapM:4.9,hallRidgeNapM:8.29,naveM:[19.53,9.58],lengthM:32.32,built:1898,bagBuilt:1910},sources:['https://reliwiki.nl/index.php/Nijemirdum,_Lyklamawei_11_-_De_Hoekstien','https://commons.wikimedia.org/wiki/File:Nijemardum,_PKN-tsjerke.jpg','https://www.openstreetmap.org/way/286983070','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0653100000147621','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
