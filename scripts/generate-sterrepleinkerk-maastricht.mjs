// Sterrepleinkerk (voormalige Gereformeerde kerk), Sterreplein, Maastricht.
// Bakstenen zaalkerk van Johannes Kortlang (1925-1926), traditionalistisch: hoog zadeldak van 53 graden,
// gedrongen toren met ingesnoerde vierzijdige spits opgenomen in de topgevel aan het Sterreplein (oost),
// met hoofdingang, roosvenster en twee lancetten; in elke zijgevel vijf paren lancetvensters; dakkapellen.
// Aan de westkant een iets smaller tussendeel met lager zadeldak en een lage vleugel met schilddak.
// Bouwstelsel (u, v): u langs de kerkas naar de toren (22,55 graden linksom van RD-oost, gemeten aan de
// BAG-gevels en de nok), v naar het noordwesten; oorsprong midden in het schip op maaiveld NAP +48,05 m.
// Maten uit BAG (contour), 3D BAG LoD2.2 (dakhellingen, nok- en goothoogtes), AHN dsm_05m (nok, toren,
// spits) en foto's (vensters, portaal, dakkapellen, schoorsteen, spitsvoet).
import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='sterrepleinkerk-maastricht',B=-.3;
const TH=22.55*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)];
const O=[177029.2,318139.7];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// blinde spitsboognis in een gevel: c op het geveloppervlak, n buitennormaal
const niche=([cu,cv],[nu,nv],w,z0,z1,depth=.35)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const r=w/2,t=[-nv,nu],p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-1.1*r],[-r,z1-1.1*r],[0,z1]])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// rechthoekige nis met een plafond onder 45 graden (printbaar zonder steun)
const rectNiche=([cu,cv],[nu,nv],w,z0,z1,depth=.35)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const r=w/2,t=[-nv,nu],p=[];for(const a of [-r,r])for(const [d,z] of [[.3,z0],[.3,z1+.3],[-depth,z0],[-depth,z1-depth]])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// rond venster als nis: onderste helft rond, bovenkant spits onder 50 graden
const rose=([cu,cv],[nu,nv],R,zc,depth=.35)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const t=[-nv,nu],q=[];for(let k=0;k<=12;k++){const a=Math.PI+Math.PI*k/12;q.push([R*Math.cos(a),zc+R*Math.sin(a)])}q.push([R*.72,zc+R*.69],[-R*.72,zc+R*.69],[0,zc+R*1.55]);const p=[];for(const [a,z] of q)for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
const sq=(cu,cv,h,z)=>[[cu-h,cv-h,z],[cu+h,cv-h,z],[cu+h,cv+h,z],[cu-h,cv+h,z]];

// Schip: muren u -9,55..9,55, v +-6,15; goot 5,75 m, nok 13,87 m (52,9 graden, 3D BAG).
const SL=1.33,RIDGE=13.87,W=6.15,UE=9.55;
const nave=roofed(rect(-9.55,-W,UE,W),[[0,-SL,RIDGE],[0,SL,RIDGE]]);
// Overstekende goot met wit boeiboord: 0,35 m uit de muur, onderkant onder 45 graden.
const eaves=[1,-1].map(s=>{const p=[];for(const u of [-9.55,UE])p.push([u,s*6.1,4.6],[u,s*6.5,4.95],[u,s*6.5,RIDGE-SL*6.5],[u,s*6.1,RIDGE-SL*6.1]);return hull(p)});
// Topgevel aan het Sterreplein steekt 0,38 m boven het dak uit (gemetselde gevelrand).
const frontGable=roofed(rect(9.0,-W,UE,W),[[0,-SL,14.25],[0,SL,14.25]]);
// Westgevel van het schip boven het tussendeel, ook met opstaande rand.
const westGable=roofed(rect(-9.8,-W,-9.35,W),[[0,-SL,14.25],[0,SL,14.25]]);
// Tussendeel: u -12,6..-9,55, v +-5,6; goot 4,85 m, nok 12,35 m; westgevel met opstaande rand.
const mid=roofed(rect(-12.6,-5.6,-9.5,5.6),[[0,-1.34,12.35],[0,1.34,12.35]]);
const midGable=roofed(rect(-12.6,-5.6,-12.2,5.6),[[0,-1.34,12.7],[0,1.34,12.7]]);
// Lage westvleugel (pastorie/consistorie, nu woning): u -17,46..-12,55, v +-5,0, schilddak 37 graden,
// goot 4,15 m, nok 7,95 m tegen de gevel van het tussendeel.
const wing=roofed(rect(-17.46,-5.0,-12.55,5.0),[[0,-.76,7.95],[0,.76,7.95],[.76,0,7.95+.76*12.95]]);
// Schoorsteen op de westgevel van het schip (AHN 14,2 m, foto's).
const chimney=prism(rect(-10.1,-.45,-9.2,.45),12,14.6);
// Dakkapellen: twee op elk dakvlak (foto's vanaf noord en zuidoost), voorkant op v +-3,0.
const dormers=[];for(const u of [-2.9,2.7])for(const s of [1,-1])dormers.push(prism(s>0?rect(u-.55,1.6,u+.55,3.0):rect(u-.55,-3.0,u+.55,-1.6),8.5,10.95));
// Hoofdingang: gemetselde portaalomlijsting 0,4 m voor de gevel, 3,4 m breed en 3,2 m hoog.
const portal=prism(rect(UE-.1,-1.7,UE+.4,1.7),B,3.2);

// Toren: schacht 4,14 x 4,14 m (hart u 7,48), voorzijde gelijk met de topgevel, muurkroon 14,85 m;
// spits: goot 15,15 m met 0,3 m overstek (onderkant 45 graden), ingesnoerde voet tot 16,35 m,
// rechte vierzijdige naald tot 23,0 m (AHN 22,5 m op de hoogste 0,5 m-cel, top zonder windwijzer).
const TC=7.48,TW=2.07,TOP=23.0;
const tower=union([
  prism(rect(TC-TW,-TW,UE,TW),B,14.9),
  hull([...sq(TC,0,TW,14.85),...sq(TC,0,2.37,15.15),...sq(TC,0,2.37,15.25),...sq(TC,0,1.97,16.35)]),
  hull([...sq(TC,0,1.97,16.3),[TC,0,TOP]]),
]);

let solid=union([nave,...eaves,frontGable,westGable,mid,midGable,wing,chimney,...dormers,portal,tower]);

const cuts=[];
// zijgevels: vijf paren lancetvensters
for(const s of [1,-1])for(const u of [-6.8,-3.5,-.2,3.1,6.4])for(const du of [-.62,.62])cuts.push(niche([u+du,s*W],[0,s],.85,1.6,4.4));
// oostgevel: roosvenster, twee lancetten, deur in het portaal, lancet en galmgat in de toren
cuts.push(rose([UE,0],[1,0],.95,6.4));
for(const v of [-3.8,3.8])cuts.push(niche([UE,v],[1,0],.75,3.7,5.4));
cuts.push(rectNiche([UE+.4,0],[1,0],2.0,0,2.6,.55));
cuts.push(niche([UE,0],[1,0],.6,9.7,10.9,.3));
// galmgaten in de toren: oost, noord en zuid boven het dak
cuts.push(niche([UE,0],[1,0],.8,12.2,13.9,.3));
for(const s of [1,-1])cuts.push(niche([TC,s*TW],[0,s],.8,12.2,13.9,.3));
// tussendeel en westvleugel: rechthoekige vensters (foto's van de achterzijde)
for(const s of [1,-1]){cuts.push(rectNiche([-11.05,s*5.6],[0,s],1.1,1.0,3.0,.3));for(const u of [-16.0,-13.9])cuts.push(rectNiche([u,s*5.0],[0,s],1.0,.9,2.8,.3))}
for(const v of [-2.2,2.2])cuts.push(rectNiche([-17.46,v],[-1,0],1.0,.9,2.8,.3));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sterrepleinkerk Maastricht',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.45,
  groundSamplePoints:[[-7,6.9],[0,6.9],[7,6.9],[-7,-6.9],[0,-6.9],[7,-6.9],[10.4,4.5],[10.4,-4.5],[-18.2,2.5],[-18.2,-2.5],[-15,5.8],[-15,-5.8]],
  replacesBuildings:['NL.IMBAG.Pand.0935100000023103'],
  description:'Voormalige Gereformeerde kerk van Kortlang (1926): zaalkerk met hoog zadeldak, toren met ingesnoerde vierzijdige spits in de topgevel aan het Sterreplein, lancetparen en dakkapellen, lager tussendeel en westvleugel met schilddak; oorsprong midden in het schip op maaiveld, +X langs de as naar de toren (oostnoordoost).',
  realWorld:{groundNapM:48.05,naveRidgeNapM:61.92,naveEavesNapM:53.8,midRidgeNapM:60.4,wingRidgeNapM:56.0,towerEavesNapM:63.2,spireTopNapM:71.05,lengthM:27.4,widthM:12.3},
  sources:['https://nl.wikipedia.org/wiki/Sterrepleinkerk','https://www.wikidata.org/wiki/Q16761553','https://www.openstreetmap.org/way/276450361','https://commons.wikimedia.org/wiki/Category:Sterrepleinkerk_(Maastricht)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000023103','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
