// Sint-Bernarduskerk in Ubachsberg. De X-as loopt van de ingebouwde westtoren naar het ronde koor.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";



const SLUG = "sint-bernarduskerk-voerendaal";
const ORIGIN = [194460,318268];
const ROTATION = Math.atan2(-.577,.817);
const AXIS = [Math.cos(ROTATION),Math.sin(ROTATION)];
const GROUND = 185.46;
const BASE = -.64;
const z = nap => nap - GROUND;

const CHOIR_ARC = [[14.90,-3.83],[15.70,-3.69],[16.48,-3.46],[17.04,-3.22],
  [17.57,-2.90],[18.05,-2.52],[18.47,-2.08],[18.83,-1.59],[19.13,-1.06],[19.35,-.49],
  [19.50,.10],[19.57,.71],[19.56,1.32],[19.47,1.93],[19.30,2.51],[19.06,3.08],
  [18.74,3.60],[18.36,4.08],[17.92,4.50],[17.43,4.87],[16.90,5.16],[16.33,5.39],
  [15.74,5.54],[15.13,5.60],[14.87,5.61]];
const BAG = [[9.935,13.086],[.788,13.090],[.787,11.103],[-4.469,11.104],[-4.47,6.754],
  [-19.26,6.756],[-19.303,-5.031],[-4.574,-4.975],[-4.558,-9.324],[.709,-9.32],
  [.702,-11.287],[9.937,-11.32],[9.942,-9.839],[14.915,-9.857],...CHOIR_ARC,
  [14.90,11.667],[9.905,11.696]];
const bounds=prism(BAG,BASE,z(214));

function roofed(outline,planes) {
  return planes.reduce((part,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return part.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,BASE,z(214))).intersect(bounds);
}

const nave=roofed(rect(-19.33,-5.10,1.15,6.78),[[-.0039,.6693,198.1754],[-.0028,-.667,199.3278]]);
const raisedNave=roofed(rect(-.05,-7.10,5.36,6.45),[[-.0035,.9143,202.9079],[-.0008,-.9214,204.5446]]);
const transept=roofed(rect(.69,-11.37,9.96,13.11),[[1.1236,.0002,197.7885],[-1.137,-.0004,209.715]]);
const choir=roofed(rect(9.80,-5.15,14.95,6.65),[[-.0034,.9142,202.9079],[-.0011,-.9216,204.5455]]);
const sideBuildings=[
  roofed(rect(-4.59,-9.36,.98,-4.60),[[-.0039,.6693,198.1754]]),
  roofed(rect(-4.50,6.54,1.05,13.12),[[-.0028,-.667,199.3278]]),
  roofed(rect(9.88,-9.90,14.94,-4.60),[[.0053,.4725,195.0897]]),
  roofed(rect(9.88,5.55,14.92,11.72),[[.0078,-.4719,195.9467]]),
];

const apseCentre=[14.90,.89], apseRidge=199.35, apseEave=195.24;
function apseFacet([x,y],[u,v]) {
  const dx=u-x,dy=v-y;
  const scale=(apseRidge-apseEave)/(-dy*(apseCentre[0]-x)+dx*(apseCentre[1]-y));
  const a=-dy*scale,b=dx*scale;
  return [a,b,apseEave-a*x-b*y];
}
const apseFaces=CHOIR_ARC.slice(1).map((vertex,index)=>apseFacet(CHOIR_ARC[index],vertex));
const apse=roofed([[14.82,-3.84],...CHOIR_ARC,[14.82,5.60]],apseFaces);

const TX=-16.36, TY=.85;
const square=(radius,at)=>[
  [TX-radius,TY-radius,z(at)],[TX+radius,TY-radius,z(at)],
  [TX+radius,TY+radius,z(at)],[TX-radius,TY+radius,z(at)],
];
const taper=(from,a,to,b)=>hull([...square(from,a),...square(to,b)]);
const tower = [
  prism(rect(-19.30,-1.79,-13.18,3.54),BASE,z(201.70)).intersect(bounds),
  taper(2.59,201.65,2.59,201.75),
  taper(2.59,201.75,2.88,202.10),
  taper(2.88,202.10,.99,204.23),
  taper(.99,204.23,.235,211.40),
];

function shallowArch(cx,cy,angle,width,low,spring,apex,depth) {
  const half=width/2;
  const outline=[[-half,z(low)],[half,z(low)]];
  for(let i=0;i<=12;i++) {
    const t=i*Math.PI/12;
    outline.push([half*Math.cos(t),z(spring+(apex-spring)*Math.sin(t))]);
  }
  const ix=Math.cos(angle),iy=Math.sin(angle),overlap=.09,bevel=1.3;
  return Manifold.extrude(new CrossSection([ccw(outline)]),depth+overlap)
    .transform([-iy,ix,0,0,0,0,1,0,ix,iy,-bevel,0,cx-overlap*ix,cy-overlap*iy,overlap*bevel,1])
    .trimByPlane([0,0,1],z(low));
}


function recess(x,y,angle,width,low,spring,apex,depth) {
  return shallowArch(x,y,angle,width,low,spring,apex,depth);
}
function dormer(x,y,turn,reference) {
  const fall=Math.cos(turn), cross=Math.sin(turn);
  const local=(u,v,q)=>[x+cross*u+fall*v,y-fall*u+cross*v,z(q)];
  return hull([
    local(-.56,.54,reference-1.6),local(.56,.54,reference-1.6),
    local(-.56,-.63,reference-1.0),local(.56,-.63,reference-1.0),
    local(-.56,.54,reference+.52),local(.56,.54,reference+.52),
    local(0,.54,reference+.93),local(0,-.63,reference+.96),
  ]);
}
const dormers=[
  dormer(3.62,-8.04,Math.PI,201.72),dormer(7.05,-6.50,0,201.77),
  dormer(3.58,8.52,Math.PI,201.79),dormer(7.00,9.40,0,201.76),
  dormer(11.65,-1.05,-Math.PI/2,202.21),dormer(12.37,3.52,Math.PI/2,201.57),
  dormer(16.83,-1.23,-Math.PI/4,196.78),dormer(16.89,3.12,Math.PI/4,196.79),
];

function oculus(cx,cy,angle,radius,vertical,depth) {
  const outline=Array.from({length:24},(_,i)=>{
    const a=2*Math.PI*i/24;
    return [radius*Math.cos(a),z(vertical+radius*Math.sin(a))];
  });
  const ix=Math.cos(angle),iy=Math.sin(angle),overlap=.10,bevel=1.44;
  return Manifold.extrude(new CrossSection([ccw(outline)]),depth+overlap)
    .transform([-iy,ix,0,0,0,0,1,0,ix,iy,-bevel,0,
      cx-overlap*ix,cy-overlap*iy,overlap*bevel,1])
    .trimByPlane([0,0,1],z(vertical-radius));
}

const apseFrieze=Array.from({length:13},(_,i)=>{
  const a=(i-6)*Math.PI/15;
  return recess(14.86+4.71*Math.cos(a),.89+4.71*Math.sin(a),a+Math.PI,.56,
    194.19,194.47,194.74,.17);
});
const recesses=[
  ...apseFrieze,
  recess(-19.292,.86,0,1.62,185.55,188.45,189.20,.32),
  recess(-19.28,.86,0,.98,192.1,193.52,194.01,.26),
  ...[-15.46,-10.93,-6.49].flatMap(x=>[
    recess(x,-5.02,Math.PI/2,1.85,187.60,192.0,193.04,.36),
    recess(x,6.75,-Math.PI/2,1.85,187.55,192.0,193.04,.36),
  ]),
  ...[3.17,5.26,7.36].flatMap(x=>[
    recess(x,13.085,-Math.PI/2,1.44,188.68,193.15,193.91,.37),
    recess(x,-11.302,Math.PI/2,1.44,188.73,193.24,194.0,.37),
  ]),
  ...[[-11.302,Math.PI/2],[13.085,-Math.PI/2]].flatMap(([y,a])=>[
    oculus(5.27,y,a,1.07,196.27,.31),
    recess(5.27,y,a,.71,199.64,201.23,201.56,.20),
    ...[1.60,2.61,3.62,4.63,5.64,6.65,7.66,8.67,9.41].map(x=>
      recess(x,y,a,.67,197.45,197.74,198.20,.19)),
  ]),
  ...[[18.67,-1.77,2.51],[19.57,.94,Math.PI],[18.62,3.75,-2.46]].map(([x,y,a])=>
    recess(x,y,a,1.28,188.6,192.05,192.80,.34)),
  ...[11.53,13.38].flatMap(x=>[
    recess(x,-9.84,Math.PI/2,.83,187.00,189.00,189.48,.20),
    recess(x,11.66,-Math.PI/2,.83,187.0,189.0,189.48,.20),
  ]),
  oculus(-19.292,.87,0,.62,200.0,.22),
  oculus(TX,3.53,-Math.PI/2,.61,200.0,.22),
];
const church=union([nave,raisedNave,transept,choir,...sideBuildings,apse,...tower,...dormers])
  .subtract(union(recesses)).simplify(.001);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error("De Sint-Bernarduskerk moet één gesloten volume vormen.");
}
const PRINT_SCALES = [100,1000];
const requestedScale=flag("--scale",undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug: SLUG, base: BASE, nodes: [["building:kerk",church]],
  catalog: {
    name: "Sint-Bernarduskerk Ubachsberg",
    origin: ORIGIN, xAxis: AXIS, groundOffsetMetres: 0,
    groundSamplePoints: [[-18,8],[-18,-6.1],[-9,-6.2],[-2,12.4],[5,14.3],
      [5,-12.5],[12,-11.2],[15.6,12.8],[20.7,-.6],[19.8,5.3]],
    replacesBuildings: ["NL.IMBAG.Pand.0986100000487059"],
    description: "Neoclassicistische Sint-Bernarduskerk uit 1841 met ingebouwde westtoren, dwarspand en halfrond koor uit 1924.",
    realWorld: {groundNapM:GROUND, shipRidgeNapM:198.76, transeptRidgeNapM:203.74, spireTopNapM:211.4},
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/37900",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/ubachsberg/bernardus",
      "https://commons.wikimedia.org/wiki/Category:Sint-Bernarduskerk_(Ubachsberg)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0986100000487059",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});

if (requestedScale === undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale=PRINT_SCALES.find(target=>target!==scale);
  const filename=SLUG+"-1-"+otherScale+".stl";
  const factor=scale/otherScale;
  const body=church.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(body,"NederPrint "+SLUG+" 1:"+otherScale+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=PRINT_SCALES.map(target=>SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
