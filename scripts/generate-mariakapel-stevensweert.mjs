// Mariakapel van Onze-Lieve-Vrouw van Altijddurende Bijstand aan de Brandt.
// De lokale X-as volgt de nok van het koor naar de voorgevel (ONO).
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale,
  toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "mariakapel-stevensweert";
const ORIGIN = [188185, 349841];
const AXIS = 27.000655 * Math.PI / 180;
const GROUND = 24.03;
const BASE = -.50;
const CENTRE = -.52;
const FRONT = 3.96;
const EAVE = 27.71;
const RIDGE = 30.09;
const TURRET_TOP = 31.98;
const z = nap => nap - GROUND;

// BAG/Kadaster en 3D BAG (CC BY 4.0). De achterzijde van het koor heeft
// twee afgeschuinde wanden en een rechte sluitwand.
const WALLS = [
  [-2.50,-2.723],[FRONT,-2.723],[FRONT,1.683],[-2.409,1.683],
  [-3.706,.482],[-3.706,-1.595],
];

function loft(first, floor, last, ceiling) {
  return hull([...ring3(first,z(floor)), ...ring3(last,z(ceiling))]);
}

function roofed(outline, planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const length = Math.hypot(a,b,1);
    return solid.trimByPlane([a / length,b / length,-1 / length],-z(c) / length);
  },prism(outline,BASE,z(RIDGE+.23)));
}

function facade(profile, width, x, y, angle, ceilingPitch = 0) {
  return Manifold.extrude(new CrossSection([ccw(profile.map(([v,nap]) => [v,z(nap)]))]),width)
    .transform([0,1,0,0,0,0,1,0,1,0,-ceilingPitch,0,0,0,0,1])
    .rotate([0,0,angle])
    .translate([x,y,0]);
}

function arch(width, floor, spring, tip, pointed = false) {
  const half = width / 2;
  const outline = [[-half,floor],[half,floor]];
  for (let i=0; i<=12; i++) {
    const t = i*Math.PI/12;
    const rise = pointed ? (1-Math.abs(Math.cos(t)))**.58 : Math.sin(t);
    outline.push([half*Math.cos(t),spring+(tip-spring)*rise]);
  }
  return outline;
}

function inset(width, floor, spring, tip, depth, at, pointed = false) {
  return facade(arch(width,floor-.22,spring,tip,pointed),depth,...at,1.05)
    .trimByPlane([0,0,1],z(floor));
}

function bevelUnder(solid, x, nap) {
  const rise = 1.12;
  const length = Math.hypot(rise,1);
  return solid.trimByPlane([-rise/length,0,1/length],(z(nap)-rise*x)/length);
}

function around(plan, length, width) {
  return plan.map(([x,y]) => [x * length,CENTRE + (y-CENTRE) * width]);
}

// Het zadeldak en het achterschild zijn gesneden met de drie gemeten
// LoD2.2-vlakken. De voorste bakstenen top volgt de leien buitenlijn terug.
const ROOF = [
  [.02914,-1.06314,29.50534],
  [1.08317,.15546,31.66312],
  [.01766,1.04246,30.48663],
];
const CORNICE = around(WALLS,1.038,1.051);
const GABLE = [
  [-2.25,24.04],[2.25,24.04],[2.25,27.72],[.068,30.13],[-.068,30.13],[-2.25,27.72],
];
const parts = [
  roofed(WALLS,ROOF),
  roofed(CORNICE,ROOF.map(([a,b,c]) => [a,b,c+.075]))
    .intersect(hull([...ring3(around(WALLS,.994,.994),z(27.03)),
      ...ring3(CORNICE,z(27.39)),...ring3(CORNICE,z(RIDGE+.19))]))
    .trimByPlane([-1,0,0],-3.917),
  loft(around(WALLS,1.015,1.025),GROUND+BASE,around(WALLS,1.015,1.025),24.38),
  facade(GABLE,.43,3.55,CENTRE,0),
  prism(rect(3.83,CENTRE-.71,4.29,CENTRE+.71),BASE,z(24.28)),
];

// De twee hoeklisenen aan de straatkant hebben een voet, stenen banden
// en een schuine deksteen. De kappen blijven verbonden met de gevel.
for (const side of [-1,1]) {
  const y = CENTRE + side*2.038;
  const pier = rect(3.64,y-.255,4.115,y+.255);
  const pierTop = rect(3.68,y-.22,4.072,y+.22);
  const band = rect(3.61,y-.282,4.149,y+.282);
  parts.push(
    prism(pier,BASE,z(27.13)),
    loft(pier,27.07,pierTop,27.43),
    loft(pier,25.61,band,25.74),
    loft(band,25.74,pier,25.87),
  );
}

// Houten vierkante klokkenstoel op de voorste nok en een doorlopend
// leien tentdak. De open zijden zijn als vier nissen met schuin plafond
// weergegeven. Midden en hoeken blijven één volume op 1:1000.
const TURRET = [2.77,CENTRE+.036];
const square = radius => rect(TURRET[0]-radius,TURRET[1]-radius,TURRET[0]+radius,TURRET[1]+radius);
parts.push(
  prism(square(.575),z(29.48),z(30.57)),
  loft(square(.575),30.35,square(.615),30.57),
  loft(square(.615),30.57,square(.565),30.71),
  loft(square(.565),30.70,square(.222),TURRET_TOP),
);

// De bovenzijde van de ingang is een flauwe segmentboog. De drempel,
// het terugspringende deurblad en de verhoogde latei blijven leesbaar.
const lintel = [[-.65,26.06],[.65,26.06],[.73,26.23],[.73,26.34],[-.73,26.34],[-.73,26.23]];
parts.push(bevelUnder(facade(lintel,.26,3.80,CENTRE,0),3.88,26.06));
const cuts = [
  inset(1.09,24.28,25.98,26.16,.52,[4.27,CENTRE,180]),
  inset(.56,27.076,27.76,28.09,.39,[4.038,CENTRE,180]),
];
parts.push(bevelUnder(facade([[-.315,26.935],[.315,26.935],[.315,27.07],[-.315,27.07]],.22,3.80,CENTRE,0),3.91,26.935));

for (const degrees of [0,90,180,270]) {
  const a = degrees * Math.PI / 180;
  const x = TURRET[0]+.589*Math.cos(a);
  const y = TURRET[1]+.589*Math.sin(a);
  cuts.push(inset(.53,29.95,30.13,30.47,.122,[x,y,degrees+180],true));
}

function sideWindow(a,b) {
  const dx = b[0]-a[0];
  const dy = b[1]-a[1];
  const length = Math.hypot(dx,dy);
  const x = (a[0]+b[0])/2 + .02*dy/length;
  const y = (a[1]+b[1])/2 - .02*dx/length;
  const inward = Math.atan2(dx,-dy)*180/Math.PI;
  return inset(.76,25.27,26.37,26.99,.38,[x,y,inward],true);
}
cuts.push(sideWindow(WALLS[3],WALLS[4]),sideWindow(WALLS[5],WALLS[0]));

const solid = union(parts).subtract(union(cuts)).simplify(.0015);
const components = solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  throw new Error("De kapel moet één gesloten volume vormen.");
}
components.forEach(component => component.delete());

const STANDALONE_SCALES = [100,1000];
const requestedScale = flag("--scale",undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug: SLUG,
  base: BASE,
  nodes: [["building:kapel",solid]],
  catalog: {
    name: "Mariakapel",
    origin: ORIGIN,
    xAxis: [Math.cos(AXIS),Math.sin(AXIS)],
    groundOffsetMetres: 0,
    groundSamplePoints: [[4.29,-.52],[.08,1.92],[-3.85,-.54],[-.12,-2.94]],
    replacesBuildings: ["NL.IMBAG.Pand.1641100001088559"],
    description: "Neogotische Mariakapel aan de Brandt, met klokkenstoel, leien tentdak, bakstenen puntgevel, beeldnis en driezijdig koor.",
    realWorld: {
      groundNapM: GROUND,
      nominalEaveNapM: EAVE,
      ridgeNapM: RIDGE,
      roofTurretTipNapM: TURRET_TOP,
    },
    sources: [
      "https://www.gemeentemaasgouw.nl/monumenten-in-maasgouw",
      "https://www.dbnl.org/tekst/sten009monu08_01/sten009monu08_01_0155.php",
      "https://commons.wikimedia.org/wiki/File:Stevensweert_(Maasgouw)_Brandt,_kapel_OLV_van_Brandt_exterieur.JPG",
      "https://www.kruisenenkapellenlimburg.nl/files/3847/k%26k-nummer%2B67.pdf#page=5",
      "https://www.kruisenenkapellenlimburg.nl/files/3843/k%26k-nummer%2B69.pdf#page=20",
      "https://www.kruisenenkapellenlimburg.nl/files/3820/k%26k-nummer%2B82.pdf#page=20",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/1641100001088559",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1641100001088559",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});

if (requestedScale === undefined) {
  const dir = path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale = STANDALONE_SCALES.find(target => target !== scale);
  const file = SLUG + "-1-" + otherScale + ".stl";
  const factor = scale / otherScale;
  const printSolid = solid.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer} = toStl(printSolid,"NederPrint " + SLUG + " 1:" + otherScale + " mm Z-up");
  await writeFile(path.join(dir,file),buffer);
  const manifestPath = path.join(dir,SLUG + ".json");
  const manifest = JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles = STANDALONE_SCALES.map(target => SLUG + "-1-" + target + ".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
