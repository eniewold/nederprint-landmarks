// Heilige-Familiekapel in Strabeek, gebouwd in 1894.
// Lokale +X wijst naar de witte puntgevel aan de doorgaande weg.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, scale,
  toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "heilige-familiekapel-valkenburg";
const ORIGIN = [184868,320294.15];
const ROTATION = Math.atan2(3.215,.883);
const AXIS = [Math.cos(ROTATION),Math.sin(ROTATION)];
const GROUND = 70.1586;
const BASE = -.50;
const z = height => height-GROUND;

// BAG (CC BY 4.0), contour RD getransformeerd naar de gebouwassen.
const BAG = [[1.61374,-1.63914],[1.68427,1.68732],[1.31758,1.68201],
  [-1.57392,1.63764],[-1.78962,-1.57936],[1.26352,-1.63267]];
// 3D BAG (CC BY 4.0), twee hellingen gemeten op LoD2.2 en getoetst aan AHN.
const ROOF_PLANES = [[.06104,.87367,74.15229],[.06076,-.77023,74.09018]];
function roofed(solid) {
  return ROOF_PLANES.reduce((body,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return body.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },solid);
}

const body = roofed(prism(BAG,BASE,z(74.42)));

function cornice(side) {
  const x0 = side < 0 ? -1.765 : -1.564;
  const x1 = 1.285;
  const y0 = side < 0 ? -1.580 : 1.634;
  const y1 = side < 0 ? -1.633 : 1.679;
  const [a,b,c] = ROOF_PLANES[side < 0 ? 0 : 1];
  const at = (x,y) => z(a*x+b*y+c);
  return hull([
    [x0,y0-side*.094,at(x0,y0)-.26], [x1,y1-side*.094,at(x1,y1)-.26],
    [x0,y0-side*.094,at(x0,y0)+.064], [x1,y1-side*.094,at(x1,y1)+.064],
    [x0,y0+side*.083,at(x0,y0)-.01], [x1,y1+side*.083,at(x1,y1)-.01],
  ]);
}

const FRONT_SHEAR = .02120;
const FRONT = 1.651;

function facade(profile,x0,x1) {
  const section = new CrossSection([ccw(profile.map(([u,height]) => [u,z(height)]))]);
  return Manifold.extrude(section,x1-x0)
    .transform([FRONT_SHEAR,1,0,0, 0,0,1,0, 1,0,0,0, x0,0,0,1]);
}

const endWall = facade([[-1.638,69.66],[1.686,69.66],[1.686,72.949],[1.462,72.949],
  [.184,74.227],[.153,74.275],[-.227,74.275],[-.259,74.218],[-1.392,72.941],[-1.638,72.941]],1.291,FRONT);

// Stenen kruis op de verhoogde tuitgevel. De schouders lopen schuin omhoog,
// zodat de brede armen op 1:1000 met de stam verbonden blijven.
const crossY = -.032;
const crossTop = 74.755;
const stoneCross = facade([
  [-.231,73.915],[.231,73.915],[.224,74.396],[.337,74.535],
  [.337,74.631],[.226,74.631],[.226,crossTop],[-.226,crossTop],
  [-.226,74.631],[-.337,74.631],[-.337,74.535],[-.224,74.396],
].map(([y,h]) => [y+crossY,h]),1.160,FRONT-.012);

function recess(profile,floor,depth,slope) {
  const out = .050;
  const s = new CrossSection([ccw(profile.map(([u,height]) => [u,z(height)]))]);
  return Manifold.extrude(s,depth+out)
    .transform([FRONT_SHEAR,1,0,0, 0,0,1,0, -1,0,-slope,0, FRONT+out,0,slope*out,1])
    .trimByPlane([0,0,1],z(floor));
}

function pointed(centre,halfWidth,floor,spring,apex) {
  const rise = apex-spring;
  const side = [[1,0],[.93,.31],[.73,.63],[.42,.84],[0,1]];
  return [[centre-halfWidth,floor],[centre+halfWidth,floor],
    ...side.map(([f,g]) => [centre+f*halfWidth,spring+g*rise]),
    ...side.slice(0,-1).reverse().map(([f,g]) => [centre-f*halfWidth,spring+g*rise])];
}

const entrance = recess(pointed(.020,.895,70.394,71.805,72.581),70.394,.944,1.44);
const statueNiche = recess(pointed(-.012,.219,72.885,73.249,73.502),72.885,.247,1.38);
const sill = facade([[-.206,72.748],[.197,72.748],[.307,72.910],[-.314,72.910]],1.62,1.697)
  .trimByPlane([-1/Math.hypot(1,.70),0,.70/Math.hypot(1,.70)],
    (-FRONT + .70*z(72.81))/Math.hypot(1,.70));
const tablet = recess([[-.222,72.793],[.214,72.793],[.108,72.632],[-.108,72.632]],72.630,.077,1.47);

const chapel = union([body,cornice(-1),cornice(1),endWall,stoneCross,sill])
  .subtract(union([entrance,statueNiche,tablet])).simplify(.0008);
if (chapel.status()!=="NoError" || chapel.decompose().length!==1 || chapel.genus()!==0) {
  throw new Error("De kapel moet één gesloten volume vormen.");
}

const PRINT_SCALES = [1000,100];
if (!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal.");
await writeLandmark({
  slug: SLUG, base: BASE, nodes: [["building:kapel",chapel]],
  catalog: {
    name: "Heilige-Familiekapel, Valkenburg",
    origin: ORIGIN, xAxis: AXIS, groundOffsetMetres: 0,
    groundSamplePoints: [[-2.995078,-.044825],[-.149743,2.810708],[-1.945904,1.798876]],
    replacesBuildings: ["NL.IMBAG.Pand.0994100002020384"],
    description: "Wegkapel in Strabeek uit 1894, met verhoogde witte puntgevel, stenen kruis, grote spitsboog en beeldnis, pannenzadeldak en blinde zijmuren.",
    realWorld: {groundNapM:GROUND,ridgeNapM:74.081,frontCrossNapM:crossTop},
    sources: [
      "https://www.kerkgebouwen-in-limburg.nl/kerken/strabeek/h-familiekapel-strabeek",
      "https://veldkruus.nl/kruisVdMnd.php?dtm=2020-10-01",
      "https://www.kruisenenkapellenlimburg.nl/files/3861/k%26k-nummer%2B88%2B-%2Bklein.pdf#page=12",
      "https://commons.wikimedia.org/wiki/Category:Heilige-Familiekapel_(Strabeek)",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0994100002020384",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});

if (flag("--scale",undefined)===undefined) {
  const dir = path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const largerScale = 100;
  const filename = SLUG+"-1-"+largerScale+".stl";
  const factor = scale/largerScale;
  const body = chapel.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer} = toStl(body,"NederPrint "+SLUG+" 1:"+largerScale+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath = path.join(dir,SLUG+".json");
  const manifest = JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles = PRINT_SCALES.map(target=>SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
