// Antonius Abtkapel aan de Vensestraat, Ven-Zelderheide.
// De lokale X-as loopt van het westportaal naar de driezijdige koorsluiting.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "antonius-abtkapel-ven-zelderheide";
const ORIGIN = [199152,414434.3];
const ROTATION = 9.31 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION),Math.sin(ROTATION)];
const GROUND = 13.72;
const BASE = -.44;
const z = nap => nap - GROUND;

// BAG-grens van schip, koor en portaal, zonder uitkragende steunberen.
const NAVE = [[-8.14,-3.337],[7.54,-3.347],[9.36,-2.16],[9.69,-1.69],[9.64,-.36],
  [9.33,.12],[8.02,2.20],[7.44,2.38],[-8.14,2.555]];
const PORCH = rect(-10.283,-1.758,-7.95,1.005);
const NAVE_ROOF = [[-.015,1.429,22.857],[-.004,-1.459,21.661],[-1.311,1.209,32.340],[-1.379,-1.456,32.116]];
const PORCH_ROOF = [[.026,1.312,19.037],[-.025,-1.297,17.324]];

function roofed(outline,planes) {
  return planes.reduce((part,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return part.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,BASE,z(24)));
}

function support(inside,outside,tall,short) {
  const shape = [[inside[0]-.29,inside[1]+.28],[inside[0]+.29,inside[1]-.28],
    [outside[0]+.29,outside[1]-.28],[outside[0]-.29,outside[1]+.28]];
  return hull([...shape.map(([x,y])=>[x,y,BASE]),
    ...shape.map(([x,y],i)=>[x,y,z(i<2?tall:short)])]);
}

// Vier koorberen, een zuidelijke steunbeer en het lage noordelijke muurtje.
const SUPPORTS = [
  support([3.31,-3.18],[3.32,-4.12],18.25,17.48),
  support([7.57,-3.12],[8.01,-4.04],17.80,16.80),
  support([9.07,-1.87],[10.23,-2.37],17.79,16.75),
  support([9.20,-.26],[10.19,.35],17.78,16.70),
  support([7.66,2.09],[8.22,3.10],17.76,16.72),
  roofed(rect(2.795,2.27,4.336,3.262),[[-.004,-1.459,21.661]]),
];

function archAt(cx,cy,angle,width,low,spring,apex,depth) {
  const half = width/2;
  const outline = [[-half,z(low)],[half,z(low)]];
  for (let i=0;i<=12;i++) {
    const phase=i*Math.PI/12;
    outline.push([half*Math.cos(phase),z(spring+(apex-spring)*Math.pow(Math.sin(phase),1.25))]);
  }
  const ix=Math.cos(angle),iy=Math.sin(angle),offset=.045,bevel=1.42;
  return Manifold.extrude(new CrossSection([ccw(outline)]),depth+offset)
    .transform([-iy,ix,0,0, 0,0,1,0, ix,iy,-bevel,0, cx-offset*ix,cy-offset*iy,offset*bevel,1])
    .trimByPlane([0,0,1],z(low));
}

function narrowGable(planes,x0,x1,y0,y1) {
  return roofed(rect(x0,y0,x1,y1),planes);
}

const westGable = narrowGable(NAVE_ROOF.slice(0,2).map(([a,b,c])=>[a,b,c+.12]),-8.28,-7.91,-3.338,2.552);
const westCap = hull([
  ...rect(-8.26,-.77,-7.73,-.032).map(([x,y])=>[x,y,z(21.42)]),
  ...rect(-8.28,-.75,-7.67,-.05).map(([x,y])=>[x,y,z(22.64)]),
]);

const cuts = [
  archAt(-10.282,-.454,0,1.13,13.83,15.54,15.62,.31),
  archAt(-10.282,-.454,0,.68,15.70,16.65,17.05,.23),
  archAt(-8.275,-.42,0,.64,19.24,19.94,20.23,.18),
  archAt(-9.10,-1.758,Math.PI/2,.67,13.85,15.21,15.46,.19),
  archAt(1.46,-3.334,Math.PI/2,.74,15.60,17.38,17.91,.25),
  archAt(5.52,-3.341,Math.PI/2,.97,15.52,17.33,17.95,.26),
  archAt(1.29,2.455,-Math.PI/2,.72,15.52,17.33,17.93,.22),
  archAt(5.72,2.403,-Math.PI/2,.92,15.52,17.30,17.88,.26),
  archAt(9.656,-1.06,Math.PI,.70,15.18,16.84,17.55,.18),
  archAt(8.66,1.16,-Math.PI*.82,.69,15.25,16.83,17.56,.21),
];

const chapel = union([roofed(NAVE,NAVE_ROOF),roofed(PORCH,PORCH_ROOF),westGable,westCap,...SUPPORTS])
  .subtract(union(cuts)).simplify(.001);
if (chapel.status() !== "NoError" || chapel.decompose().length !== 1 || chapel.genus() !== 0) {
  throw new Error("De kapel moet één gesloten volume vormen.");
}

const PRINT_SCALES = [100,1000];
const requestedScale=flag("--scale",undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug: SLUG, base: BASE, nodes: [["building:kapel",chapel]],
  catalog: {
    name: "Antonius Abtkapel Ven-Zelderheide",
    origin: ORIGIN, xAxis: AXIS, groundOffsetMetres: 0,
    groundSamplePoints: [[-11.19,-1.6],[-8.85,3.25],[-3.4,3.4],[-3.2,-4.18],
      [4.5,4.06],[4.4,-5.06],[10.75,-2.78],[10.77,.91]],
    replacesBuildings: ["NL.IMBAG.Pand.0907100000012888"],
    description: "Historische bakstenen Antonius Abtkapel met lager westportaal, verhoogde puntgevel, steunberen en driezijdige koorsluiting.",
    realWorld: {groundNapM: GROUND, modelWestGableNapM: 22.64, heritageId: 16098},
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/16098",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/ven-zelderheide/antonius-abt-kapel-ven-zelderheide",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0907100000012888",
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
