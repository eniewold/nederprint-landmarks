// Sint-Dionysius en Odiliakerk, Sweikhuizen. +X loopt naar het koor.
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-dionysius-en-odiliakerk-sweikhuizen";
const ORIGIN = [187282, 329388];
const AXIS = -19.86 * Math.PI / 180;
const GROUND = 78.93;
const BASE = -.55;
const FRONT = -15.155;
const SOUTH = -3.836;
const NORTH = 4.561;
const MID = .357;
const LANTERN_TOP = 96.694;
const z = nap => nap - GROUND;

// Elk bouwdeel heeft een eigen BAG-omtrek en sluit op zijn dakvlakken.
// Vlakcoëfficiënten volgen de LoD2.2 reconstructie en de AHN5 dakmetingen.
function roofed(outline, planes, from = GROUND + BASE) {
  const high = prism(outline,z(from),z(100));
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },high);
}

function loft(lower, low, upper, high) {
  return hull([...ring3(lower,z(low)),...ring3(upper,z(high))]);
}

function slopingPlane([x0,y0],[x1,y1],[x,y,h],eave) {
  const [dx,dy] = [x1-x0,y1-y0];
  const slope = (h-eave)/(dy*(x-x0)-dx*(y-y0));
  return [slope*dy,-slope*dx,eave-slope*(dy*x0-dx*y0)];
}

const parts = [];
const cuts = [];
const accents = [];

// Langskappen van het oorspronkelijke schip en de koorverlenging.
const longRoof = [[.00780,.94772,89.7771],[-.00199,-.97788,90.4766]];
parts.push(roofed([[FRONT,SOUTH],[-3.568,-3.914],[2.555,-3.92],[2.555,4.561],[FRONT,NORTH]],longRoof));

const choirCorners = [[11.159,-3.983],[13.661,-1.532],[13.674,1.958],[11.115,4.874]];
const choirCrown = [11.46,.324,90.167];
const choirHips = choirCorners.slice(0,-1).map((pt,i) =>
  slopingPlane(pt,choirCorners[i+1],choirCrown,86.035));
parts.push(roofed([[2.48,-3.92],...choirCorners,[6.68,4.58],[2.48,4.55]],[...longRoof,...choirHips]));

// Het transept heeft een eigen dwarsnok, met een schild aan elk uiteinde.
const armRoof = [
  [.9408,.0100,87.765],[-.93518,.00912,92.47395],
  [.00011,1.18667,94.24871],[.00657,-1.15759,94.82464],
];
const armOutline = [[-1.791,-6.887],[6.837,-6.902],[6.846,7.263],[4.813,7.265],[4.813,7.536],[-1.677,7.540]];
parts.push(roofed(armOutline,armRoof));

// Lage sacristie aan de noordkant; de zuidoostelijke nevenruimte heeft
// een eigen lessenaarsdak achter de zuidelijke kruisarm.
const sacristyRoof = [[.710893,-.008158,79.182558],[-.977029,.00473,94.573696],[-.018931,-.94269,95.171419]];
parts.push(
  roofed([[4.76,4.38],[11.106,4.44],[11.109,11.839],[4.815,11.946]],sacristyRoof),
  roofed([[6.80,-6.899],[11.136,-6.778],[11.160,-3.916],[6.83,-3.91]],[[.007667,.499459,87.640935]]),
);

// De twee kleine zijportalen staan tegen de westwangen van het transept.
const northPorch = [[-3.487,4.53],[-1.690,4.53],[-1.670,7.248],[-3.487,7.251]];
const southPorch = [[-3.510,-6.570],[-1.718,-6.574],[-1.718,-3.64],[-3.568,-3.70]];
parts.push(
  roofed(northPorch,[[1.00,0,85.88],[-.82,0,81.29],[0,-.74,87.94]]),
  roofed(southPorch,[[.705128,.018377,84.880407],[0,.77,87.34]]),
);

// De zichtbare dakvoet volgt de wandvoet van ieder gevuld dakvlak.
// De hellende onderzijde verwijdert de losse lip van een horizontale goot.
function gutter(a,b,height,inset=0) {
  const [dx,dy] = [b[0]-a[0],b[1]-a[1]];
  const length = Math.hypot(dx,dy);
  const normal = [dy/length,-dx/length];
  function edge(offset) {
    return [a,b].map(([x,y],i) => {
      const setback = (i === 0 ? inset : -inset) / length;
      return [x+normal[0]*offset+dx*setback,y+normal[1]*offset+dy*setback];
    });
  }
  return loft([...edge(-.11),...edge(-.025).reverse()],height-.287,
    [...edge(-.15),...edge(.17).reverse()],height-.013);
}

for (const [a,b,h,inset] of [
  [[-15.15,-3.836],[-3.568,-3.914],86.038],
  [[-3.49,4.561],[-15.15,4.561],86.042],
  [armOutline[0],armOutline[1],86.050],
  [armOutline[4],armOutline[5],86.076],
  [choirCorners[0],choirCorners[1],86.035,.10],
  [choirCorners[1],choirCorners[2],86.035,.10],
  [choirCorners[2],choirCorners[3],86.035,.13],
]) parts.push(gutter(a,b,h,inset));

// Voorgevelprofielen in het lokale yz-vlak. De geronde vleugels lopen uit
// op de verhoogde middenpartij, met een afzonderlijk driehoekig fronton.
function frontProfile(x0,x1,outline,slope=0) {
  return Manifold.extrude(new CrossSection([ccw(outline.map(([y,h]) => [y,z(h)]))]),x1-x0)
    .transform([0,1,0,0,0,0,1,0,1,0,-slope,0,x0,0,0,1]);
}

const shoulder = [[.0,86.00],[.13,86.27],[.30,86.49],[.51,86.66],[.82,86.81],[1.14,86.96],[1.44,87.17],[1.68,87.45],[1.84,87.78],[1.99,88.20]];
const fieldWidth = 2.19;
const frontBand = [[SOUTH,GROUND+BASE],[NORTH,GROUND+BASE],
  ...shoulder.map(([d,h])=>[NORTH-d,h]),
  [MID+fieldWidth,88.35],[MID+fieldWidth,88.97],[MID,90.91],
  [MID-fieldWidth,88.97],[MID-fieldWidth,88.37],
  ...shoulder.toReversed().map(([d,h])=>[SOUTH+d,h]),
];
parts.push(frontProfile(-15.245,-14.48,frontBand));
parts.push(frontProfile(-15.39,-15.10,[
  [MID-fieldWidth,GROUND+BASE],[MID+fieldWidth,GROUND+BASE],
  [MID+fieldWidth,88.88],[MID,90.91],[MID-fieldWidth,88.88],
]));

// Afschuiningen onder de twee gevelbanden en de deurstoep behouden reliëf.
for (const [low,high,y0,y1] of [[86.11,86.38,MID-3.98,MID+3.98],[88.64,88.91,MID-fieldWidth,MID+fieldWidth]]) {
  parts.push(loft(rect(-15.23,y0,-15.02,y1),low,rect(-15.49,y0,-15.04,y1),high));
}
for (const y of [SOUTH+.18,MID-fieldWidth+.13,MID+fieldWidth-.13,NORTH-.18]) {
  parts.push(prism(rect(-15.452,y-.113,-15.12,y+.113),BASE,z(y < MID-2.5 || y > MID+2.5 ? 85.65 : 88.74)));
}
parts.push(prism(rect(-15.72,MID-1.08,-15.07,MID+1.08),BASE,z(79.135)));
parts.push(prism(rect(-15.57,MID-.99,-15.09,MID+.99),BASE,z(79.27)));

// Geveluitsparingen worden naar achteren afgeschuind. Daardoor blijven
// rondbogen en oculi op 1:1000 vrij van horizontale bovenvlakken.
function arch(width,bottom,spring,head,steps=12) {
  const shape = [[-width/2,bottom],[width/2,bottom]];
  for (let i=0;i<=steps;i++) {
    const a = i*Math.PI/steps;
    shape.push([width/2*Math.cos(a),spring+(head-spring)*Math.sin(a)]);
  }
  return shape;
}

function niche(outline,[x,y],angle,depth,shear,floor) {
  const overlap = .085;
  const cut = Manifold.extrude(new CrossSection([ccw(outline.map(([flat,h])=>[flat,z(h)]))]),depth+overlap)
    .transform([0,1,0,0,0,0,1,0,1,0,-shear,0,-overlap,0,shear*overlap,1]);
  return cut.trimByPlane([0,0,1],z(floor-.012)).rotate([0,0,angle+180]).translate([x,y,0]);
}
function window(anchor,angle,width,bottom,spring,top,depth=.32,shear=1.77) {
  cuts.push(niche(arch(width,bottom,spring,top),anchor,angle,depth,shear,bottom));
}
function circle(anchor,angle,diameter,nap,depth=.20) {
  const ring = Array.from({length:26},(_,i) => {
    const a = 2*Math.PI*i/26;
    return [diameter/2*Math.cos(a),nap+diameter/2*Math.sin(a)];
  });
  cuts.push(niche(ring,anchor,angle,depth,1.92,nap-diameter/2));
}
function slot(anchor,angle,width,bottom,top,depth=.18) {
  cuts.push(niche(rect(-width/2,bottom,width/2,top),anchor,angle,depth,2.12,bottom));
}
function wallOpening(a,b,fraction) {
  const [dx,dy] = [b[0]-a[0],b[1]-a[1]];
  return [[a[0]+dx*fraction,a[1]+dy*fraction],Math.atan2(-dx,dy)*180/Math.PI];
}

// Hoofdportaal met dubbele rondboog, omlijst reliëf van de kruisiging,
// oculus en kleine openingen. De klok staat in het fronton.
window([-15.39,MID],180,1.98,79.275,82.08,82.96,.21,1.86);
window([-15.18,MID],180,1.51,79.275,81.78,82.54,.34,1.84);
const relief = [[-.94,83.48],[.94,83.48],[.94,84.53],[.77,84.59],[.62,84.78],[.34,84.89],[.135,84.89],[0,85.04],[-.135,84.89],[-.34,84.89],[-.62,84.78],[-.77,84.59],[-.94,84.53]];
cuts.push(niche(relief,[-15.39,MID],180,.145,1.91,83.48));
accents.push(frontProfile(-15.326,-15.19,[
  [MID-.095,83.59],[MID+.095,83.59],[MID+.095,84.27],[MID+.365,84.27],
  [MID+.365,84.47],[MID+.095,84.47],[MID+.095,84.74],[MID-.095,84.74],
  [MID-.095,84.47],[MID-.365,84.47],[MID-.365,84.27],[MID-.095,84.27],
],1.34));
circle([-15.39,MID],180,.96,85.52,.25);
circle([-15.39,MID],180,.74,89.55,.14);
for (const y of [MID-1.26,MID,MID+1.26]) slot([-15.39,y],180,.23,87.99,88.23,.14);

// Twee rondboogvensters op iedere oude schipwand.
for (const x of [-10.78,-6.56]) {
  const sy = SOUTH + (x-FRONT)*(-.078/11.587);
  window([x,sy],270,1.38,81.73,83.44,84.27,.34);
}
for (const x of [-10.77,-6.51]) window([x,NORTH],90,1.43,81.81,83.49,84.34,.34);

// Hogere en bredere rondbogen in de koppen van de kruisarmen.
for (const x of [.68,4.23]) {
  const sy = -6.887-(x+1.791)*.015/8.628;
  window([x,sy],270,1.47,81.82,83.67,84.52,.40);
}
for (const x of [.16,2.75]) {
  window([x,7.54-(x+1.677)*.004/6.49],90,.91,81.90,83.68,84.30,.37);
}
circle([-1.707,6.06],180,1.02,84.64,.225);
circle([-1.765,-5.24],180,.84,84.64,.21);
window([-3.486,5.86],180,.86,79.62,81.16,81.58,.26);
slot([-2.60,7.249],90,.16,80.34,80.87,.14);
slot([-2.61,-6.572],270,.16,80.18,80.76,.14);

// Alleen de schuine koorwanden hebben een oculus. Op de lage ruimten
// volgen boogvensters de zichtbare zij- en achtergevels.
for (const i of [0,2]) {
  const [pt,angle] = wallOpening(choirCorners[i],choirCorners[i+1],.49);
  circle(pt,angle,1.06,84.21,.248);
}
window([9.11,-6.837],270,1.14,81.56,82.96,83.54,.34);
for (const y of [6.36,8.52]) window([11.112,y],0,.73,80.60,82.08,82.52,.27);
slot([5.75,11.93],90,.46,80.67,81.30,.19);

// Twee noordelijke dakkapellen en de hoge schoorsteen naast het koor.
// De basissen reiken tot in hun dakvlak en zijn met de kap verbonden.
for (const [x,y,eave] of [[-6.49,3.55,87.97],[2.48,6.63,87.64]]) {
  const footprint = rect(x-.425,y-.94,x+.425,y);
  parts.push(
    prism(footprint,z(eave-1.66),z(eave)),
    loft(footprint,eave,[[x,y-.94],[x,y-.04]],eave+.36),
  );
}
parts.push(prism(rect(10.47,4.17,11.07,4.94),z(82.36),z(89.68)));

// De vier zichtbare geledingen van de achtkante dakruiter komen uit de
// zijfoto's. De kap knikt boven de witte galmgeleding naar de leien naald.
const ruiter = [-14.18,.37];
const polygon = (r) => Array.from({length:8},(_,i) => {
  const a = (i+.5)*Math.PI/4;
  return [ruiter[0]+r*Math.cos(a),ruiter[1]+r*Math.sin(a)];
});
parts.push(
  prism(rect(-15.00,-.39,-13.36,1.13),z(88.31),z(91.10)),
  loft(rect(-15.00,-.39,-13.36,1.13),90.80,polygon(.893),91.25),
  prism(polygon(.893),z(91.25),z(92.94)),
  loft(polygon(.893),92.69,polygon(1.035),93.00),
  loft(polygon(1.035),93.00,polygon(.765),93.48),
  loft(polygon(.765),93.48,polygon(.594),94.52),
  loft(polygon(.594),94.52,polygon(.454),95.65),
  loft(polygon(.454),95.65,polygon(.36),LANTERN_TOP),
);
for (let i=0;i<8;i++) {
  const a = i*Math.PI/4;
  const face = .893*Math.cos(Math.PI/8);
  const position = [ruiter[0]+face*Math.cos(a),ruiter[1]+face*Math.sin(a)];
  for (const nap of [91.60,91.89,92.18,92.47]) slot(position,i*45,.49,nap,nap+.102,.11);
}

const solid = union([union(parts).subtract(union(cuts)),...accents]).simplify(.0015);
const components = solid.decompose();
if (components.length !== 1 || solid.genus() !== 0 || solid.status() !== "NoError") {
  throw new Error(`Het kerkmodel moet één gesloten volume vormen (${components.length}; genus ${solid.genus()}; ${solid.status()}).`);
}
components.forEach(component => component.delete());

const printScales = [100,1000];
const requestedScale = flag("--scale",undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");
await writeLandmark({
  slug: SLUG,
  base: BASE,
  nodes: [["building:kerk",solid]],
  catalog: {
    name: "Sint-Dionysius en Odiliakerk Sweikhuizen",
    origin: ORIGIN,
    xAxis: [Math.cos(AXIS),Math.sin(AXIS)],
    groundOffsetMetres: 0,
    groundSamplePoints: [[-15.72,-3],[-15.72,.35],[-15.72,3.8],[-11,-4.40],[-9,4.95],[-1,-7.3],[3,-7.45],[12,-6.10],[14.20,.1],[11.8,4.9],[9,12.4],[-.2,8.0]],
    replacesBuildings: ["NL.IMBAG.Pand.0962100000204177"],
    description: "Een kerk uit 1739 met een barokke voorgevel en achtkante dakruiter. Bij de uitbreiding van 1953–54 kwamen de kruisarmen en het driezijdige koor met noordelijke sacristie tot stand.",
    realWorld: {
      groundNapM: GROUND,
      naveRidgeNapM: 90.13,
      transeptRidgeNapM: 90.16,
      choirRidgeNapM: choirCrown[2],
      spireTipNapM: LANTERN_TOP,
    },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/33369",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/sweikhuizen/dionysius-en-odilia",
      "https://commons.wikimedia.org/wiki/Category:Sint-Dionysius_en_Odiliakerk_(Sweijkhuizen)",
      "https://beekdaelen.bestuurlijkeinformatie.nl/Document/View/bf1cc17b-307e-4428-9f55-bd51e5780ca7#page=40",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0962100000204177",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items",
    ],
  },
});

if (requestedScale === undefined) {
  const dir = path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale = printScales.find(target => target !== scale);
  const factor = scale / otherScale;
  const printSolid = solid.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer} = toStl(printSolid,`NederPrint ${SLUG} 1:${otherScale} mm Z-up`);
  await writeFile(path.join(dir,`${SLUG}-1-${otherScale}.stl`),buffer);
  const manifestPath = path.join(dir,`${SLUG}.json`);
  const manifest = JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles = printScales.map(target => `${SLUG}-1-${target}.stl`);
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
