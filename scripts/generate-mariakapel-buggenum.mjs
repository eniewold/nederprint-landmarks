import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Mariakapel Buggenum (Bergstraat 28, hoek Kapelstraat, gemeente Leudal, Limburg), rijksmonument 520282: vrijstaande
// rooms-katholieke Mariakapel uit 1899 (BAG en OSM noemen 1920), traditionalistisch met neogotische elementen. Register:
// rechthoekige bakstenen zaal van één bouwlaag onder een leien zadeldak; voorgevel met een deur onder een spitsboogvormig
// bovenlicht, aan weerszijden een steunbeer met geglazuurde afdekking, topgevel met vijf blinde spitsboogvenstertjes,
// hardstenen afdeklaag en pinakel; zijgevels met elk twee spitsboogvensters en drie steunberen, decoratief metselwerk onder
// de dakrand; achter een driezijdige apsis met schilddak, een spitsboogvenster per zijde en steunberen tussen de vlakken;
// achtertopgevel met afdeklaag en pinakel.
// Stelsel: u langs de nok naar de voorgevel (oost-zuidoost, -23,6° vanaf oost; BAG-langsgevels -23,1 en -24,2°, 3D BAG-
// dakvlakken -24°), v haaks naar het noord-noordoosten; (0, 0) op RD 196229,12 / 360765,24, midden in de zaal.
// z boven NAP +23,68 (AHN-DTM langs de muren 23,63..23,75; de straat voor het bordes ligt op 23,0).
const slug='mariakapel-buggenum',B=-.3,G=23.68,O=[196229.12,360765.24],ANG=-23.6*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);

// Zaal (BAG, symmetrisch gemaakt om de nok): voorgevel u 3,0, achtergevel u -3,0, langsgevels v ±2,75 (5,5 m breed; de
// BAG-contour ligt 0,15 m naar het noorden). Apsis (BAG): schuine wanden vanaf de achterhoeken van de zaal onder 38,5° naar
// de achterwand op u -4,95, 2,4 m breed.
const W=2.75,UF=3.0,UB=-3.0,UA=-4.95,HA=1.2;
// Dak: nok NAP +32,09 (3D BAG 32,09; AHN-raster 31,8 met de nok tussen twee pixels), goot langs de muren NAP +28,07 (3D BAG
// 28,10..28,13 binnen de contour), dus 55,6° (3D BAG 54,9 en 55,4°; AHN 1,4..1,5 m per m). Apsis: drie schilden van 59°
// vanaf dezelfde goot (3D BAG 55,8, 59,7 en 60,7°, top NAP +31,3..31,5) tegen de achtertopgevel.
const EV=nap(28.07),R=nap(32.09),K=(R-EV)/W,KA=1.65;
const nave=roofed(rect(UB,-W,UF,W),[[0,-K,R],[0,K,R]]);
const dl=Math.hypot(UB-UA,W-HA),NX=-(W-HA)/dl,NY=(UB-UA)/dl,D0=UB*NX+W*NY; // uitwendige normaal van de noordelijke schuine wand
const AP=[[UB+.2,-W],[UB,-W],[UA,-HA],[UA,HA],[UB,W],[UB+.2,W]];
const apse=roofed(AP,[[KA,0,EV-KA*UA],[-KA*NX,-KA*NY,EV+KA*D0],[-KA*NX,KA*NY,EV+KA*D0]]);
// Topgevels: de voor- en achtergevel steken 0,25 m boven de leien uit (hardstenen afdeklaag), 0,35 m dik. Op elke top een
// hardstenen pinakel met kruis: hier een voet van 0,9 m in het vierkant tot 0,75 m boven de nok en een vierzijdige punt tot
// 1,45 m (foto's; het kruis zelf is 0,7 m breed en te dun). De voet staat binnen de gevel en zakt 1 m in het dak.
const gable=u0=>roofed(rect(u0,-W,u0+.35,W),[[0,-K,R+.25],[0,K,R+.25]]);
const pinnacle=uc=>union([prism(rect(uc-.45,-.45,uc+.45,.45),R-1,R+.75),hull([...at(rect(uc-.45,-.45,uc+.45,.45),R+.74),[uc,0,R+1.45]])]);
// Schouderstukken: de hoeken van de voorgevel lopen door tot 0,6..1,0 m boven de goot, met een afdekking die onder 30° naar
// buiten afloopt (foto's van het zuidoosten).
const shoulder=s=>hull([...at([[UF-.35,s*(W-.7)],[UF+.1,s*(W-.7)],[UF+.1,s*W],[UF-.35,s*W]],B),...at([[UF-.35,s*(W-.7)],[UF+.1,s*(W-.7)]],EV+1.0),...at([[UF-.35,s*W],[UF+.1,s*W]],EV+.6)]);
// Decoratief metselwerk onder de dakrand langs de langsgevels en de apsis: 0,25 m overstek, bovenkant op de goot, kraag
// van 45°.
const gu=.25,QX=(D0+gu-(W+gu)*NY)/NX,QY=(D0+gu-(UA-gu)*NX)/NY;
const P=[[UF-.35,-W],[UB,-W],[UA,-HA],[UA,HA],[UB,W],[UF-.35,W]];
const Q=[[UF-.35,-W-gu],[QX,-W-gu],[UA-gu,-QY],[UA-gu,QY],[QX,W+gu],[UF-.35,W+gu]];
const cornice=hull([...at(P,EV-.5),...at(Q,EV-.25),...at(Q,EV)]);
// Steunberen met geglazuurde afdekking in twee versprongen (foto's): onderdeel 0,45 m diep tot 1,9 m, bovendeel 0,3 m diep
// tot 3,7 m, afdekkingen onder 50°. c = punt op het muurvlak, n = uitwendige normaal, w = breedte.
const buttress=(cu,cv,nu,nv,w=.5,top=3.7)=>{const tu=-nv,tv=nu,pt=(a,d,z)=>[cu+tu*a+nu*d,cv+tv*a+nv*d,z],r=w/2,lo=[],hi=[];
  for(const a of [-r,r]){lo.push(pt(a,-.1,B),pt(a,.45,B),pt(a,.45,1.9),pt(a,-.1,2.56));hi.push(pt(a,-.1,B),pt(a,.3,B),pt(a,.3,top),pt(a,-.1,top+.48))}
  return union([hull(lo),hull(hi)])};
const bn=(nu,nv)=>{const L=Math.hypot(nu,nv);return [nu/L,nv/L]};
const [dU,dV]=bn(-1+NX,NY); // bissectrice tussen achterwand en noordelijke schuine wand
const buttresses=[
  // voorgevel: aan weerszijden van de deur op de hoeken, naar voren gericht, 0,6 m breed tot 4,0 m
  buttress(UF,W-.33,1,0,.6,4.0),buttress(UF,-W+.33,1,0,.6,4.0),
  // langsgevels: bij de voorhoek, in het midden en bij de achterhoek
  ...[UF-.3,0,UB+.3].flatMap(u=>[buttress(u,W,0,1),buttress(u,-W,0,-1)]),
  // apsis: tussen de drie vlakken, op de bissectrice
  buttress(UA,HA,dU,dV,.5,3.3),buttress(UA,-HA,dU,-dV,.5,3.3)];
let solid=union([nave,apse,gable(UF-.35),gable(UB),pinnacle(UF-.45),pinnacle(UB+.45),shoulder(1),shoulder(-1),cornice,...buttresses]);

// Blinde nissen met een spitse top van 50°, 0,35 m diep.
const niche=(cu,cv,nu,nv,w,z0,z1,depth=.35)=>{const r=w/2,tu=-nv,tv=nu,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])for(const d of [.6,-depth])p.push([cu+tu*a+nu*d,cv+tv*a+nv*d,b]);return hull(p)};
const cuts=[];
// Voorgevel: deur van 1,15 m met spitsboogvormig bovenlicht in een spitsboog van 1,5 m tot 4,0 m; in de topgevel drie van
// de vijf blinde venstertjes (de middelste tot 7,5 m, de buitenste twee zijn te klein).
cuts.push(niche(UF,0,1,0,1.5,.05,4.0,.45),niche(UF,0,1,0,.7,5.4,7.5),niche(UF,1.0,1,0,.7,5.4,6.5),niche(UF,-1.0,1,0,.7,5.4,6.5));
// Langsgevels: twee spitsboogvensters van 0,85 m per zijde, 1,3 tot 3,7 m.
for(const u of [1.4,-1.4])cuts.push(niche(u,W,0,1,.85,1.3,3.7),niche(u,-W,0,-1,.85,1.3,3.7));
// Apsis: een spitsboogvenster in elk vlak (het middelste blind).
const dm=[(UB+UA)/2,(W+HA)/2];
cuts.push(niche(UA,0,-1,0,.85,1.3,3.5),niche(dm[0],dm[1],NX,NY,.85,1.3,3.5),niche(dm[0],-dm[1],NX,-NY,.85,1.3,3.5));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(downFaces(solid,B));

// Maaiveldpunten 0,7..0,9 m buiten de muren en steunberen: drie langs elke langsgevel, twee voor de voorgevel (op het
// bordes) en drie rond de apsis.
const groundSamplePoints=[...[1.4,-1.4,-2.2].flatMap(u=>[[u,3.6],[u,-3.6]]),[3.9,1.2],[3.9,-1.2],[-5.7,0],[-4.4,2.6],[-4.4,-2.6]];
await writeLandmark({slug,base:B,nodes:[['building:kapel',solid]],catalog:{name:'Mariakapel Buggenum',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.1640100000035558'],
  description:'Mariakapel uit 1899: bakstenen zaal met steunberen onder een leien zadeldak, topgevels met afdeklaag en pinakel, driezijdige apsis met schilddak; oorsprong midden in de zaal, X-as langs de nok naar de voorgevel (oost-zuidoost), z boven NAP +23,68.',
  realWorld:{groundNapM:G,eavesNapM:28.07,ridgeNapM:32.09,roofPitchDeg:55.6,apseRoofPitchDeg:58.8,lengthM:+(UF-UA).toFixed(2),widthM:2*W,pinnacleTopNapM:+(G+R+1.45).toFixed(2),built:1899},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/520282','https://reliwiki.nl/index.php/Buggenum,_Bergstraat_28_-_Mariakapel','https://commons.wikimedia.org/wiki/Category:Mariakapel_(Buggenum)','https://www.openstreetmap.org/way/289588998','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1640100000035558','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
