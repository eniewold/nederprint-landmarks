import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// De Ark, Schaesberg (Landgraaf, Op de Heugden 23): protestantse kerk van architect Peter Sigmond, eerste steen 27 mei 1967,
// in gebruik 16 december 1967 (niet uit 1900 zoals de OSM-scan meldde). Een lage bakstenen doos met platte daken, waarop boven
// de kerkzaal drie evenwijdige, steile leien kappen staan ("zeilen"): elk een smalle nok met aan de straatkant een hoge, verticale
// glazen kop die 1,4 m over de voorgevel uitkraagt, met een schuin onderzicht terug naar de gevel. Tussen de kappen lopen de
// kilgoten aan beide uiteinden diep weg en komen ze in het midden bijna tot de nok (de gevouwen houten kap van binnen).
// Stelsel: u langs de voorgevel aan Op de Heugden (azimut 66,8°, BAG-voorgevel), v haaks erop naar achteren (noordnoordwest);
// (u, v) = (0, 0) is de zuidwesthoek van de kerkzaal op RD 199401,66 / 323541,87. Het model zet (0, 0) op het midden van de
// kerkzaal (u 7,535, v 12,75). z boven NAP +158,2 (AHN-DTM langs de voorgevel; achter het pand loopt het op tot +159,0).
const slug='de-ark-landgraaf',B=-.3,G=158.2;
const ANG=Math.atan2(5.94,13.85),A=[Math.cos(ANG),Math.sin(ANG)],N_=[-A[1],A[0]],SW=[199401.66,323541.87],UC=7.535,VC=12.75;
const O=[+(SW[0]+UC*A[0]+VC*N_[0]).toFixed(2),+(SW[1]+UC*A[1]+VC*N_[1]).toFixed(2)];
const axis=[+A[0].toFixed(6),+A[1].toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const P=(u,v)=>[u-UC,v-VC],P3=(u,v,z)=>[u-UC,v-VC,z];
const poly=pts=>pts.map(([u,v])=>P(u,v));
const roofed=(pl,planes,z=12,z0=B)=>{let s=prism(pl,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};

// ---------- Laagbouw ----------
// BAG-contour (pand 0882100000011045, de kleine uitsprongen van 0,2 m onder de kappen weggelaten): kerkzaal u 0 .. 15,07 en
// v 0 .. 25,55, westvleugel u -6,24 .. 0 vanaf v 7,88, noordelijk deel tot v 27,48. Platte daken op NAP +161,8 (AHN-DSM, 3D BAG
// 161,7); het hogere blok aan de achterkant (u -2,18 .. 11,66, v 19,0 .. 27,48) op NAP +163,1 (AHN-DSM, 3D BAG 163,0).
const WT=nap(161.8),HT=nap(163.1),W=15.07;
const base=prism(poly([[0,0],[W,0],[W,25.55],[11.66,25.55],[11.66,27.48],[-2.18,27.48],[-2.18,25.56],[-6.24,25.56],[-6.24,7.88],[0,7.88]]),B,WT);
const hall=prism(poly(rect(-2.18,19.0,11.66,27.48)),B,HT);
// Schoorsteen tegen de westgevel van de westvleugel (AHN-DSM: 1 x 1 m, top NAP +164,1).
const chimney=prism(poly(rect(-6.95,20.2,-5.95,21.2)),B,nap(164.1));

// ---------- De drie kappen ----------
// Nokken op u 2,785 / 7,535 / 12,285 (AHN-DSM 3,0 / 7,6 / 12,5, 0,15-0,2 m oostelijker dan de BAG; hier symmetrisch in de
// BAG-gevels gelegd), nokbreedte 1,2 m (de glazen kop van 1,1 m met zijn kader), nok op NAP +168,1 (AHN-DSM en 3D BAG 168,1).
// Zijvlakken onder 74° (AHN-DSM 71-75°, 3D BAG 71°): aan de buitenkant blijft er 0,4 m dakrand op de muur over, tussen de kappen
// raken de voeten elkaar op de muurhoogte. De nok loopt van de kop op v -1,4 (AHN-DSM: uitkraging 1,4 m) tot v 13,3, de
// achterkant zakt steil (80°) naar het platte dak. De kop: verticaal glasvlak van de nok tot NAP +162,8 (foto 2017: ~1 m boven
// de muur), daaronder een schuin onderzicht onder 46° dat 0,45 m onder de muurrand de voorgevel raakt; de wangen naast het glas
// lopen in een verticaal vlak schuin terug naar de hoek van de dakvoet op de gevel.
const RIDGE=nap(168.1),HA=.6,TAN=Math.tan(74*Math.PI/180),VF=-1.4,VR=13.3,VB=13.9,WB=nap(162.8),ZB=WB-1.45;
const BB=HA+(RIDGE-ZB)/TAN,CENTERS=[UC-4.75,UC,UC+4.75];
const tent=c=>hull([P3(c-HA,VF,RIDGE),P3(c+HA,VF,RIDGE),P3(c-HA,VF,WB),P3(c+HA,VF,WB),P3(c-BB,0,ZB),P3(c+BB,0,ZB),
  P3(c-HA,VR,RIDGE),P3(c+HA,VR,RIDGE),P3(c-BB,VB,ZB),P3(c+BB,VB,ZB)]);
const tents=CENTERS.map(tent);
// Kilgoten tussen de kappen: een vlak onder 43° (helling 0,93; AHN-DSM 0,92-0,95, 3D BAG 46°) dat van de muurrand aan de
// voorgevel tot halverwege (v 6,5, NAP +167,85) oploopt en daarna weer tot de muurrand op v 13,0 zakt.
const VK=13.0,KS=.93;
const valleys=[0,1].map(k=>roofed(poly(rect(CENTERS[k],0,CENTERS[k+1],VK)),[[0,KS,WT+KS*VC],[0,-KS,WT+KS*(VK-VC)]],12,ZB));

let solid=union([base,hall,chimney,...tents,...valleys]);

// ---------- Nissen ----------
// Blinde nis: c op de gevel, n uitwendige normaal, w breedte, z0..z1, plafond onder 45° de muur in.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of [[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]])
    pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const S=[0,-1];
const cuts=[];
// Glazen koppen van de drie kappen (foto's 1967, 2005, 2017): 0,9 m breed van net boven het onderzicht tot onder de nok.
for(const c of CENTERS)cuts.push(opening(P(c,VF),S,.9,WB+.2,RIDGE-.15));
// Glazen entreepui onder de luifel in de zuidgevel van de westvleugel (foto 1967).
cuts.push(opening(P(-3.1,7.88),S,5.2,0,2.6));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,8 m buiten de voorgevel (onder de koppen), de westgevels, de achtergevels en de oostgevel (AHN-DTM
// 158,2 langs de voorgevel tot 159,0 achter het pand; het laagste punt ligt aan de straat).
const gp=[[1.5,-.8],[7.5,-.8],[13.5,-.8],[-.8,4],[-7.0,12],[-7.0,23],[-4.2,26.4],[4.7,28.3],[15.9,4],[15.9,13],[15.9,22]].map(([u,v])=>P(u,v).map(x=>+x.toFixed(2)));
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'De Ark Landgraaf',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0882100000011045'],description:'Protestantse kerk De Ark in Schaesberg (Peter Sigmond, 1967): lage bakstenen doos met platte daken en een hoger achterblok, boven de kerkzaal drie steile leien kappen met elk een uitkragende glazen kop aan de straat en kilgoten die in het midden tot bijna de nok oplopen; oorsprong midden in de kerkzaal, X-as langs de voorgevel aan Op de Heugden, voorzijde naar -Y.',realWorld:{groundNapM:G,ridgeNapM:168.1,valleyApexNapM:167.85,flatRoofNapM:161.8,rearBlockNapM:163.1,hallM:[15.07,25.55],roofSpacingM:4.75,roofFlankDeg:74,cantileverM:1.4,built:'1967 (architect Peter Sigmond)'},sources:['https://nl.wikipedia.org/wiki/De_Ark_(Landgraaf)','https://www.reliwiki.nl/index.php/Schaesberg,_Op_de_Heugden_23_-_De_Ark','https://www.wikidata.org/wiki/Q13571154','https://commons.wikimedia.org/wiki/File:Het_protestantse_kerkgebouw_De_Ark.jpg','https://commons.wikimedia.org/wiki/File:De_Ark_exterieur.jpg','https://www.openstreetmap.org/way/284534439','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0882100000011045','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
