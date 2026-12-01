// Sint-Servatiuskapel in Swartbroek, de huidige witgepleisterde herbouw uit 1997.
// +X volgt de nok van de achterwand naar het dubbele portaal.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";




const SLUG="sint-servatiuskapel-weert";
const ORIGIN=[181772,360267];
const ROTATION=Math.atan2(-1.605,2.212);
const AXIS=[Math.cos(ROTATION),Math.sin(ROTATION)];
const GROUND=29.52;
const BASE=-.40;
const z=nap=>nap-GROUND;
const C=-.338;
const basePlan=rect(-1.457,-1.733,1.276,1.057);
const EAVE=31.64;
const RIDGE=32.94;
const PITCH=(RIDGE-EAVE)/1.394;
const roofPlanes=[[0,PITCH,RIDGE-PITCH*C],[0,-PITCH,RIDGE+PITCH*C]];
const core=roofPlanes.reduce((solid,[a,b,c])=>{
  const n=Math.hypot(a,b,1);
  return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
},prism(basePlan,BASE,z(RIDGE+.05)));

function profile(outline,from,to) {
  return Manifold.extrude(new CrossSection([ccw(outline.map(([y,nap])=>[y,z(nap)]))]),to-from)
    .transform([0,1,0,0,0,0,1,0,1,0,0,0,from,0,0,1]);
}

function gable(front,from,to) {
  const B=GROUND+BASE, side=front?31.80:31.56, ridge=front?33.18:33.12;
  return profile([[-1.733,B],[1.057,B],[1.057,side],[.84,side],[C+.18,ridge-.22],
    [C+.06,ridge],[C-.06,ridge],[C-.18,ridge-.22],[-1.51,side],[-1.733,side]],from,to);
}

function buttress(side) {
  const y=C+side*1.225;
  const ring=(x,w,z0)=>[[.94,y-w/2,z0],[x,y-w/2,z0],[x,y+w/2,z0],[.94,y+w/2,z0]];
  return union([
    hull([...ring(1.45,.42,BASE),...ring(1.45,.42,z(30.90))]),
    hull([...ring(1.45,.42,z(30.90)),...ring(1.37,.37,z(31.07))]),
    hull([...ring(1.37,.37,z(31.07)),...ring(1.37,.37,z(31.86))]),
    hull([...ring(1.37,.37,z(31.86)),...ring(1.29,.34,z(31.93))]),
  ]);
}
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
  arch(1.284,C,Math.PI,1.34,29.52,31.25,31.41,.22,.85),
  arch(1.284,C,Math.PI,1.14,29.52,31.22,31.30,.32,.88),
  arch(1.284,C,Math.PI,.52,31.62,31.90,31.91,.09,1),
];
const chapel=union([core,gable(false,-1.466,-1.205),gable(true,1.012,1.284),
  buttress(-1),buttress(1)]).subtract(union(reliefs)).simplify(.001);
if (chapel.status() !== "NoError" || chapel.decompose().length !== 1 || chapel.genus() !== 0) {
  throw new Error("De Sint-Servatiuskapel moet één gesloten volume vormen.");
}
const PRINT_SCALES = [100,1000];
const requestedScale=flag("--scale",undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kapel",chapel]],
  catalog:{
    name:"Sint-Servatiuskapel Swartbroek",
    origin:ORIGIN, xAxis:AXIS, groundOffsetMetres:0,
    groundSamplePoints:[[-2.2,-.4],[-1.5,1.71],[.75,1.61],[2,1.25],[2.25,-1.6],[-.9,-2.36]],
    replacesBuildings:["NL.IMBAG.Pand.0988100000001601"],
    description:"Herbouwde witgepleisterde wegkapel met twee verhoogde tuitgevels, dubbele boogdeur en gelede hoeksteunen.",
    realWorld:{groundNapM:GROUND,ridgeNapM:RIDGE,gableTopNapM:33.18},
    sources:[
      "https://www.dorpsraad-swartbroek.nl/bezienswaardigheden/",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/swartbroek/servatiuskapel-swartbroek",
      "https://www.dbnl.org/tekst/sten009monu08_01/sten009monu08_01_0180.php",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0988100000001601",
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
