// Veltumse Kapel, met het koor uit 1625 en het hogere schip uit 1681.
// De lokale X-as loopt van de westelijke tuitgevel naar het driezijdige koor.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";


const SLUG = "veltumse-kapel-venray";
const ORIGIN = [195363,392068];
const ROTATION = Math.atan2(.812,11.466);
const AXIS = [Math.cos(ROTATION),Math.sin(ROTATION)];
const GROUND = 26.33;
const BASE = -.44;
const z = nap => nap - GROUND;

const NAVE = [[-10.155,-3.477],[1.379,-3.518],[1.408,4.070],[-10.087,4.067]];
const CHOIR = [[1.340,-2.848],[7.476,-2.859],[8.983,-1.005],[9.244,1.485],
  [7.618,3.380],[1.497,3.475],[1.340,3.475]];
const NAVE_PLANES = [[.004,1.704,37.473],[.004,-1.675,38.260]];
const CHOIR_PLANES = [[-.008,1.128,34.450],[-.016,-1.120,34.951],
  [-2.26,.656,51.79],[-1.500,-.999,46.24]];

function roofed(outline,planes) {
  return planes.reduce((part,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return part.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,BASE,z(45)));
}

function acrossNave(profile,left,right) {
  return Manifold.extrude(new CrossSection([ccw(profile.map(([y,nap])=>[y,z(nap)]))]),right-left)
    .transform([0,1,0,0,0,0,1,0,1,0,0,0,left,0,0,1]);
}

const gable = (lo,hi) => [[lo,GROUND+BASE],[hi,GROUND+BASE],[hi,31.56],[.51,37.93],
  [.48,38.48],[-.04,38.48],[-.09,37.93],[lo,31.56]];
const NAVE_GABLES = [
  acrossNave(gable(-3.49,4.067),-10.165,-9.725),
  acrossNave(gable(-3.518,4.075),1.025,1.448),
];

const TX = -4.43, TY = .24;
function octagon(radius,at) {
  return Array.from({length:8},(_,i)=>{
    const a=(i+.5)*Math.PI/4;
    return [TX+radius*Math.cos(a),TY+radius*Math.sin(a),z(at)];
  });
}
function taper(fromR,fromZ,toR,toZ) {
  return hull([...octagon(fromR,fromZ),...octagon(toR,toZ)]);
}

const turret = [
  taper(.80,35.88,.80,38.27),
  taper(.80,38.27,.73,38.39),
  taper(.73,38.39,.73,39.68),
  taper(.73,39.68,.90,39.95),
  taper(.90,39.95,.68,40.13),
  taper(.68,40.13,.235,43.24),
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

const recesses = [
  ...[-7.60,-4.43,-1.30].map(x=>shallowArch(x,-3.49,Math.PI/2,1.10,28.88,30.03,30.62,.24)),
  ...[-7.50,-4.38,-1.35].map(x=>shallowArch(x,4.065,-Math.PI/2,1.06,28.86,30.11,30.64,.24)),
  shallowArch(-6.48,4.065,-Math.PI/2,1.14,26.35,28.25,28.62,.30),
  shallowArch(-5.90,-3.49,Math.PI/2,1.13,26.36,28.15,28.47,.10),
  shallowArch(5.96,-2.85,Math.PI/2,.83,28.68,29.88,30.37,.23),
  shallowArch(5.95,3.409,-Math.PI/2,.83,28.65,29.85,30.35,.24),
  shallowArch(8.28,2.61,-2.42,.78,28.70,29.87,30.32,.22),
  shallowArch(8.18,-2.00,2.46,.78,28.70,29.87,30.32,.23),
  shallowArch(9.12,.27,Math.PI,.64,28.74,29.75,30.15,.23),
];
for(let i=0;i<4;i++) {
  const a=i*Math.PI/2;
  recesses.push(shallowArch(TX+.645*Math.cos(a),TY+.645*Math.sin(a),a+Math.PI,.58,
    38.32,39.43,39.69,.29));
}

const piers = [[7.47,-2.82],[8.98,-1.00],[9.24,1.48],[7.61,3.37]].map(([x,y]) =>
  hull([[x-.21,y-.22,BASE],[x+.23,y-.22,BASE],[x-.21,y+.23,BASE],[x+.23,y+.23,BASE],
    [x-.18,y-.18,z(30.42)],[x+.19,y-.18,z(30.42)],[x-.18,y+.19,z(30.42)],[x+.19,y+.19,z(30.42)]]));
const church=union([roofed(NAVE,NAVE_PLANES),roofed(CHOIR,CHOIR_PLANES),...NAVE_GABLES,
  ...turret,...piers])
  .subtract(union(recesses)).simplify(.001);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error("De Veltumse Kapel moet één gesloten volume vormen.");
}

const PRINT_SCALES = [100,1000];
const requestedScale=flag("--scale",undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug: SLUG, base: BASE, nodes: [["building:kapel",church]],
  catalog: {
    name: "Veltumse Kapel Venray",
    origin: ORIGIN, xAxis: AXIS, groundOffsetMetres: 0,
    groundSamplePoints: [[-11.1,2.5],[-10.9,-2.9],[-6,-4.3],[2,-4.4],[7,4.8],[9.8,2.4],[10.2,-1.1],[1.2,5.1]],
    replacesBuildings: ["NL.IMBAG.Pand.0984100000411500"],
    description: "Sint-Hubertus en Antonius Abtkapel met een hoger schip uit 1681, smalle dakruiter en driezijdig koor uit 1625.",
    realWorld: {groundNapM: GROUND, shipRidgeNapM:37.85, choirRidgeNapM:34.65, spireTopNapM:43.24},
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/37234",
      "https://commons.wikimedia.org/wiki/Category:Hubertuskapel_(Venray)",
      "https://www.dbnl.org/tekst/mial001noor01_01/mial001noor01_01_0019.php",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0984100000411500",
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
