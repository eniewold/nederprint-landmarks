// Sint-Janskerk (Sint-Johannes de Doper), Nieuwstadt (Echt-Susteren).
// Mergelstenen basiliek uit de tweede helft van de 13e eeuw op de overgang van romaans naar gotiek:
// middenschip met lichtbeuk (vier ronde vensters per zijde) onder een steil zadeldak met dakruiter,
// zijbeuken onder lessenaarsdaken waarvan de oostelijke travee als pseudo-transept met een eigen
// dwars zadeldak en topgevel is verhoogd, en een 14e-eeuws koor met driezijdige sluiting (3/8) en
// zware steunberen. Aan de noordkant van het koor een lage aanbouw met topgevel, aan de zuidkant de
// sacristie van Cuypers (na 1899) met schilddak en afgeschuinde hoek. Jos Wielders verlengde in
// 1927-1933 de zijbeuken naar het westen, bouwde de lage westtravee tussen schip en toren en de
// nieuwe vierkante westtoren met overstekend tentdak, uurwerk en kruisvormige galmgaten.
// Bouwstelsel (u, v): u langs de as van de toren (west) naar het koor (oost), 17,9 graden linksom van
// RD-oost (gemeten aan de lange BAG-gevels en de nokken), v naar het noordnoordwesten; oorsprong op de
// as midden in het schip. z = 0 op NAP +35,55 m (laagste maaiveldpunt langs de zijgevels 35,8 m min de
// groundOffset); het terrein loopt van 36,2 m langs het zuidelijke schip af naar 35,55 m bij de toren.
// Maten uit BAG (contour), 3D BAG (dakvlakken), AHN dsm_05m/dtm_05m (nokken, goten, hellingen, toren)
// en foto's (vensters, galmgaten, uurwerk, dakruiter, dakkapellen, steunberen, portalen).
import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='sint-janskerk-nieuwstadt';
const Z0=35.55,h=nap=>+(nap-Z0).toFixed(3),B=-.4;
const TH=17.9*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)];
const O=[188180.11,338619.67];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// dakvlak boven de muur door p met buitennormaal (nu,nv): goothoogte e, helling s naar binnen
const face=(nu,nv,pu,pv,e,s)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;return [-s*nu,-s*nv,e+s*(pu*nu+pv*nv)]};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
// lijst van (a, z)-punten in het vlak van een gevel (c op het geveloppervlak, n buitennormaal) tot een nis
const gevelHull=([cu,cv],n,pts,depth=.35)=>{const [nu,nv]=unit(n),t=[-nv,nu],p=[];for(const [a,z] of pts)for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// blinde nis met spitse top (helling 1,1)
const niche=(c,n,w,z0,z1,depth=.35)=>{const r=w/2;return gevelHull(c,n,[[-r,z0],[r,z0],[r,z1-1.1*r],[-r,z1-1.1*r],[0,z1]],depth)};
// rond venster als nis: onderste halve cirkel en een spitse bovenkant (helling 1,15)
const oculus=(c,n,r,zc,depth=.35)=>{const p=[];for(let k=0;k<=6;k++){const a=Math.PI+k*Math.PI/6;p.push([r*Math.cos(a),zc+r*Math.sin(a)])}p.push([0,zc+1.15*r]);return gevelHull(c,n,p,depth)};
// kruisvormig galmgat: staande balk met spitse top, armen met een kraag van 45 graden
const crossNiche=(c,n,zc)=>union([gevelHull(c,n,[[-.33,zc-1.0],[.33,zc-1.0],[.33,zc+.8],[0,zc+1.15],[-.33,zc+.8]]),
  gevelHull(c,n,[[-.95,zc-.3],[.95,zc-.3],[.95,zc+.15],[0,zc+1.1],[-.95,zc+.15]])]);
// profiel (d, z) loodrecht op een gevel, breedte w langs de gevel: steunberen, lisenen, portalen
const profile=([cu,cv],n,w,pts)=>{const [nu,nv]=unit(n),t=[-nv,nu],p=[];for(const a of [-w/2,w/2])for(const [d,z] of pts)p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
const sq=(cu,cv,hu,hv,z)=>[[cu-hu,cv-hv,z],[cu+hu,cv-hv,z],[cu+hu,cv+hv,z],[cu-hu,cv+hv,z]];

// Schip: muren v ±5,0 van de westtravee (u -10,3) tot de oostgevel (u 10,65); nok NAP +53,9 m
// (3D BAG 53,95), goot 48,5 m; dakvlakken 1,08 (47 graden).
const NW=5.0,NE=h(48.5),NR=h(53.9),NS=(NR-NE)/NW,NU0=-10.3,NU1=10.65;
const nave=roofed(rect(NU0,-NW,NU1,NW),[[0,-NS,NR],[0,NS,NR]]);
// Westtravee van Wielders tussen toren en schip: zelfde breedte, nok 50,3 m, dakvlakken 1,1.
const WB=-14.6;
const westBay=roofed(rect(WB,-NW,NU0+.1,NW),[[0,-1.1,h(50.3)],[0,1.1,h(50.3)]]);
// Zijbeuken: buitenmuren v ±9,53 van de westgevel (u -19,9) tot de oostgevel van het schip; lessenaarsdak
// 0,62 (32 graden) met goot 41,65 m; ze lopen tot de toren door (v ±3,5).
const AW=9.53,AE=h(41.65),AS=.62,AU0=-19.9;
const aisle=sg=>roofed(sg>0?rect(AU0,3.5,NU1,AW):rect(AU0,-AW,NU1,-3.5),[[0,-sg*AS,AE+AS*AW]]);
// Pseudo-transepten: oostelijke travee van de zijbeuken (u 4,15..10,45) met dwars zadeldak, nok 44,8 m
// op u 7,3, dakvlakken 1,0, topgevel in de buitenmuur.
const PC=7.3,PR=h(44.8),PS=1.0,PU0=4.15,PU1=10.45;
const pseudo=sg=>roofed(sg>0?rect(PU0,4.9,PU1,AW):rect(PU0,-AW,PU1,-4.9),[[-PS,0,PR+PS*PC],[PS,0,PR-PS*PC]]);
// Koor: v -4,52..4,02 (as v -0,25), driezijdige sluiting (3/8 achthoek, apothema 4,27) tot u 21,8;
// goot 44,0 m, dakvlakken 1,3 (52 graden), nok 49,55 m (AHN), schilden op de sluiting.
const CV=-.25,CA=4.27,CX=21.8-CA,CT=CA*Math.tan(Math.PI/8),CE=h(44.0),CS=1.3;
const choirPoly=[[NU1-.35,CV-CA],[CX+CT,CV-CA],[CX+CA,CV-CT],[CX+CA,CV+CT],[CX+CT,CV+CA],[NU1-.35,CV+CA]];
const choir=roofed(choirPoly,[face(0,1,0,CV+CA,CE,CS),face(0,-1,0,CV-CA,CE,CS),face(1,0,CX+CA,CV,CE,CS),
  face(1,1,CX+CA,CV+CT,CE,CS),face(1,-1,CX+CA,CV-CT,CE,CS)]);
// Noordelijke aanbouw naast het koor: u 10,65..17,8, tot v 8,33; zadeldak dwars op de as met de nok
// (43,0 m) op u 14,5, dakvlakken 0,95, topgevel naar het noorden.
const NAC=14.5,NAR=h(43.0),NAS=.95,NAV=8.33;
const northAnnex=roofed(rect(NU1-.1,CV+CA-.2,17.8,NAV),[[-NAS,0,NAR+NAS*NAC],[NAS,0,NAR-NAS*NAC]]);
// Zuidkant: lage verbinding (u 10,65..12,5) onder een flauw lessenaarsdak van 40,6 naar 39,4 m, en de
// sacristie (u 12,5..18,96, tot v -10,05, afgeschuinde zuidoosthoek) met schilddak: goot 40,6 m,
// dakvlakken 0,8, nok 43,2 m op u 15,7.
const LV=-9.55;
const link=roofed(rect(NU1-.1,LV,12.6,CV-CA+.2),[[0,.24,h(40.6)+.24*4.5]]);
const SV=-10.05,SE=h(40.6),SS=.8,SC=[18.96,-8.79];
const sacPoly=[[12.5,CV-CA+.2],[12.5,SV],[17.26,SV],SC,[18.96,CV-CA+.2]];
const sacristy=roofed(sacPoly,[face(-1,0,12.5,0,SE,SS),face(1,0,18.96,0,SE,SS),face(0,-1,0,SV,SE,SS),face(1.26,-1.69,17.26,SV,SE,SS)]);

// Toren (Wielders): schacht 7,0 x 7,04 m (u -21,3..-14,3) tot 59,6 m, kraag van 45 graden naar een
// overstek van 0,4 m, tentdak (vier vlakken van 70 graden) tot NAP +71,0 m (AHN 70,9 in een cel van
// 0,5 m, zonder kruis). Plint van ruwe steen 0,25 m vooruit tot 38,6 m.
const TU0=-21.3,TU1=-14.3,TC=(TU0+TU1)/2,TH2=3.52,TT=h(59.6),TO=.4;
const tower=union([
  prism(rect(TU0,-TH2,TU1,TH2),B,TT),
  hull([...sq(TC,0,3.5+.25,TH2+.25,B),...sq(TC,0,3.5+.25,TH2+.25,h(38.6)),...sq(TC,0,3.5,TH2,h(38.85))]),
  hull([...sq(TC,0,3.5,TH2,TT-.05),...sq(TC,0,3.5+TO,TH2+TO,TT+TO),...sq(TC,0,3.5+TO,TH2+TO,h(60.3))]),
  hull([...sq(TC,0,3.5+TO,TH2+TO,h(60.3)-.05),[TC,0,h(71.0)]]),
]);
// Dakruiter op de nok van het schip (u -0,75): vierkante lantaarn 1,5 m tot 55,8 m, tentdakje tot 57,6 m.
const DU=-.75;
const ridgeTurret=union([prism(rect(DU-.75,-.75,DU+.75,.75),NR-1.6,h(55.8)),hull([...sq(DU,0,.85,.85,h(55.8)-.05),...sq(DU,0,.85,.85,h(55.95)),[DU,0,h(57.6)]])]);
// Schoorstenen: op de oostgevel van het schip en op de sacristie bij het koor.
const chimneys=[prism(rect(9.7,-.85,10.6,.05),NR-1.5,h(55.2)),prism(rect(17.8,-8.85,18.7,-7.95),h(41.0),h(44.8))];
// Dakkapelletjes met zadeldakje (1,0 m breed): twee per zijde op het schip, één op het koor (zuid),
// één op het zuidschild van de sacristie.
const dormerOn=(u,s,vf,ridge,slope,w=1.0,hgt=1.3)=>{const zf=ridge-slope*vf,z0=zf-.35,z1=z0+hgt,vb=vf-1.6,p=[];
  for(const du of [-w/2,w/2])for(const v of [vb,vf])p.push([u+du,s*v,z0-.8],[u+du,s*v,z1]);
  for(const v of [vb,vf])p.push([u,s*v,z1+.55]);return hull(p)};
const dormers=[];
for(const s of [1,-1])for(const u of [-5.0,3.0])dormers.push(dormerOn(u,s,3.2,NR,NS));
dormers.push(dormerOn(15.0,-1,2.6,h(49.55),CS).translate([0,CV,0]));
{const zf=SE+SS*1.2,p=[];for(const du of [-.5,.5])for(const v of [SV+1.2,SV+2.8])p.push([15.7+du,v,zf-.9],[15.7+du,v,zf+.85]);p.push([15.7,SV+1.2,zf+1.35],[15.7,SV+2.8,zf+1.35]);dormers.push(hull(p))}

// Steunberen: zijbeuken (vier per zijde), hoeken van de pseudo-transepten, sluiting van het koor.
const bpro=(top,d=.75)=>[[-.3,B],[d,B],[d,top-2.0],[.3,top-.5],[-.3,top]];
const buttresses=[];
for(const s of [1,-1]){
  for(const u of [-14.3,-9.3,-4.65,-.1])buttresses.push(profile([u,s*AW],[0,s],.9,bpro(h(40.6),.6)));
  for(const u of [PU0+.45,PU1-.45])buttresses.push(profile([u,s*AW],[0,s],.9,bpro(h(41.8),.6)));
  buttresses.push(profile([CX+CT,CV+s*CA],[.4142,s],1.0,bpro(h(42.6),1.1)));
  buttresses.push(profile([CX+CA,CV+s*CT],[1,s*.4142],1.0,bpro(h(42.6),1.1)));
}
// Lisenen op de lichtbeuk tussen de ronde vensters, van het zijbeukdak tot de goot.
const lisenen=[];
for(const s of [1,-1])for(const u of [-10.0,-4.6,0,4.6,10.2])lisenen.push(profile([u,s*NW],[0,s],.8,[[-.3,h(43.5)],[.3,h(43.5)],[.3,NE],[-.3,NE]]));
// Portaaltjes met rondboogdeur in de westelijke zijbeuktravee (noord en zuid): 3,0 m breed, 0,45 m
// vooruit tot 39,6 m met een kraag van 45 graden.
const portals=[1,-1].map(s=>profile([-17.0,s*AW],[0,s],3.0,[[-.3,B],[.45,B],[.45,h(39.6)],[-.3,h(40.35)]]));

let solid=union([nave,westBay,aisle(1),aisle(-1),pseudo(1),pseudo(-1),choir,northAnnex,link,sacristy,tower,ridgeTurret,...chimneys,...dormers,...buttresses,...lisenen,...portals]);

const cuts=[];
for(const s of [1,-1]){
  // zijbeuken: vier vensters per zijde (rondboog met twee lichten, hier spits als nis)
  for(const u of [-11.8,-7.0,-2.4,2.05])cuts.push(niche([u,s*AW],[0,s],2.0,h(37.3),h(40.4)));
  // portaal: deur
  cuts.push(niche([-17.0,s*(AW+.45)],[0,s],1.7,B-.1,h(39.1)));
  // pseudo-transepten: groot venster met drie lichten en roos in de topgevel
  cuts.push(niche([PC,s*AW],[0,s],3.0,h(37.2),h(43.3)));
  // lichtbeuk: vier ronde vensters
  for(const u of [-7.3,-2.3,2.3,7.3])cuts.push(oculus([u,s*NW],[0,s],.75,h(46.6)));
  // westgevels van de zijbeuken: drie kleine vensters
  for(const v of [5.5,6.75,8.0])cuts.push(niche([AU0,s*v],[-1,0],.7,h(37.2),h(39.2),.3));
}
// noordelijke aanbouw: twee spitsboogvensters en een rond venster in de topgevel, venster in de oostgevel
for(const u of [13.6,15.4])cuts.push(niche([u,NAV],[0,1],.8,h(36.9),h(39.4),.3));
cuts.push(oculus([NAC,NAV],[0,1],.45,h(40.6),.3));
cuts.push(niche([17.8,6.4],[1,0],.9,h(37.0),h(39.4),.3));
// sacristie: twee vensters in de zuidgevel en één in de afgeschuinde hoek; lage verbinding: deur
for(const u of [14.0,16.0])cuts.push(niche([u,SV],[0,-1],1.0,h(37.0),h(39.6),.3));
cuts.push(niche([18.11,-9.42],[1.26,-1.69],.9,h(37.0),h(39.4),.3));
cuts.push(niche([11.6,LV],[0,-1],1.1,B-.1,h(38.6),.3));
// koorsluiting: drie hoge spitsboogvensters
cuts.push(niche([CX+CA,CV],[1,0],1.9,h(38.6),h(43.4)));
for(const s of [1,-1])cuts.push(niche([CX+(CA+CT)/2,CV+s*(CA+CT)/2],[1,s],1.7,h(38.6),h(43.2)));
// toren: per gevel kruisvormig galmgat, uurwerk, hoge spaarnis en klein spitsboogvenster; de oostgevel
// boven het dak van de westtravee alleen galmgat en uurwerk; westgevel onderin drie smalle vensters
for(const [n,c,full] of [[[0,1],[TC,TH2],1],[[0,-1],[TC,-TH2],1],[[-1,0],[TU0,0],1],[[1,0],[TU1,0],0]]){
  cuts.push(crossNiche(c,n,h(58.1)));
  cuts.push(oculus(c,n,.95,h(55.9),.3));
  if(full){cuts.push(niche(c,n,1.0,h(48.8),h(54.4)));cuts.push(niche(c,n,.8,h(46.4),h(48.0),.3))}
}
for(const v of [-1.2,0,1.2])cuts.push(niche([TU0,v],[-1,0],.7,h(41.0),h(43.6),.3));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Janskerk Nieuwstadt',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.25,
  groundSamplePoints:[[-16,10.2],[-6,10.2],[4,10.2],[14,9.1],[-16,-10.3],[-6,-10.3],[4,-10.3],[15,-10.8],[22.6,-.3],[20.5,4.5],[20.5,-5.0]],
  replacesBuildings:['NL.IMBAG.Pand.1711100000015602'],
  description:'Mergelstenen basiliek (13e eeuw) met lichtbeuk en dakruiter, zijbeuken met pseudo-transepten, 14e-eeuws koor met driezijdige sluiting, sacristie en noordelijke aanbouw, en de vierkante westtoren met tentdak van Wielders (1927-1933); oorsprong op de as midden in het schip, +X langs de as naar het koor (oostnoordoost).',
  realWorld:{groundNapM:35.8,modelZeroNapM:Z0,naveRidgeNapM:53.9,naveEavesNapM:48.5,aisleEavesNapM:41.65,westBayRidgeNapM:50.3,pseudoTranseptRidgeNapM:44.8,choirRidgeNapM:49.55,choirEavesNapM:44.0,sacristyRidgeNapM:43.2,northAnnexRidgeNapM:43.0,towerEavesNapM:60.3,towerTopNapM:71.0,ridgeTurretTopNapM:57.6,lengthM:43.1,widthM:19.1},
  sources:['https://nl.wikipedia.org/wiki/Sint-Janskerk_(Nieuwstadt)','https://www.wikidata.org/wiki/Q2112395','https://monumentenregister.cultureelerfgoed.nl/monumenten/34954','https://www.openstreetmap.org/way/455152436','https://commons.wikimedia.org/wiki/Category:Sint-Janskerk,_Nieuwstadt','https://service.pdok.nl/lv/bag/wfs/v2_0','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1711100000015602','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
