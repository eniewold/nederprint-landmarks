// Theuniskapel in Weert, rijksmonument 38454. +X loopt van het westportaal naar het koor.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";




const SLUG="theuniskapel-weert";
const ORIGIN=[176016,361173];
const ROTATION=Math.atan2(-.258,.966);
const AXIS=[Math.cos(ROTATION),Math.sin(ROTATION)];
const GROUND=34.93;
const BASE=-.48;
const z=nap=>nap-GROUND;

const PLAN=[[6.717,3.329],[-8.093,3.317],[-8.109,-3.514],[6.704,-3.523],
  [9.512,-1.688],[9.396,1.576]];
const roofPlanes=[[-.0153,-1.3457,44.1792],[-.0158,1.3897,44.5388],
  [-1.4412,-.1948,53.358],[-.72,-1.12,47.55],[-.7936,1.2184,49.3433]];
const core=roofPlanes.reduce((solid,[a,b,c])=>{
  const n=Math.hypot(a,b,1);
  return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
},prism(PLAN,BASE,z(45)));

function profile(outline,from,to) {
  return Manifold.extrude(new CrossSection([ccw(outline.map(([y,nap])=>[y,z(nap)]))]),to-from)
    .transform([0,1,0,0,0,0,1,0,1,0,0,0,from,0,0,1]);
}

const front=profile([[-3.53,GROUND+BASE],[3.345,GROUND+BASE],[3.345,40.46],[3.08,40.46],
  [.075,44.87],[-.12,45.10],[-.29,44.87],[-3.24,40.46],[-3.53,40.46]],-8.135,-7.76);

const TX=1.69,TY=-.15;
function octagon(radius,at) {
  return Array.from({length:8},(_,i)=>{
    const a=(i+.5)*Math.PI/4;
    return [TX+radius*Math.cos(a),TY+radius*Math.sin(a),z(at)];
  });
}
function taper(fromR,fromZ,toR,toZ) {
  return hull([...octagon(fromR,fromZ),...octagon(toR,toZ)]);
}


const turret=[
  taper(.95,42.80,.95,45.17),
  taper(.95,45.17,.73,45.42),
  taper(.73,45.42,.73,46.94),
  taper(.73,46.94,.97,47.24),
  taper(.97,47.24,.65,47.48),
  taper(.65,47.48,.235,49.77),
];

function arch(cx,cy,angle,width,low,spring,apex,depth,power) {
  const half=width/2;
  const outline=[[-half,z(low)],[half,z(low)]];
  for(let i=0;i<=12;i++) {
    const t=i*Math.PI/12;
    outline.push([half*Math.cos(t),z(spring+(apex-spring)*(Math.sin(t)**power))]);
  }
  const ix=Math.cos(angle),iy=Math.sin(angle),overlap=.10,bevel=1.46;
  return Manifold.extrude(new CrossSection([ccw(outline)]),depth+overlap)
    .transform([-iy,ix,0,0,0,0,1,0,ix,iy,-bevel,0,
      cx-overlap*ix,cy-overlap*iy,overlap*bevel,1])
    .trimByPlane([0,0,1],z(low));
}


const reliefs=[
  arch(-8.13,-.11,0,1.70,34.92,36.69,37.49,.38,1),
  arch(-8.13,-.11,0,1.98,35.04,37.34,37.55,.14,1),
  arch(-8.13,-.11,0,.81,38.77,39.58,40.20,.26,1),
  arch(-8.13,-.11,0,.55,41.08,41.84,42.00,.20,1),
  arch(9.46,-.08,Math.PI,1.19,34.94,36.91,37.10,.28,1),
  arch(9.46,-.08,Math.PI,.78,37.39,37.97,38.30,.20,1),
  arch(8.7,2.06,-2.14,.66,35.00,36.7,36.87,.18,1),
  ...[-4.50,-.00,4.27].flatMap(x=>[
    arch(x,-3.51,Math.PI/2,.94,37.27,38.19,38.77,.27,1),
    arch(x,3.32,-Math.PI/2,.94,37.27,38.19,38.77,.27,1),
  ]),
];
for(let i=0;i<4;i++){
  const a=i*Math.PI/2;
  reliefs.push(arch(TX+.654*Math.cos(a),TY+.654*Math.sin(a),a+Math.PI,.53,
    45.52,46.62,46.88,.27,1.2));
}
const chapel=union([core,front,...turret]).subtract(union(reliefs)).simplify(.001);
if (chapel.status() !== "NoError" || chapel.decompose().length !== 1 || chapel.genus() !== 0) {
  throw new Error("De Theuniskapel moet één gesloten volume vormen.");
}
const PRINT_SCALES = [100,1000];
const requestedScale=flag("--scale",undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kapel",chapel]],
  catalog:{
    name:"Theuniskapel Weert",
    origin:ORIGIN, xAxis:AXIS, groundOffsetMetres:0,
    groundSamplePoints:[[-9.2,0],[-8.7,3.95],[-8.7,-4.2],[-3,-4.3],[2,4.2],[6.9,-4.55],[10.5,1.5],[10.3,-1.0]],
    replacesBuildings:["NL.IMBAG.Pand.0988100000024223"],
    description:"Antoniuskapel uit 1723 met houten dakruiter, westelijke puntgevel en een eigen toegang in het driezijdige koor.",
    realWorld:{groundNapM:GROUND,ridgeNapM:44.48,spireTopNapM:49.77},
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/38454",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/weert/theuniskapel-st-antoniuskapel",
      "https://www.hartvanlimburg.nl/nl/locatie/sint-teuniskapel",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0988100000024223",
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
