// Sint-Stephanuskerk te Stevensweert, rijksmonument 34890.
// +X loopt vanaf de ingang aan het plein in het zuiden naar het koor.
import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile,writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG="sint-stephanuskerk-stevensweert";
const ORIGIN=[187008,349292];
const ROTATION=90.178*Math.PI/180;
const AXIS=[Math.cos(ROTATION),Math.sin(ROTATION)];
const GROUND=25.6815;
const BASE=-.50;
const z=nap=>nap-GROUND;

// BAG (CC BY 4.0), contour RD getransformeerd naar de gebouwassen.
const BAG=[[-19.731,-4.794],[-1.800,-4.793],[-1.800,-9.852],[7.098,-9.852],[7.101,-11.291],
  [11.500,-11.293],[11.499,-9.792],[14.650,-9.791],[14.649,-4.892],[16.957,-2.754],
  [22.057,-2.758],[22.062,3.992],[16.861,3.997],[14.714,6.249],[9.154,6.255],
  [9.156,7.972],[9.159,10.485],[-1.841,10.495],[-1.844,8.006],[-1.845,6.345],
  [-19.735,6.361],[-19.737,4.771],[-23.007,4.774],[-23.015,-3.282],[-19.754,-3.234]];
const FOOTPRINT=new CrossSection([ccw(BAG)]);

function roofed(outline,planes) {
  const section=new CrossSection([ccw(outline)]).offset(.024,"Square").intersect(FOOTPRINT);
  const solid=Manifold.extrude(section,z(56)-BASE).translate([0,0,BASE]);
  return planes.reduce((part,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return part.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },solid);
}

function loft(stages) {
  return union(stages.slice(1).map(([z1,last],i)=>{
    const [z0,first]=stages[i];
    return hull([...ring3(first,z(z0)),...ring3(last,z(z1))]);
  }));
}

function planBox([x,y],halfX,halfY=halfX) {
  return rect(x-halfX,y-halfY,x+halfX,y+halfY);
}

function octagon([x,y],apothem,corner=apothem*(2-Math.SQRT2)) {
  return [[x-apothem,y-apothem+corner],[x-apothem+corner,y-apothem],
    [x+apothem-corner,y-apothem],[x+apothem,y-apothem+corner],
    [x+apothem,y+apothem-corner],[x+apothem-corner,y+apothem],
    [x-apothem+corner,y+apothem],[x-apothem,y+apothem-corner]];
}

function roofHeight(planes,x,y) {
  return Math.min(...planes.map(([a,b,c])=>a*x+b*y+c));
}

function cornice(a,b,outward,planes,projection=.32,depth=.46) {
  const corners=[];
  for(const [x,y] of [a,b]) {
    const top=roofHeight(planes,x,y);
    const point=(shift,height)=>[x+shift*outward[0],y+shift*outward[1],z(top+height)];
    corners.push(point(-.19,-depth-.13),point(-.19,.015),point(projection,.015),point(projection*.72,-.15));
  }
  return hull(corners);
}

function gableMould(x,minY,midY,maxY,planes) {
  return [[minY,midY],[midY,maxY]].map(([p,q])=>
    cornice([x,p],[x,q],[-1,0],planes,.24,.46));
}

function recess(profile,depth,minHeight,x,y,inward) {
  const overlap=.041, incline=1.94;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth+overlap)
    .transform([0,1,0,0,0,0,1,0,1,0,-incline,0,-overlap,0,incline*overlap,1])
    .trimByPlane([0,0,1],z(minHeight))
    .rotate([0,0,inward]).translate([x,y,0]);
}

function archProfile(width,sill,spring,tip) {
  const r=width/2, profile=[[-r,z(sill)],[r,z(sill)]];
  for(let i=0;i<=14;i++){
    const t=i*Math.PI/14;
    profile.push([r*Math.cos(t),z(spring+(tip-spring)*Math.sin(t))]);
  }
  return profile;
}

function arch(x,y,inward,width,sill,spring,tip,depth) {
  return recess(archProfile(width,sill,spring,tip),depth,sill+.012,x,y,inward);
}

function panel(x,y,inward,width,sill,tip,depth) {
  return recess(rect(-width/2,z(sill),width/2,z(tip)),depth,sill+.012,x,y,inward);
}

function oculus(x,y,inward,width,height,verticalRadius,depth) {
  const outline=circle([0,0],1,20).map(([a,b])=>[a*width/2,z(height+b*verticalRadius)]);
  return recess(outline,depth,height-verticalRadius+.009,x,y,inward);
}

function alongEdge([x0,y0],[x1,y1]) {
  const [dx,dy]=[x1-x0,y1-y0];
  const n=Math.hypot(dx,dy);
  return [(x0+x1)/2+dy*.044/n,(y0+y1)/2-dx*.044/n,Math.atan2(dx,-dy)*180/Math.PI];
}

function frontRelief(profile,x,cy,projection) {
  const points=profile.map(([u,nap])=>[u,z(nap)]);
  return Manifold.extrude(new CrossSection([ccw(points)]),projection+.12)
   .transform([0,1,0,0,0,0,1,0,-1,0,1.30,0,x+.12,cy,-.156,1]);
}

// Dakvergelijkingen uit AHN-DSM 0,5 m. De randen volgen lokaal de BAG,
// luchtfoto en het werkelijk in de webshop aanwezige PDOK-model.
const PORT_ROOF=[[.03937,.47313,35.87415],[-.00894,-.44584,35.52015]];
const EXTENSION_ROOF=[[.00292,.45167,37.04969],[-.00448,-.45921,37.65724]];
const NAVE_ROOF=[[-.00968,1.11289,39.94338],[-.01639,-1.04019,41.20825],[1.02071,.00578,47.97472]];
const CHOIR_ROOF=[[.01638,1.08225,39.73398],[.02501,-1.09918,41.17129],
  [-1.40905,-.01189,58.34743],[-.72,-.66,49.94],[-.49,.50,45.17]];
const WEST_ROOF=[[1.00062,.01636,36.65777],[-1.07379,-.01885,44.60261],[.03734,-1.25547,47.60988]];
const EAST_ROOF=[[1.04427,.00023,36.86446],[-1.06232,.11048,45.08119],[.01622,1.1504,45.87592]];
const REAR_ROOF=[[-.01331,-.66367,35.54819],[-.0458,.67345,35.29862],[-.74805,-.00257,49.18031]];
const LOW_ROOF=[[-.02835,.91045,38.45256],[-.934,-.023,43.04],[1.08,-.021,22.69]];
const parts=[
  Manifold.extrude(FOOTPRINT.offset(-.003,"Square"),z(27.27)-BASE).translate([0,0,BASE]),
  roofed(rect(-23.037,-3.35,-19.67,4.81),PORT_ROOF),
  roofed(rect(-19.78,-4.80,-10.07,6.36),EXTENSION_ROOF),
  roofed(rect(-12.78,-4.80,3.62,6.36),NAVE_ROOF),
  roofed(rect(3.43,-4.92,17.04,6.30),CHOIR_ROOF),
  roofed(rect(-1.85,.49,9.17,10.495),WEST_ROOF),
  roofed([[-1.815,-9.862],[7.108,-9.862],[7.12,-11.28],[8.46,-11.28],
    [9.59,-8.12],[9.59,.48],[-1.81,.48]],EAST_ROOF),
  roofed(rect(16.85,-2.76,22.067,4.0),REAR_ROOF),
  roofed([[7.07,-11.293],[11.51,-11.293],[11.515,-9.784],[14.652,-9.785],[14.663,-4.87],
    [8.14,-4.87],[7.07,-8.7]],LOW_ROOF),
  roofed(rect(3.35,-.3,4.35,1.3),CHOIR_ROOF.slice(0,2)),
  prism(rect(9.02,6.11,9.20,6.27),BASE,z(34.85)),
  // Het kleine bordes voor de deur is één geheel met het metselwerk.
  prism(rect(-23.45,-1.07,-22.87,2.52),BASE,z(25.86)),
];

// Goten en de twee voorste, in hoogte verspringende puntgevelranden.
const edges=[
  [[-23.008,-3.27],[-19.75,-3.23],[0,-1],PORT_ROOF],
  [[-23.004,4.77],[-19.73,4.77],[0,1],PORT_ROOF],
  [[-19.71,-4.79],[-12.59,-4.79],[0,-1],EXTENSION_ROOF],
  [[-19.71,6.36],[-11.96,6.36],[0,1],EXTENSION_ROOF],
  [[-12.47,-4.79],[-1.89,-4.79],[0,-1],NAVE_ROOF],
  [[-11.89,6.35],[-1.96,6.35],[0,1],NAVE_ROOF],
  [[-1.77,6.26],[-1.77,10.36],[-1,0],WEST_ROOF],
  [[-1.84,10.483],[9.152,10.483],[0,1],WEST_ROOF],
  [[9.153,6.27],[9.153,10.48],[1,0],WEST_ROOF],
  [[-1.795,-4.86],[-1.795,-9.85],[-1,0],EAST_ROOF],
  [[-1.795,-9.847],[7.09,-9.847],[0,-1],EAST_ROOF],
  [[9.19,6.249],[14.714,6.249],[0,1],CHOIR_ROOF],
  [[14.714,6.249],[16.861,3.997],[.725,.689],CHOIR_ROOF],
  [[14.649,-4.892],[16.957,-2.754],[.68,-.73],CHOIR_ROOF],
  [[17.1,3.996],[22.06,3.996],[0,1],REAR_ROOF],
  [[17.17,-2.754],[22.058,-2.754],[0,-1],REAR_ROOF],
  [[22.056,-2.750],[22.056,3.982],[1,0],REAR_ROOF],
];
for(const [a,b,normal,planes] of edges) parts.push(cornice(a,b,normal,planes));
parts.push(...gableMould(-23.009,-3.273,.746,4.77,PORT_ROOF));
parts.push(...gableMould(-19.731,-4.788,.693,6.354,EXTENSION_ROOF));

// Bakstenen hoekpilasters. Verdiepingen komen samen langs de schuine kraag van het kapiteel.
function pilaster(x,y,size,top) {
  const profile=planBox([x,y],size*.50);
  return loft([[GROUND+BASE,profile],[top-.93,profile],[top-.71,planBox([x,y],size*.57)],
    [top-.55,planBox([x,y],size*.57)],[top-.37,profile],[top,profile]]);
}
for(const [x,y,width,height] of [
  [-22.89,-3.08,.67,33.72],[-22.89,4.55,.67,33.72],[-19.56,-4.57,.70,34.49],[-19.56,6.16,.70,34.49],
  [-1.64,10.26,.68,35.25],[8.95,10.26,.68,35.25],[-1.62,-9.64,.68,35.19],[7.10,-9.69,.67,35.0],
  [14.55,6.02,.66,35.46],[16.71,3.89,.63,35.08],[14.57,-4.77,.66,35.27],[16.73,-2.66,.61,34.94],
]) parts.push(pilaster(x,y,width,height));

// Stenen schouderornamenten bij de overgang van de oudere kerk naar de verlenging.
for(const [x,y] of [[-12.33,6.29],[-12.36,-4.72]]){
  const center=[x,y];
  parts.push(loft([[GROUND+BASE,planBox(center,.38)],[35.42,planBox(center,.38)],[35.56,planBox(center,.44)],[35.82,planBox(center,.34)],
    [36.16,octagon(center,.38)],[36.36,octagon(center,.25)],[36.65,octagon(center,.225)]]));
}

// Dakkapellen op beide dwarsschilden en op het achterschild van het koor.
function dormer(x,y,outward,w,foot,top) {
  const a=outward*Math.PI/180;
  const [nx,ny]=[Math.cos(a),Math.sin(a)];
  const pt=(p,q,h)=>[x+p*nx-q*ny,y+p*ny+q*nx,z(h)];
  return hull([pt(-.67,-w/2,foot),pt(-.67,w/2,foot),pt(.43,-w/2,foot),pt(.43,w/2,foot),
    pt(-.67,-w/2,top-.36),pt(-.67,w/2,top-.36),pt(.43,-w/2,top-.36),pt(.43,w/2,top-.36),
    pt(-.59,0,top),pt(.52,0,top)]);
}
parts.push(
  dormer(6.03,8.18,90,.98,34.8,38.12),
  dormer(6.03,-8.52,-90,.94,34.6,37.13),
  dormer(15.89,.52,0,.92,34.10,37.19),
);

// Vierkante houten geveltoren met uitbuigende helm, korte hals en achtkante naald.
const TOWER=[-7.244,.766];
const SPIRE_TIP=53.31;
parts.push(loft([
  [36.62,planBox(TOWER,1.99)],[42.91,planBox(TOWER,1.99)],[43.29,planBox(TOWER,2.25)],
  [43.46,planBox(TOWER,2.25)],[43.92,octagon(TOWER,1.82,.31)],[44.47,octagon(TOWER,1.54,.48)],
  [45.12,octagon(TOWER,1.40,.53)],[45.80,octagon(TOWER,1.28)],[46.37,octagon(TOWER,1.035)],
  [46.67,octagon(TOWER,.89)],[47.03,octagon(TOWER,1.05)],[47.19,octagon(TOWER,1.03)],
  [47.48,octagon(TOWER,.88)],[49.34,octagon(TOWER,.60)],[51.14,octagon(TOWER,.35)],
  [52.31,octagon(TOWER,.286)],[SPIRE_TIP,octagon(TOWER,.260)],
]));

// Klokgeveltje: lage krullijsten rond het ovale bovenlicht en een kleine
// gemetselde frontonrand boven de ondiepe beeldnis.
const FRONT=-23.018, FRONT_CENTER=.742;
for(const sign of [-1,1]){
  const curve=[[.72,31.04],[1.20,31.02],[1.53,31.17],[1.80,31.45],[1.93,31.83],
    [2.00,32.20],[1.77,32.21],[1.70,31.86],[1.56,31.54],[1.34,31.33],[1.11,31.25],[.72,31.24]]
    .map(([u,nap])=>[sign*u,nap]);
  parts.push(frontRelief(curve,FRONT,FRONT_CENTER,.14));
}
parts.push(frontRelief([[-.87,33.53],[-.87,33.74],[-.38,33.74],[0,34.07],[.38,33.74],[.87,33.74],
  [.87,33.53],[.33,33.53],[0,33.82],[-.33,33.53]],FRONT,FRONT_CENTER,.15));

const cuts=[
  arch(FRONT,FRONT_CENTER,0,3.18,25.85,28.28,28.87,.26),
  arch(FRONT+.165,FRONT_CENTER,0,2.70,25.86,28.24,28.60,.69),
  oculus(FRONT,FRONT_CENTER,0,1.57,29.88,.55,.63),
  oculus(FRONT,-1.61,0,1.09,31.90,.535,.52),
  oculus(FRONT,3.09,0,1.09,31.90,.535,.52),
  arch(FRONT,FRONT_CENTER,0,.91,31.98,32.75,33.10,.56),
];

// Segmentboogramen in de oudere delen en twee rijen kleinere vensters in de verlenging.
for(const side of [-1,1]) {
  const facade=side>0?6.37:-4.81, inward=-90*side;
  for(const u of [-12.83,-8.82,-4.47]) cuts.push(arch(u,facade,inward,1.50,28.69,33.10,33.40,.63));
  for(const u of [-17.96,-15.58]) for(const [sill,top] of [[26.57,28.29],[31.00,32.69]]) {
    cuts.push(arch(u,facade,inward,.94,sill,top-.20,top,.48));
  }
  const end=side>0?10.51:-9.876;
  for(const u of [1.01,6.08]) cuts.push(arch(u,end,inward,1.48,28.25,33.26,33.57,.65));
}
cuts.push(arch(11.57,6.274,-90,1.48,28.75,33.22,33.54,.57));
cuts.push(arch(11.29,-4.920,90,1.30,32.01,33.03,33.45,.54));
for(const [a,b] of [[[14.649,-4.892],[16.957,-2.754]],[[16.861,3.997],[14.714,6.249]]]){
  const [x,y,inward]=alongEdge(a,b);
  cuts.push(arch(x,y,inward,1.68,28.62,33.14,33.48,.69));
}
for(const [outward, y] of [[-1,-2.772],[1,4.010]]){
  cuts.push(arch(19.01,y,-90*outward,.91,29.31,31.06,31.29,.43));
  cuts.push(arch(19.05,y,-90*outward,.93,25.86,27.50,27.78,.53));
}
cuts.push(panel(10.21,-11.315,90,.98,25.87,27.81,.50));
cuts.push(arch(13.14,-9.809,90,.83,26.67,27.83,28.0,.38));

const [tx,ty]=TOWER;
cuts.push(oculus(tx-2.014,ty,0,1.33,42.15,.59,.19));
for(const [degrees,limit] of [[0,41.0],[90,42.15],[180,41.41],[270,42.15]]){
  const a=degrees*Math.PI/180;
  for(const q of [-.67,.67]){
    const x=tx+2.012*Math.cos(a)-q*Math.sin(a),y=ty+2.012*Math.sin(a)+q*Math.cos(a);
    cuts.push(panel(x,y,degrees+180,.55,limit-1.25,limit,.40));
  }
}

let solid=union(parts).subtract(union(cuts)).simplify(.003);
solid=union(solid.decompose().filter(part=>part.volume()>.001)).simplify(.003);
if(solid.status()!=="NoError"||solid.decompose().length!==1||solid.volume()<=0){
  throw new Error("Onbruikbare kerkgeometrie "+solid.status());
}

const STANDALONE_SCALES=[100,1000];
const requestedScale=flag("--scale",undefined);
if(!Number.isFinite(scale)||scale<=0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug:SLUG,base:BASE,nodes:[["building:kerk",solid]],
  catalog:{
    name:"Sint-Stephanuskerk Stevensweert",
    origin:ORIGIN,xAxis:AXIS,groundOffsetMetres:0,
    groundSamplePoints:[[-24.749,.327],[-20.229,6.813],[4.785,11.235],[7.212,-12.273],[11.774,7.714],[22.751,.179],[-12.773,-7.210]],
    replacesBuildings:["NL.IMBAG.Pand.1641100001080895"],
    description:"Classicistische kruiskerk uit 1781 met zuidelijke uitbreiding uit 1948, dubbel front, schilddaken, houten geveltoren met helmdak en achtkante naald, kooraansluiting en twee sacristiedelen.",
    realWorld:{groundNapM:GROUND,mainRidgeNapM:40.9,woodentowerEaveNapM:43.46,towerRoofTipNapM:SPIRE_TIP},
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/34890",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/stevensweert/stephanus",
      "https://www.dbnl.org/tekst/_voo016voor14_01/_voo016voor14_01_0041.php",
      "https://commons.wikimedia.org/wiki/Category:Sint_Stefanuskerk,_Stevensweert",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    ],
  },
});

if(requestedScale===undefined){
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale=STANDALONE_SCALES.find(target=>target!==scale);
  const file=SLUG+"-1-"+otherScale+".stl";
  const factor=scale/otherScale;
  const printSolid=solid.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(printSolid,"NederPrint "+SLUG+" 1:"+otherScale+" mm Z-up");
  await writeFile(path.join(dir,file),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=STANDALONE_SCALES.map(target=>SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
