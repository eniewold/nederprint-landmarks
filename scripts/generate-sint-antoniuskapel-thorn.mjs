// Sint-Antoniuskapel in Thorn, rijksmonument 35452. Huidige herbouw uit 2006.
// De lokale +X-as wijst van de blinde achterwand naar het pad aan de Heerbaan.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale,
  toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-antoniuskapel-thorn";
const ORIGIN = [186769.078, 353675.848];
const ROTATION = Math.atan2(-1.062, 1.250);
const AXIS = [Math.cos(ROTATION), Math.sin(ROTATION)];
const BASE = -.50;
const GROUND = 28.5490;
const HALF = Math.hypot(1.250, 1.062) / 2;
// BGT Overig Bouwwerk (CC BY 4.0), G1641.a73ebfb201a64170a25235e62d4bab95.
const BGT_FOOTPRINT = rect(-HALF, -HALF, HALF, HALF);
const PLINTH_TOP = .224;
const EAVES = 1.52;
const RIDGE = 2.139;
const RIDGE_HALF_WIDTH = .223;
const ROOF_OVERHANG = .075;
const ARCH_DEPTH = .355;

const plinth = prism(BGT_FOOTPRINT, BASE, PLINTH_TOP);
const walls = prism(rect(-HALF + .025, -HALF + .026, HALF - .025, HALF - .026),
  PLINTH_TOP - .027, EAVES + .005);

function roofProfile(y, eave, top) {
  return [[-y, eave], [-RIDGE_HALF_WIDTH, top], [RIDGE_HALF_WIDTH, top], [y, eave]];
}

function alongRidge(profile, x0, x1) {
  return Manifold.extrude(new CrossSection([ccw(profile)]), x1-x0)
    .transform([0,1,0,0, 0,0,1,0, 1,0,0,0, x0,0,0,1]);
}

// De gepleisterde topgevels en doorlopende betonplaten hebben hetzelfde dwarsprofiel.
// Het schuine onderste deel van de dakrand houdt de smalle printschaal steunvrij.
const gables = alongRidge([
  [-HALF + .026, EAVES - .16],
  ...roofProfile(HALF - .026, EAVES, RIDGE - .09),
  [HALF - .026, EAVES - .16],
], -HALF + .025, HALF - .025);
const roof = hull([
  ...ring3(rect(-HALF+.054,-HALF+.054,HALF-.054,HALF-.054), EAVES-.226),
  ...roofProfile(HALF+ROOF_OVERHANG, EAVES, RIDGE).flatMap(([y,z]) => [
    [-HALF+.025,y,z], [HALF-.025,y,z],
  ]),
]);

// Rechthoekige hardsteenomlijsting van de beeldnis, iets verhoogd voor zichtbaarheid.
const frontX = HALF - .025;
const frameLower = .540;
const frame = hull([
  ...ring3(rect(frontX-.045,-.506,frontX-.013,.506),frameLower-.119),
  ...ring3(rect(frontX-.045,-.506,frontX+.052,.506),frameLower),
  ...ring3(rect(frontX-.045,-.506,frontX+.052,.506),1.590),
]);

const nicheWidth = .596;
const floor = .719;
const spring = 1.235;
const apex = 1.422;
const nicheProfile = [[-nicheWidth/2,floor], [nicheWidth/2,floor]];
for (let i=0;i<=12;i++) {
  const a = Math.PI*i/12;
  nicheProfile.push([nicheWidth*Math.cos(a)/2,spring+(apex-spring)*Math.sin(a)]);
}
// De beeldnis loopt ondieper toe bovenin. De koof heeft genoeg helling om
// de afdruk zonder brug of steundelen te sluiten en behoudt de buitenboog.
const overlap = .025;
const taper = 1.28;
const face = frontX + .052;
const niche = alongRidge(nicheProfile, 0, ARCH_DEPTH+overlap)
  .transform([-1,0,-taper,0, 0,-1,0,0, 0,0,1,0, face+overlap,0,taper*overlap,1])
  .trimByPlane([0,0,1],floor);

const chapel = union([plinth,walls,gables,roof,frame]).subtract(niche).simplify(.0008);
if (chapel.status()!=="NoError" || chapel.decompose().length!==1 || chapel.genus()!==0) {
  throw new Error("De kapel moet één gesloten volume vormen.");
}

const PRINT_SCALES = [1000,100];
if (!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug: SLUG, base: BASE, nodes: [["building:kapel",chapel]],
  catalog: {
    name: "Sint-Antoniuskapel, Thorn",
    origin: ORIGIN, xAxis: AXIS, groundOffsetMetres: 0,
    groundSamplePoints: [[.899312,-.020629],[1.280357,.303107],[-.243822,-.991836],
      [-.833985,.475034],[.632886,1.065197]],
    description: "Vrijstaande niskapel uit 1742, herbouwd in 2006, met donkere plint, laag betonnen zadeldak en een diepe getoogde beeldnis in een hardstenen omlijsting.",
    realWorld: {groundNapM:GROUND,ridgeNapM:GROUND+RIDGE},
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/35452",
      "https://www.kruisenenkapellenlimburg.nl/files/3924/k%26k-nummer%2B31.pdf#page=5",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/thorn/antoniuskapel-thorn",
      "https://commons.wikimedia.org/wiki/File:Antoniuskapel_(49072365768).jpg",
      "https://commons.wikimedia.org/wiki/File:Wegkapelletje_H._Antonius,_Thorn.JPG",
      "https://api.pdok.nl/lv/bgt/ogc/v1/collections/overigbouwwerk/items/764d771c-e159-5140-8ffb-f800e549eb30",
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
