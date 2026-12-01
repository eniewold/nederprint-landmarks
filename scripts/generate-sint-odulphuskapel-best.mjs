// Sint-Odulphuskapel, voorheen Nazarethkapel, in Best (Willem van Aalst, 1922).
// De huidige glazen voorpui uit 2021 is zichtbaar als groot verdiept gevelvlak.
import { Manifold, CrossSection, ccw, flag, hull, prism, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG="sint-odulphuskapel-best";
const ORIGIN=[155367,391337];
const ROT=-55.32*Math.PI/180;
const AXIS=[Math.cos(ROT),Math.sin(ROT)];
const GROUND=16.22;
const BASE=-.58;
const z=nap=>nap-GROUND;

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function capped(part, roof) {
  return roof.reduce((solid,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(part,BASE,z(40)));
}




const roofs=[[.001,.991,30.021],[.001,-.993,39.469]];
const nave=capped(rectangle(-24.045,.14,-1.62,11.22),roofs);

function endProfile(outline,from,to){
  return Manifold.extrude(new CrossSection([ccw(outline.map(([y,nap])=>[y,z(nap)]))]),to-from)
    .transform([0,1,0,0,0,0,1,0,1,0,0,0,from,0,0,1]);
}

const facade=endProfile([[-1.66,GROUND+BASE],[11.25,GROUND+BASE],[11.25,28.76],
  [5.51,34.83],[5.40,35.88],[5.23,36.57],[5.23,37.18],[4.77,37.83],
  [4.23,37.18],[4.23,36.56],[4.06,35.88],[3.96,34.83],[-1.66,28.76]],-24.30,-23.14);

const choirLink=capped([[-.31,.43],[3.4,.74],[5.23,1.58],[5.46,7.99],
  [3.39,8.71],[-.25,9.20]],[[-.074,.957,25.744],[-.078,-.962,34.849]]);
const apseCentre=[3.45,4.77],rx=4.57,ry=4.24;
function apseRing(h,f){
  return Array.from({length:25},(_,i)=>{
    const a=-Math.PI/2+i*Math.PI/24;
    return [apseCentre[0]+rx*f*Math.cos(a),apseCentre[1]+ry*f*Math.sin(a),z(h)];
  });
}
const apseWall=prism(apseRing(25.15,.975).map(([x,y])=>[x,y]),BASE,z(25.28));
const apseFlare=hull([...apseRing(25.10,.970),...apseRing(25.47,1)]);
const apseRoof=hull([...apseRing(25.47,1),[3.18,4.76,z(30.22)],[3.17,4.75,z(30.05)]]);

const serviceWing=capped([[3.80,-23.82],[16.29,-23.80],[16.29,8.43],
  [14.86,8.43],[14.86,11.51],[4.87,11.49],[3.84,8.65],[3.84,-3.39],
  [3.53,-3.39],[3.55,-4.75],[3.80,-6.8]],[[0,0,19.60]]);
const lowRoof=capped([[5.12,-22.46],[16.28,-22.36],[16.28,-6.79],[6.26,-6.42],[5.09,-8.60]],[
  [.361,.007,20.531],[-.341,-.003,28.121],[.001,.371,30.576],[.013,-.347,19.945],
]);
const southChamber=capped([[-.73,-3.39],[3.84,-3.36],[4.92,-2.16],[4.40,-1.02],
  [2.67,1.26],[-.66,1.18]],[[-1.15,.052,25.317],[.016,1.258,25.141],[-.04,-.058,23.57]]);
const northChamber=capped([[-.56,8.93],[2.76,8.30],[4.94,11.63],[3.83,11.74],
  [3.56,12.97],[-.55,12.98]],[[1.216,-.068,22.485],[-1.193,-.06,25.988],[-.005,-1.226,36.676]]);
const entrance=endProfile([[2.89,GROUND+BASE],[6.64,GROUND+BASE],[6.64,20.70],
  [4.77,22.55],[2.89,20.70]],-24.95,-23.32);
const detailing=[];
for(const [x,y,side] of [[-19.00,-1.62,-1],[-14.37,-1.62,-1],[-9.73,-1.62,-1],[-5.10,-1.62,-1],
  [-19.03,11.22,1],[-14.40,11.22,1],[-9.78,11.22,1],[-5.13,11.22,1],[-.62,11.22,1]]){
  const outer=y+side*.77,inner=y-side*.16;
  detailing.push(capped(rectangle(x-.456,x+.456,Math.min(inner,outer),Math.max(inner,outer)),
    [[0,-side*.82,27.56+side*y*.82]]));
}
for(const [x,y,side] of [[-16.04,7.75,1],[-8.26,7.75,1],[-16.12,1.78,-1],[-8.18,1.80,-1]]){
  const face=y+side*.86,back=y-side*1.10;
  detailing.push(capped(rectangle(x-.72,x+.72,Math.min(face,back),Math.max(face,back)),
    [[1.14,0,33.75-x*1.14],[-1.14,0,33.75+x*1.14],[0,side*.30,33.60-side*y*.30]]));
}
for(const depth of [[-25.82,16.37],[-25.49,16.54],[-25.19,16.69]]){
  detailing.push(prism(rectangle(depth[0],-24.71,2.88,6.65),BASE,z(depth[1])));
}

function rebate(cx,cy,angle,width,low,spring,apex,depth,power=1) {
  const half=width/2;
  const outline=[[-half,z(low)],[half,z(low)]];
  for(let i=0;i<=12;i++){
    const t=i*Math.PI/12;
    outline.push([half*Math.cos(t),z(spring+(apex-spring)*Math.sin(t)**power)]);
  }
  const ix=Math.cos(angle),iy=Math.sin(angle),overlap=.16,bevel=1.38;
  return Manifold.extrude(new CrossSection([ccw(outline)]),depth+overlap)
    .transform([-iy,ix,0,0,0,0,1,0,ix,iy,-bevel,0,
      cx-overlap*ix,cy-overlap*iy,overlap*bevel,1])
    .trimByPlane([0,0,1],z(low));
}


const relief=[
  rebate(-24.32,4.77,0,10.43,17.41,26.67,31.42,.84,.83),
  rebate(-24.97,4.77,0,2.14,16.59,19.54,20.82,.57),
  rebate(-24.31,4.77,0,1.06,35.23,36.01,36.43,.24),
];
for(const x of [-21.11,-16.73,-12.07,-7.42,-2.83]){
  relief.push(rebate(x,-1.64,Math.PI/2,1.53,20.18,24.78,25.68,.42));
  relief.push(rebate(x,11.24,-Math.PI/2,1.53,20.18,24.78,25.68,.42));
}
for(let i=0;i<27;i++){
  const x=-23.10+i*.828;
  for(const [y,side] of [[-1.63,1],[11.23,-1]]){
    relief.push(rebate(x,y,side*Math.PI/2,.53,26.80,27.23,27.64,.21));
  }
}
for(const y of [0.07,1.17,2.28,3.41,6.13,7.25,8.37,9.48]){
  const top=34.55-Math.abs(y-4.77);
  relief.push(rebate(-24.31,y,0,.57,top-1.10,top-.24,top,.26));
}
for(const a of [-.99,-.48,0,.48,.99]){
  const x=apseCentre[0]+rx*.975*Math.cos(a), y=apseCentre[1]+ry*.975*Math.sin(a);
  relief.push(rebate(x,y,a+Math.PI,1.20,21.10,23.72,24.66,.47));
}

const seam=capped(rectangle(2.98,3.98,-.38,.87),[[-1.15,.052,25.317]]);
const core=union([nave,facade,choirLink,apseWall,apseFlare,apseRoof,serviceWing,lowRoof,
  southChamber,northChamber,seam,...detailing]).subtract(union(relief));
const chapel=union([core,entrance.subtract(relief[1])]).simplify(.003);
if (chapel.status()!=="NoError" || chapel.decompose().length!==1 || chapel.genus()!==0) {
  throw new Error("De Nazarethkapel moet één gesloten volume vormen.");
}
const PRINT_SCALES = [100,1000];
const requestedScale=flag("--scale",undefined);
if (!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kapel",chapel]],
  catalog:{
    name:"Sint-Odulphuskapel Best",
    origin:ORIGIN, xAxis:AXIS, groundOffsetMetres:0,
    groundSamplePoints:[[-25.81,-2.25],[-25.92,12.5],[-16.6,-2.55],[-10,-2.8],
      [-18.5,12.4],[-9.0,12.8],[5.7,-24.6],[18.1,-13.6]],
    replacesBuildings:["NL.IMBAG.Pand.0753100000002075"],
    description:"Nazarethkapel uit 1922 met rondbogige glazen voorpui, bakstenen portaal, kleine klokgevel en ronde koorsluiting. Sinds 2021 gezondheidscentrum aan het Kapelplein.",
    realWorld:{groundNapM:GROUND,ridgeNapM:34.73,bellGableTopNapM:37.83},
    sources:[
      "https://www.dyevanbest.nl/best/monumenten-in-best/kapelplein-8",
      "https://architectenweb.nl/projecten/project.aspx?id=48904",
      "https://www.odulphusvanbrabant.nl/sint-odulphus/cultuur-historie/sint-odulphuskapel/",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0753100000002075",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});

if (requestedScale === undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale=PRINT_SCALES.find(target=>target!==scale);
  const filename=SLUG+"-1-"+otherScale+".stl";
  const factor=scale/otherScale;
  const body=chapel.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(body,"NederPrint "+SLUG+" 1:"+otherScale+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=PRINT_SCALES.map(target=>SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
