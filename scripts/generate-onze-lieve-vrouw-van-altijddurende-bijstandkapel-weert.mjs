// Mariakapel op de hoek van de Tungeler Dorpsstraat en Truppertstraat (1902).
// De lokale +X-as wijst van de driezijdige koorsluiting naar de voorgevel.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";



const SLUG = "onze-lieve-vrouw-van-altijddurende-bijstandkapel-weert";
const ORIGIN = [178830,358083];
const ROTATION = Math.atan2(.583,.812);
const AXIS = [Math.cos(ROTATION),Math.sin(ROTATION)];
const GROUND = 31.24;
const BASE = -.46;
const z=nap=>nap-GROUND;

const PLAN=[[-2.925,-.576],[-2.762,-.906],[-1.60,-2.015],[1.995,-2.072],[1.947,2.107],
  [-1.796,2.083],[-2.776,1.107],[-2.877,.777]];
const RIDGE=[-1.10,.035,37.94];
const HEIGHT=35.17;
function facet([ax,ay],[bx,by]) {
  const dx=bx-ax,dy=by-ay;
  const s=(RIDGE[2]-HEIGHT)/(-dy*(RIDGE[0]-ax)+dx*(RIDGE[1]-ay));
  const a=-dy*s,b=dx*s;
  return [a,b,HEIGHT-a*ax-b*ay];
}
const planes=[[0,1.31,37.895],[0,-1.34,37.987],
  facet(PLAN[0],PLAN[2]),facet(PLAN[5],PLAN[7]),[-1.0,0,45],[1.52,0,39.61]];
const kap=planes.reduce((v,[a,b,c])=>{
  const n=Math.hypot(a,b,1);
  return v.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
},prism(PLAN,BASE,z(42)));

function profile(outline,from,to) {
  return Manifold.extrude(new CrossSection([ccw(outline.map(([y,nap])=>[y,z(nap)]))]),to-from)
    .transform([0,1,0,0,0,0,1,0,1,0,0,0,from,0,0,1]);
}
const FRONT=1.974;
const front=profile([[-2.07,GROUND+BASE],[2.109,GROUND+BASE],[2.109,35.42],
  [1.73,35.45],[.035,38.20],[-1.73,35.45],[-2.07,35.42]],1.61,FRONT);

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

function pier(cx,cy,angle,depth,width) {
  const ux=Math.cos(angle),uy=Math.sin(angle);
  const pts=(foot,wide,nap)=>[
    [-.15,-wide/2],[foot,-wide/2],[foot,wide/2],[-.15,wide/2],
  ].map(([x,y])=>[cx+ux*x-uy*y,cy+uy*x+ux*y,z(nap)]);
  const base=hull([...pts(depth,width,GROUND+BASE),...pts(depth,width,32.50)]);
  const shoulder=hull([...pts(depth,width,32.50),...pts(depth*.56,width*.86,33.06)]);
  const shaft=hull([...pts(depth*.56,width*.86,33.06),...pts(depth*.54,width*.83,34.43)]);
  const cap=hull([...pts(depth*.54,width*.83,34.43),...pts(.20,width*.78,34.78)]);
  return union([base,shoulder,shaft,cap]);
}

const piers=[
  pier(1.94,1.93,0,.50,.40),pier(1.98,-1.91,0,.51,.40),
  pier(1.78,2.104,Math.PI/2,.50,.36),pier(.13,2.098,Math.PI/2,.50,.35),
  pier(1.80,-2.068,-Math.PI/2,.50,.36),pier(.05,-2.042,-Math.PI/2,.50,.35),
  pier(-1.61,2.079,1.94,.56,.37),pier(-1.59,-1.999,-1.94,.48,.39),
  pier(-2.87,.91,2.76,.51,.36),pier(-2.87,-.76,-2.76,.54,.36),
];

const reliefs=[
  arch(FRONT,.025,Math.PI,1.92,31.29,33.47,34.70,.23,1.5),
  arch(FRONT,.025,Math.PI,1.31,31.25,33.70,33.86,.46,1.1),
  arch(FRONT,.025,Math.PI,.52,35.92,36.16,36.43,.14,1.0),
  ...[-.70,.95].flatMap(x=>[
    arch(x,-2.046,Math.PI/2,.82,32.74,33.81,34.64,.21,1.5),
    arch(x,2.10,-Math.PI/2,.82,32.73,33.80,34.63,.21,1.5),
    arch(x,-2.046,Math.PI/2,.66,32.18,32.38,32.40,.11,1),
    arch(x,2.10,-Math.PI/2,.66,32.18,32.38,32.40,.11,1),
  ]),
  arch(-2.28,1.60,-.81,.76,32.74,33.81,34.56,.19,1.5),
  arch(-2.26,-1.373,.81,.76,32.74,33.79,34.55,.19,1.5),
  arch(-2.28,1.60,-.81,.61,32.18,32.38,32.40,.10,1),
  arch(-2.26,-1.373,.81,.61,32.18,32.38,32.40,.10,1),
];
const chapel=union([kap,front,...piers]).subtract(union(reliefs)).simplify(.001);
if (chapel.status() !== "NoError" || chapel.decompose().length !== 1 || chapel.genus() !== 0) {
  throw new Error("De Tungelroyse kapel moet één gesloten volume vormen.");
}
const PRINT_SCALES = [100,1000];
const requestedScale=flag("--scale",undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kapel",chapel]],
  catalog:{
    name:"Onze-Lieve-Vrouw-van-Altijddurende-Bijstandkapel Tungelroy",
    origin:ORIGIN, xAxis:AXIS, groundOffsetMetres:0,
    groundSamplePoints:[[-3.8,0],[-3.1,-1.8],[-1.45,-2.89],[.72,-2.8],[3.0,1.4],[2.2,2.9],[-.5,2.94]],
    replacesBuildings:["NL.IMBAG.Pand.0988100000025395"],
    description:"Neogotische Mariakapel uit 1902 met spitsboogtimpaan, gemetselde steunberen en driezijdig koor.",
    realWorld:{groundNapM:GROUND,ridgeNapM:37.94,gableTopNapM:38.2},
    sources:[
      "https://www.tungelroy.nl/bezienswaardigheden/",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/tungelroy/kapel-maria-van-altijddurende-bijstand-tungelroy",
      "https://www.weert.nl/wiw-tungelroy",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0988100000025395",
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
