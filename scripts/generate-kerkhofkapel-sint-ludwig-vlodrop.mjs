// Kerkhofkapel Sint Ludwig in Vlodrop-Station, rijksmonument 524086.
// De lokale +X-as wijst van de blinde kerkhofgevel naar de hoofdingang.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale,
  toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "kerkhofkapel-sint-ludwig-vlodrop";
const ORIGIN = [208382,352118];
const ANGLE = -30.10*Math.PI/180;
const AXIS = [Math.cos(ANGLE),Math.sin(ANGLE)];
const GROUND = 79.4886;
const BASE = -.43;
const RIDGE = 88.33;
const TIP = 93.6575;
const FRONT = 3.451;
const BACK = -4.646;
const SOUTH = -3.933;
const NORTH = 4.250;
const z = nap=>nap-GROUND;

const longPlan = [[BACK,-1.891],[-3.24,-1.891],[1.61,-1.835],[FRONT,-1.835],
  [FRONT,2.234],[1.58,2.234],[-2.86,2.339],[BACK,2.339]];
const crossPlan = [[-3.286,SOUTH],[1.653,SOUTH],[1.653,-1.805],[1.607,2.205],
  [1.607,NORTH],[-2.899,NORTH],[-2.899,2.285],[-3.286,-1.855]];
const longPlanes = [[0,1.744,RIDGE-.064*1.744],[0,-1.744,RIDGE+.064*1.744]];
const shortPlanes = [[1.725,-.046,RIDGE+.997*1.725],[-1.725,.046,RIDGE-.997*1.725]];
function gabledArm(plan,planes) {
  return planes.reduce((solid,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(plan,BASE,z(100)));
}
const longitudinal=gabledArm(longPlan,longPlanes);
const transverse=gabledArm(crossPlan,shortPlanes);

// De betonnen achthoek volgt het zichtbare bordes aan de voordeur en
// sluit op de zijden en de achterzijde tegen de stenen sokkel aan.
const foundation = [[-4.91,-2.46],[-3.52,-4.31],[1.90,-4.31],[4.06,-2.22],
  [4.06,2.48],[1.90,4.61],[-3.46,4.61],[-4.91,2.56]];
const parts=[longitudinal,transverse,prism(foundation,BASE,z(79.572))];
const cuts=[];

function facePlan(c,n,depth0,depth1,v0,v1) {
  const [x,y]=c,[nx,ny]=n;
  return ccw([[depth0,v0],[depth1,v0],[depth1,v1],[depth0,v1]]
    .map(([depth,v])=>[x+nx*depth-ny*v,y+ny*depth+nx*v]));
}
function towardsFace(profile,c,normal,offset,depth,taper) {
  const [x,y]=c,[a,b]=normal;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth)
    .transform([-b,a,0,0, 0,0,1,0, -a,-b,-taper,0,
      x+a*offset,y+b*offset,taper*offset,1]);
}
function cut(profile,c,normal,depth,sill) {
  const overlap=.067;
  cuts.push(towardsFace(profile,c,normal,overlap,depth+overlap,1.24)
    .trimByPlane([0,0,1],z(sill)));
}
function arch(width,sill,spring,apex) {
  const section=[[-width/2,z(sill)],[width/2,z(sill)]];
  for(let i=0;i<=18;i++) {
    const u=Math.cos(Math.PI*i/18);
    const curve=Math.sqrt(Math.max(0,1-((Math.abs(u)+.54)/1.54)**2));
    section.push([u*width/2,z(spring)+(apex-spring)*curve/Math.sqrt(1-(.54/1.54)**2)]);
  }
  return section;
}
function round(radius,center) {
  return Array.from({length:28},(_,i)=>{
    const t=i*Math.PI/14;
    return [radius*Math.cos(t),z(center)+radius*Math.sin(t)];
  });
}
function relief(c,n,width,out,sill,head,inset=-.14) {
  const poly=(d)=>facePlan(c,n,inset,d,-width/2,width/2);
  return hull([...ring3(poly(-.014),z(sill-out-.04)),...ring3(poly(out),z(sill)),
    ...ring3(poly(out),z(head))]);
}

// De zichtbare kopgevels hebben dezelfde ronde topvensters, maar de
// kerkhofgevel blijft eronder gesloten. Het front heeft het enige portaal.
const heads=[
  {c:[FRONT,.058],n:[1,0],corners:[[FRONT,-1.835],[FRONT,2.234]],width:4.069},
  {c:[BACK,.074],n:[-1,0],corners:[[BACK,2.339],[BACK,-1.891]],width:4.230},
  {c:[-.894,NORTH],n:[0,1],corners:[[1.607,NORTH],[-2.899,NORTH]],width:4.506},
  {c:[-1.106,SOUTH],n:[0,-1],corners:[[-3.286,SOUTH],[1.653,SOUTH]],width:4.939},
];
cut(arch(1.70,79.595,82.48,83.48),heads[0].c,heads[0].n,.226,79.595);
cut(arch(1.42,79.595,82.41,83.27),heads[0].c,heads[0].n,.535,79.595);
for(const {c,n} of heads.slice(2)) {
  cut(arch(1.26,80.772,82.33,83.45),c,n,.348,80.772);
  parts.push(relief(c,n,1.49,.129,80.66,80.774));
}
for(const {c,n} of heads) {
  cut(round(.566,85.746),c,n,.143,85.180);
  cut(round(.463,85.746),c,n,.348,85.283);
}
parts.push(relief(heads[0].c,heads[0].n,1.76,.24,79.565,79.672));

// Acht hoektorens in gemetselde geledingen met twee schuin oplopende
// cementkappen. De hoofdkapen lopen uit in het muurvlak.
for(const {n,corners} of heads) {
  for(const [i,p] of corners.entries()) {
    const sign=i===0?-1:1;
    const outline=(inside,outside,outer,inner)=>facePlan(p,n,inside,outside,
      Math.min(outer*sign,-inner*sign),Math.max(outer*sign,-inner*sign));
    const foot=outline(-.34,.318,.183,.405);
    const mid=outline(-.315,.166,.087,.380);
    const top=outline(-.27,-.036,-.018,.341);
    parts.push(prism(foot,BASE,z(81.378)));
    parts.push(hull([...ring3(foot,z(81.353)),...ring3(mid,z(81.699))]));
    parts.push(prism(mid,z(81.644),z(83.154)));
    parts.push(hull([...ring3(mid,z(83.127)),...ring3(top,z(83.462))]));
  }
}

// Het getrapte metselwerk langs de topgevels blijft leesbaar in reliëf.
for(const [i,{c,n,width}] of heads.entries()) {
  const pair=i<2?longPlanes:shortPlanes;
  for(const offset of [0,.38,-.38,.73,-.73,1.09,-1.09,1.43,-1.43,1.71,-1.71]) {
    if(Math.abs(offset)+.12>width/2) continue;
    const p=[c[0]-n[1]*offset,c[1]+n[0]*offset];
    const upper=Math.min(...pair.map(([a,b,d])=>a*p[0]+b*p[1]+d))-.255;
    const length=offset===0?.73:.51;
    parts.push(relief(p,n,.235,.146,upper-length,upper));
  }
}

// Een smalle dakvoet volgt ieder zichtbaar recht muurvlak van de armen.
function cornice(a,b,planes) {
  const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),nx=dy/l,ny=-dx/l;
  const corners=[a,b].flatMap(([x,y])=>{
    const eave=Math.min(...planes.map(([u,v,c])=>u*x+v*y+c));
    return [[x-.026*nx,y-.026*ny,z(eave-.333)],[x+.106*nx,y+.106*ny,z(eave-.132)],
      [x+.106*nx,y+.106*ny,z(eave-.058)],[x-.077*nx,y-.077*ny,z(eave+.098)]];
  });
  return hull(corners);
}
for(const [a,b] of [[[BACK+.015,-1.891],[-3.385,-1.891]], [[1.669,-1.835],[FRONT-.013,-1.835]],
  [[FRONT-.013,2.234],[1.635,2.234]],[[-2.959,2.339],[BACK+.015,2.339]]]) {
  parts.push(cornice(a,b,longPlanes));
}
for(const [a,b] of [[[1.653,SOUTH+.014],[1.653,-1.918]],[[1.607,2.283],[1.607,NORTH-.014]],
  [[-2.899,NORTH-.014],[-2.899,2.394]],[[-3.286,-1.927],[-3.286,SOUTH+.014]]]) {
  parts.push(cornice(a,b,shortPlanes));
}

// De vierkante dakruiter komt door de kruising. Vier verzonken
// galmvelden en de tweemaal hellende, teruglopende leien spits.
const rider=[-.974,.061];
const riderHalf=.833;
const square=half=>rect(rider[0]-half,rider[1]-half,rider[0]+half,rider[1]+half);
function squareCap(bottom,top,r0,r1) {
  return hull([...ring3(square(r0),z(bottom)),...ring3(square(r1),z(top))]);
}
parts.push(prism(square(riderHalf),z(86.67),z(90.744)));
parts.push(squareCap(90.441,90.783,.826,1.054));
parts.push(squareCap(90.767,91.19,1.035,.752));
parts.push(squareCap(91.176,92.9,.751,.402));
parts.push(squareCap(92.891,TIP,.401,.286));
for(const n of [[1,0],[0,1],[-1,0],[0,-1]]) {
  const c=[rider[0]+n[0]*riderHalf,rider[1]+n[1]*riderHalf];
  for(const bottom of [89.252,89.650,90.048]) {
    const w=1.204;
    cut([[-w/2,z(bottom)],[w/2,z(bottom)],[w/2,z(bottom+.304)],[-w/2,z(bottom+.304)]],
      c,n,.228,bottom);
  }
}

const chapel=union(parts).subtract(union(cuts)).simplify(.00065);
if(chapel.status()!=="NoError" || chapel.decompose().length!==1 || chapel.genus()!==0) {
  const pieces=chapel.decompose().map(part=>({volume:part.volume(),bounds:part.boundingBox()}));
  throw new Error(`Ongesloten volume ${chapel.status()} genus ${chapel.genus()} ${JSON.stringify(pieces)}`);
}
await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kapel",chapel]],
  catalog:{
    name:"Kerkhofkapel Sint Ludwig Vlodrop",origin:ORIGIN,xAxis:AXIS,groundOffsetMetres:0,
    groundSamplePoints:[[3.96,.14],[4.01,-1.15],[4.01,1.58],[2.46,-2.61],[2.53,2.85],[1.61,4.82],[-1.12,4.95],[-3.4,4.36],[-4.08,2.88],[-5.20,1.04],[-5.09,-.26],[-4.47,-2.65],[-3.52,-4.59],[-.81,-4.87],[1.57,-4.63],[2.21,-3.69]],
    replacesBuildings:["NL.IMBAG.Pand.1669100000238314"],
    description:"Kruisvormige begraafplaatskapel uit 1906–1909 met een met leien gedekte vierkante dakruiter, acht gelede steunberen en vier oculi.",
    realWorld:{groundNapM:GROUND,ridgeNapM:RIDGE,spireTipNapM:TIP},
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/524086",
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/524086",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/vlodrop/begraafplaatskapel-st-ludwig",
      "https://www.online-begraafplaatsen.nl/begraafplaats/2978/Kloosterbegraafplaats-St-Ludwig-Vlodrop",
      "https://commons.wikimedia.org/wiki/Category:Sint-Ludwigkapel_(Vlodrop-Station)",
      "https://www.dodenakkers.nl/limburg/vlodrop-begraafplaats-sint-ludwig.html",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1669100000238314",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    ],
  },
});
if(flag("--scale",undefined)===undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const factor=scale/100;
  const file=`${SLUG}-1-100.stl`;
  const solid=chapel.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(solid,`NederPrint ${SLUG} 1:100 mm Z-up`);
  await writeFile(path.join(dir,file),buffer);
  const manifestPath=path.join(dir,`${SLUG}.json`);
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=[`${SLUG}-1-1000.stl`,file];
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
