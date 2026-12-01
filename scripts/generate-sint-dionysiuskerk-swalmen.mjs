// Sint-Dionysiuskerk, ook Rozenkerkje, in Asselt.
// De X-as loopt van de westelijke Cuypers-uitbreiding naar de oosttoren.
import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-dionysiuskerk-swalmen";
const GROUND = 21.45;
const BASE = -2.35;
const ANGLE = 9.55 * Math.PI / 180;
const AXIS = .94;
const z = nap => nap - GROUND;

function roofed(outline, planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,BASE,z(38)));
}

function alongX(ridge, center, southPitch, northPitch=southPitch) {
  return [[0,southPitch,ridge-southPitch*center],[0,-northPitch,ridge+northPitch*center]];
}

function alongY(ridge, center, pitch) {
  return [[pitch,0,ridge-pitch*center],[-pitch,0,ridge+pitch*center]];
}

function loft(sections) {
  return union(sections.slice(1).map(([upper,top],i) =>
    hull([...ring3(sections[i][1],z(sections[i][0])),...ring3(top,z(upper))])));
}

function wallTop(x0,x1,y0,y1,top) {
  return prism(rect(x0,y0,x1,y1),BASE,z(top));
}

function opening(width, floor, spring, crest, pointed) {
  const r = width / 2;
  const outline = [[-r,z(floor)],[r,z(floor)]];
  for (let i=0;i<=16;i++) {
    const t = i*Math.PI/16;
    const rise = pointed ? (1-Math.abs(Math.cos(t)))**.68 : Math.sin(t);
    outline.push([r*Math.cos(t),z(spring+(crest-spring)*rise)]);
  }
  return outline;
}

function recess(profile, floor, depth, x, y, angle) {
  const overlap = .085;
  const incline = 1.83;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth+overlap)
    .transform([0,1,0,0,0,0,1,0,1,0,-incline,0,-overlap,0,incline*overlap,1])
    .trimByPlane([0,0,1],z(floor+.01))
    .rotate([0,0,angle]).translate([x,y,0]);
}

const nave = [[-5.98,-3.82],[3.48,-3.83],[3.5,4.32],[3.44,5.60],[-5.68,5.68]];
const choir = [[3.17,-2.36],[8.49,-2.30],[8.53,-2.65],[9.75,-2.62],[9.77,4.27],[3.22,4.34]];
const west = [[-11.79,-2.36],[-6.87,-2.37],[-5.75,-1.89],[-5.73,3.55],[-10.01,4.17],[-11.80,4.13]];
const southArm = [[-9.91,-6.84],[-6.58,-6.87],[-5.35,-5.62],[-5.39,-3.60],[-7.66,-1.60],[-9.96,-2.15]];
const northArm = [[-10.12,3.9],[-6.89,3.1],[-5.83,6.12],[-5.58,8.64],[-10.12,8.63]];
const parts = [
  roofed(nave,alongX(34.03,AXIS,1.02,1.09)),
  roofed(choir,alongX(31.13,.77,1.015,.94)),
  roofed(west,alongX(31.67,.82,1.04,1.04)),
  roofed(southArm,alongY(29.96,-7.60,1.02)),
  roofed([[-7.02,-2.36],[-5.66,-3.66],[-5.65,-1.80]],alongX(31.67,.82,1.04)),
  roofed(northArm,alongY(29.95,-7.72,1.04)),
];

function roundedAnnex(cx,cy,r,eave,top) {
  const ring = radius => circle([cx,cy],radius,18);
  return loft([[GROUND+BASE,ring(r)],[eave-.40,ring(r)],[eave,ring(r+.115)],[top,ring(.24)]]);
}

parts.push(roundedAnnex(-5.60,8.55,1.16,28.48,30.50),
  roundedAnnex(-5.49,-6.77,1.15,28.51,30.64));

// Diagonale steunberen tegen de westgevel en de vier torenhoeken.
function angledButtress(inner,outer,width,shoulder,neck,tip) {
  const [dx,dy] = [outer[0]-inner[0],outer[1]-inner[1]];
  const distance = Math.hypot(dx,dy);
  const a = [-dy/distance,dx/distance];
  const plan = (extension,span) => {
    const end = [inner[0]+extension*dx,inner[1]+extension*dy];
    return [[inner[0]-a[0]*span,inner[1]-a[1]*span],[end[0]-a[0]*span,end[1]-a[1]*span],
      [end[0]+a[0]*span,end[1]+a[1]*span],[inner[0]+a[0]*span,inner[1]+a[1]*span]];
  };
  return loft([[GROUND+BASE,plan(1,width/2)],[shoulder,plan(1,width/2)],
    [neck,plan(.64,width*.46)],[tip,plan(.23,width*.36)]]);
}
parts.push(angledButtress([-11.58,3.66],[-13.20,5.20],.88,27.04,27.51,28.64),
  angledButtress([-11.53,-1.87],[-13.04,-3.53],.90,27.11,27.56,28.58),
  angledButtress([13.58,-.70],[14.04,-1.02],.58,26.89,27.24,29.03),
  angledButtress([13.50,2.88],[13.93,3.14],.56,26.92,27.32,29.06));

const TX = 11.69;
const TY = 1.107;
const box = (depth,width) => rect(TX-depth,TY-width,TX+depth,TY+width);
parts.push(
  wallTop(9.58,13.87,-1.00,3.19,26.66),
  prism(box(2.07,1.96),z(26.56),z(30.76)),
  prism(box(2.01,1.89),z(30.70),z(32.65)),
  loft([[32.43,box(1.97,1.86)],[32.78,box(2.13,2.02)],
    [33.20,box(1.54,1.47)],[34.05,box(.98,.91)],[35.42,box(.70,.62)],
    [36.58,box(.46,.43)],[37.73,box(.23,.23)]]),
);

// Kleine houten dakkapellen vormen afzonderlijke, in het leien dak ingebedde bouwdelen.
for (const [u,v,top] of [[-.85,2.46,33.45],[-1.40,-1.03,33.27],[6.40,-.68,30.50],[6.22,2.25,30.50]]) {
  const dormer = rect(u-.48,v-.62,u+.48,v+.62);
  parts.push(roofed(dormer,alongY(top,u,1.02)));
}

const cuts = [];
function arch(x,y,angle,width,floor,spring,crest,depth,pointed = false) {
  cuts.push(recess(opening(width,floor,spring,crest,pointed),floor,depth,x,y,angle));
}

for(const side of [-1,1]) {
  const y = side<0?-3.81:5.63;
  for(const x of [-3.47,-1.24,1.00]) arch(x,y,-90*side,1.16,25.25,28.08,28.83,.48);
  const cy = side<0?-2.36:4.29;
  arch(6.39,cy,-90*side,1.00,25.12,26.37,26.96,.47);
  for(const x of [-6.91,-8.25]) arch(x,side<0?-6.83:8.61,-90*side,.61,24.26,25.71,26.10,.29);
}
arch(-11.80,.77,0,1.13,23.91,25.45,25.99,.36);
cuts.push(recess(circle([.82,z(27.30)],.89,22),26.42,.27,-11.80,0,0));
arch(13.875,TY,180,1.94,21.85,24.25,25.16,.52,true);
arch(13.87,TY,180,1.21,26.29,27.95,29.03,.47,true);
for(const [x,y,a] of [[13.70,TY,180],[9.67,TY,0],[TX,3.00,-90],[TX,-.79,90]]) {
  arch(x,y,a,.98,29.73,30.64,31.25,.40);
}
cuts.push(recess(circle([0,z(33.54)],.43,18),33.10,1.53,13.33,TY,180));

let solid = union(parts).subtract(union(cuts)).simplify(.0015);
const pieces = solid.decompose();
if (solid.status() !== "NoError" || pieces.length !== 1 || solid.genus() !== 0) {
  throw new Error("De kerk moet één gesloten volume vormen.");
}
pieces.forEach(piece => piece.delete());

const requested = flag("--scale",undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");
await writeLandmark({
  slug: SLUG,
  base: BASE,
  nodes: [["building:kerk",solid]],
  catalog: {
    name: "Sint-Dionysiuskerk Asselt",
    origin: [198614,359676],
    xAxis: [Math.cos(ANGLE),Math.sin(ANGLE)],
    groundOffsetMetres: 0,
    groundSamplePoints: [[0,-4.5],[0,5.9],[7,4.7],[14.6,1]],
    replacesBuildings: ["NL.IMBAG.Pand.0957100000241062"],
    description: "Het Rozenkerkje in Asselt met het romaanse schip, de lagere oostpartij, de laatgotische toren met ingesnoerde spits en de Cuypers-uitbreiding aan de westzijde.",
    realWorld: { groundNapM: GROUND, naveRidgeNapM: 34.03, choirRidgeNapM: 31.13, towerTopNapM: 37.73 },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/34972",
      "https://www.museumasselt.nl/dionysiuskerkje/",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/asselt/dionysius",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0957100000241062",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
    ],
  },
});

if (requested === undefined) {
  const dir = path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const file = SLUG + "-1-100.stl";
  const printSolid = solid.translate([0,0,-BASE]).scale([10,10,10]);
  const { buffer } = toStl(printSolid,"NederPrint " + SLUG + " 1:100 mm Z-up");
  await writeFile(path.join(dir,file),buffer);
  const manifestPath = path.join(dir,SLUG + ".json");
  const manifest = JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles = [file,SLUG + "-1-1000.stl"];
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
