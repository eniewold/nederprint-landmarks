// Koningin des Hemelskapel aan de Wieër te Sittard, ontwerp E. Schoenmakers.
// De X-as loopt vanaf de blinde achterwand naar het portaal.

import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "koningin-des-hemelskapel-sittard";
const ORIGIN = [188594.5195,334282.707];
const ROTATION = -80.70 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION),Math.sin(ROTATION)];
const BASE = -.5;
const GROUND = 44.5567;
const FRONT = 1.628;
const WALL = 1.265;
const RIDGE = 50.06;
const BALL_TOP = 46.32;
const z = nap => nap - GROUND;

// Kernmaten uit BAG en twee dakvlakken uit 3D BAG (CC BY 4.0).
const FOOTPRINT = rect(-FRONT,-WALL,FRONT,WALL);
const ROOF = [[-.0066,1.2813,49.9733],[.010,-1.2761,50.1513]];

function roofed(plan, planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(plan,BASE,z(RIDGE+.15)));
}

function loft(first,z0,last,z1) {
  return hull([...ring3(first,z(z0)),...ring3(last,z(z1))]);
}

function frontProfile(profile, from, to, rake = 0) {
  const shape = profile.map(([y,nap]) => [y,z(nap)]);
  return Manifold.extrude(new CrossSection([ccw(shape)]),to-from)
    .transform([0,1,0,0,0,0,1,0,1,0,rake,0,from,0,0,1]);
}

function arch(width,floor,spring,tip) {
  const half = width/2;
  const profile = [[-half,z(floor)],[half,z(floor)]];
  for (let i=0; i<=16; i++) {
    const t=i*Math.PI/16;
    profile.push([half*Math.cos(t),z(spring+(tip-spring)*Math.sin(t))]);
  }
  return profile;
}

function recess(profile,depth,floor,x,y,angle) {
  const overlap=.042;
  const slope=1.94;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth+overlap)
    .transform([0,1,0,0,0,0,1,0,1,0,-slope,0,-overlap,0,slope*overlap,1])
    .trimByPlane([0,0,1],z(floor))
    .rotate([0,0,angle]).translate([x,y,0]);
}

function oculus(radius,height,depth,x,y,angle) {
  const profile=Array.from({length:20},(_,i) => {
    const t=i*Math.PI/10;
    return [radius*Math.cos(t),z(height+radius*Math.sin(t))];
  });
  return recess(profile,depth,height-radius,x,y,angle);
}

const GABLE = [
  [-WALL,GROUND+BASE],[WALL,GROUND+BASE],[WALL,47.78],[1.359,48.09],[1.45,48.38],
  [1.32,48.52],[.78,49.17],[.17,49.97],[.03,50.06],[-.15,49.97],
  [-.73,49.23],[-1.28,48.57],[-1.44,48.40],[-1.36,48.08],[-WALL,47.78],
];

const FACE_X = 1.676;
const gableGrooves = [];
const parts = [
  roofed(FOOTPRINT,ROOF),
  frontProfile(GABLE,1.34,FACE_X),
  loft(rect(-1.616,-.188,1.650,.242),49.70,rect(-1.619,-.142,1.650,.226),50.045),
];

for (const side of [-1,1]) {
  const foot=side*1.23;
  const rim=side*1.405;
  parts.push(loft(rect(-1.622,Math.min(foot,side*1.10),1.650,Math.max(foot,side*1.10)),48.12,
    rect(-1.622,Math.min(rim,side*1.10),1.650,Math.max(rim,side*1.10)),48.36));

  const trim=[[side*.165,49.695],[side*1.19,48.43],[side*1.26,48.37],
    [side*1.29,48.45],[side*1.23,48.52],[side*.203,49.78]];
  gableGrooves.push(recess(trim.map(([y,nap]) => [y,z(nap)]),.085,48.20,FACE_X,0,180));
}
parts.push(frontProfile([[-1.36,48.04],[1.36,48.04],[1.36,48.14],[-1.36,48.14]],1.638,1.738,1.4));

function diamond([x,y],radius) {
  return [[x-radius,y],[x,y-radius],[x+radius,y],[x,y+radius]];
}

for (const xSign of [-1,1]) {
  for (const ySign of [-1,1]) {
    const center=[xSign*1.862,ySign*1.467];
    const join=[xSign*1.515,ySign*1.138];
    const foot=diamond(center,.355);
    const shaft=diamond(center,.335);
    const shoulder=diamond(center,.321);
    const plate=diamond(center,.372);
    const link=diamond(join,.235);
    parts.push(
      hull([...ring3(foot,z(GROUND+BASE)),...ring3(link,z(GROUND+BASE)),
        ...ring3(shaft,z(45.65)),...ring3(link,z(45.65))]),
      loft(shoulder,45.55,plate,45.83),
      loft(plate,45.83,diamond(center,.331),45.955),
    );

    // De bollen zijn groter dan de fotomaat om zowel rug als top te slicen.
    const ball = [[.228,45.94],[.251,46.01],[.265,46.10],[.259,46.18],[.243,46.25],[.226,BALL_TOP]];
    for (let i=0; i<ball.length-1; i++) {
      const [radius,bottom]=ball[i];
      const [last,top]=ball[i+1];
      parts.push(loft(circle(center,radius,12,Math.PI/12),bottom,circle(center,last,12,Math.PI/12),top));
    }
  }
}

const cuts = [
  ...gableGrooves,
  recess(arch(1.94,46.24,46.63,47.60),.083,46.25,FACE_X,0,180),
  recess(arch(1.50,46.25,46.53,47.28),.152,46.26,FACE_X,0,180),
  recess(arch(1.09,44.66,46.41,46.955),.395,44.67,FACE_X,0,180),
  oculus(.188,49.03,.115,FACE_X,.025,180),
];

for (const side of [-1,1]) {
  const angle=side === 1 ? -90 : 90;
  cuts.push(oculus(.363,47.07,.075,-.12,side*WALL,angle));
  cuts.push(oculus(.310,47.07,.186,-.12,side*WALL,angle));
}

const solid=union(parts).subtract(union(cuts)).simplify(.001);
const components=solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  const diagnostics=components.map(component => [component.volume(),component.boundingBox()]);
  throw new Error("De kapel moet één gesloten volume vormen. " + JSON.stringify([solid.status(),solid.genus(),diagnostics]));
}
components.forEach(component => component.delete());

const STANDALONE_SCALES = [100,1000];
const requestedScale=flag("--scale",undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug: SLUG,
  base: BASE,
  nodes: [["building:kapel",solid]],
  catalog: {
    name: "Koningin des Hemelskapel",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[2.4,0],[-2.4,0],[0,-1.92],[0,2.1]],
    replacesBuildings: ["NL.IMBAG.Pand.1883100000009675"],
    description: "Mariakapel aan de Wieër met een verbredende bakstenen fronttop, een rondboogportaal, ronde vensters en vier diagonale gemetselde hoekkolommen met hardstenen bollen.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: RIDGE,
      eaveNapM: 48.45,
      cornerFinialTopNapM: BALL_TOP,
    },
    sources: [
      "https://www.kerkgebouwen-in-limburg.nl/kerken/sittard/kapel-koningin-des-hemels",
      "https://www.charlesvos.nl/religieuze-werken/overig-religieus-werk/limburg-excl-maastricht/onze-lieve-vrouwe-van-de-vrede-kapel-de-wieer-sittard/",
      "https://basilieksittard.com/wp-content/uploads/2022/04/marialint-sittard-noord-3.pdf#page=5",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1883100000009675",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
    ],
  },
});

if (requestedScale === undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale=STANDALONE_SCALES.find(target => target !== scale);
  const file=SLUG+"-1-"+otherScale+".stl";
  const factor=scale/otherScale;
  const printSolid=solid.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(printSolid,"NederPrint "+SLUG+" 1:"+otherScale+" mm Z-up");
  await writeFile(path.join(dir,file),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=STANDALONE_SCALES.map(target => SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
