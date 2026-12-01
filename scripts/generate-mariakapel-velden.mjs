// Mariakapel op de Vilgert in Velden, gebouwd in 1812.
// De lokale +X-as wijst van de blinde achtergevel naar de rondboogopening.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale,
  toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "mariakapel-velden";
const ORIGIN = [209872.8885, 381102.04025];
const ANGLE = Math.atan2(2.2955, 1.743);
const AXIS = [Math.cos(ANGLE), Math.sin(ANGLE)];
const GROUND = 19.159;
const BASE = -.44;
// Actuele BGT-overkapping e9ec4b04-b175-5a91-a582-4357694e9364, 7,35 m².
const HALF_LENGTH = 1.441;
const HALF_WIDTH = 1.275;
const WALL_HALF_WIDTH = 1.182;
const EAVES = 1.555;
const RIDGE = 2.744;
const GABLE_TOP = 2.84;

function alongRidge(profile, x0, x1) {
  return Manifold.extrude(new CrossSection([ccw(profile)]), x1-x0)
    .transform([0,1,0,0, 0,0,1,0, 1,0,0,0, x0,0,0,1]);
}

const plinth = alongRidge([
  [-1.235, BASE], [1.235, BASE], [1.235, .17], [WALL_HALF_WIDTH, .248],
  [-WALL_HALF_WIDTH, .248], [-1.235, .17],
], -HALF_LENGTH, HALF_LENGTH);
const walls = prism(rect(-HALF_LENGTH+.03,-WALL_HALF_WIDTH,HALF_LENGTH-.03,WALL_HALF_WIDTH), .217, EAVES+.025);

// De pannendakvlakken lopen van de lage goot tot de nok. Een ingetrokken
// onderrand ondersteunt het kleine overstek en laat de langswanden terugliggen.
const roof = alongRidge([
  [-WALL_HALF_WIDTH, EAVES-.13], [WALL_HALF_WIDTH, EAVES-.13],
  [HALF_WIDTH, EAVES-.018], [HALF_WIDTH, EAVES+.016],
  [.053, RIDGE], [-.053, RIDGE],
  [-HALF_WIDTH, EAVES+.016], [-HALF_WIDTH, EAVES-.018],
], -HALF_LENGTH+.277, HALF_LENGTH-.277);

// Beide gemetselde kopgevels lopen boven de pannen door. Aan iedere kop
// flankeren twee ingebonden pilasters de brede schouders van de topgevel.
const gableShoulder = 1.973;
const gableProfile = [
  [-HALF_WIDTH, .215], [HALF_WIDTH, .215],
  [HALF_WIDTH, gableShoulder], [.893, gableShoulder],
  [.248, GABLE_TOP-.115], [.247, GABLE_TOP], [-.247, GABLE_TOP],
  [-.248, GABLE_TOP-.115], [-.893, gableShoulder], [-HALF_WIDTH, gableShoulder],
];
const gables = [
  alongRidge(gableProfile, -HALF_LENGTH+.017, -HALF_LENGTH+.324),
  alongRidge(gableProfile, HALF_LENGTH-.324, HALF_LENGTH-.017),
];
const pilasters = [];
for (const x of [-1,1]) {
  for (const y of [-1,1]) {
    const minX = x<0 ? -HALF_LENGTH : HALF_LENGTH-.350;
    const maxX = x<0 ? -HALF_LENGTH+.350 : HALF_LENGTH;
    const minY = y<0 ? -HALF_WIDTH : .922;
    const maxY = y<0 ? -.922 : HALF_WIDTH;
    const footprint = rect(minX,minY,maxX,maxY);
    const toe = rect(minX,y<0 ? -1.234 : minY,maxX,y<0 ? maxY : 1.234);
    pilasters.push(hull([...ring3(toe,.130), ...ring3(footprint,.189), ...ring3(footprint,gableShoulder+.030)]));
  }
}

// Het front bewaart de zichtbare rondboog. De terugliggende koof laat het
// bovenvlak onder circa 50 graden zakken, zodat de nis geen brug nodig heeft.
const portalHalfWidth = .545;
const portalFloor = .035;
const portalSpring = 1.348;
const portalTop = 1.944;
const portalProfile = [[-portalHalfWidth,portalFloor], [portalHalfWidth,portalFloor]];
for (let i=0; i<=20; i++) {
  const angle = Math.PI*i/20;
  portalProfile.push([portalHalfWidth*Math.cos(angle),portalSpring+(portalTop-portalSpring)*Math.sin(angle)]);
}
const portalSlant = 1.22;
const cutBeyondFront = .035;
const portal = alongRidge(portalProfile,0,.81)
  .transform([-1,0,-portalSlant,0, 0,-1,0,0, 0,0,1,0, HALF_LENGTH+cutBeyondFront,0,portalSlant*cutBeyondFront,1])
  .trimByPlane([0,0,1],portalFloor);

const chapel = union([plinth,walls,roof,...gables,...pilasters]).subtract(portal).simplify(.0005);
if (chapel.status()!=="NoError" || chapel.decompose().length!==1 || chapel.genus()!==0) {
  throw new Error("De Mariakapel moet één gesloten volume vormen.");
}

await writeLandmark({
  slug: SLUG, base: BASE, nodes: [["building:kapel",chapel]],
  catalog: {
    name: "Mariakapel Velden", origin: ORIGIN, xAxis: AXIS, groundOffsetMetres: 0,
    groundSamplePoints: [[1.74,0],[1.72,-.70],[1.72,.70],[-1.73,0],[-1.73,-.70],
      [0,-1.49],[0,1.49],[-.75,1.49],[.75,1.49],[-.75,-1.49],[.75,-1.49]],
    description: "Vrijstaande veldkapel op de Vilgert uit 1812 met gemetselde kopgevels, rondboogportaal en pannenzadeldak.",
    realWorld: {groundNapM:GROUND,ridgeNapM:GROUND+RIDGE,gableTopNapM:GROUND+GABLE_TOP},
    sources: [
      "https://api.pdok.nl/lv/bgt/ogc/v1/collections/overigbouwwerk/items/e9ec4b04-b175-5a91-a582-4357694e9364",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/velden/mariakapel-vilgert",
      "https://archief.venlo.nl/sites/default/files/inline_files/Aangepast%20versie%20encyclopedie%20Arcen-Velden-Lomm.pdf#page=89",
      "https://www.kruisenenkapellenlimburg.nl/files/3855/k%26k-nummer%2B63.pdf#page=7",
      "https://www.visitnoordlimburg.nl/nl/mariakapel-vilgert-velden",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    ],
  },
});

if (flag("--scale",undefined)===undefined) {
  const dir = path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const largerScale = 100;
  const filename = `${SLUG}-1-${largerScale}.stl`;
  const factor = scale/largerScale;
  const body = chapel.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer} = toStl(body,`NederPrint ${SLUG} 1:${largerScale} mm Z-up`);
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath = path.join(dir,`${SLUG}.json`);
  const manifest = JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles = [`${SLUG}-1-1000.stl`,filename];
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
