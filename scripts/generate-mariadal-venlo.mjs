// Voormalige grote buitenkapel (1902) van klooster Mariadal, Venlo, RM 524775.
// Lokale +X volgt de hoofdnok van de aansluiting aan het klooster naar het straatportaal.
import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3,
  scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "mariadal-venlo";
const ORIGIN = [210862,377873];
const ROTATION = -42.72 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION),Math.sin(ROTATION)];
const BASE = -.50;
const GROUND = 21.08;
const TIP = 49.66;
const z = nap => nap-GROUND;

// BAG-grondslag en afzonderlijke gemeten 3D BAG-dakvlakken (CC BY 4.0).
const FOOTPRINT = [
  [10.44788,4.93823], [10.48451,5.5206], [9.62407,5.45154], [9.60796,6.34455], [7.89546,6.43467],
  [7.91543,5.40775], [4.7668,5.41989], [4.82141,6.27611], [4.11323,6.24557], [4.0233,5.37306],
  [0.3785,5.36532], [0.37128,6.2325], [-0.38711,6.3094], [-0.46009,5.41853], [-4.22395,5.26408],
  [-4.17467,6.23516], [-4.90121,6.20536], [-4.84097,5.33677], [-9.2091,5.37977], [-9.24139,-3.09184],
  [-9.30946,-4.81938], [-4.95393,-4.60994], [-5.01202,-5.60686], [-4.17876,-5.54521], [-4.21109,-4.63315],
  [-3.33044,-4.7319], [-3.29519,-6.13944], [-1.31411,-6.13127], [-1.42467,-4.6068], [-0.32104,-4.66844],
  [-0.36823,-5.58723], [0.38341,-5.5846], [0.37759,-4.66441], [4.04216,-4.58669], [4.07449,-5.51643],
  [4.83355,-5.55868], [4.82031,-4.59361], [8.94216,-4.56594], [8.96427,-5.53915], [9.67453,-5.45633],
  [9.66383,-4.76522], [10.41192,-4.78085], [10.41919,-4.38485], [10.42559,-4.09991], [9.58626,-4.06508],
  [9.55334,-1.76385], [9.99648,-1.74257], [9.9989,-1.37964], [9.61013,-1.3684], [9.62536,2.16013],
  [10.00317,2.08706], [10.00094,2.56411], [9.59312,2.54143], [9.59833,4.9296],
];
const SOUTH_ROOF = [0.000675,1.572989,39.537152];
const NORTH_ROOF = [0.006139,-1.548106,40.468747];
const SIDE_ENTRY_ROOF = [0.014956,0.514228,26.871627];
const roof = [SOUTH_ROOF,NORTH_ROOF];
const actualPlan = new CrossSection([ccw(FOOTPRINT)]);

function roofed(outline, planes, exact=true, foot=BASE) {
  const shape = new CrossSection([ccw(outline)]);
  return planes.reduce((solid,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },Manifold.extrude(exact?shape.intersect(actualPlan):shape,z(51)-foot).translate([0,0,foot]));
}
function solidLoft(first, h0, last, h1) {
  return hull([...ring3(first,z(h0)),...ring3(last,z(h1))]);
}

function rearGable() {
  const centre=.296;
  const steps=[[.44,40.31],[1.22,39.71],[2.04,38.43],[2.88,37.17],[3.72,35.86],[4.51,34.54],[5.06,33.31]];
  const right=[];
  for(const [index,[edge,top]] of steps.entries()) {
    if(index) right.push([centre+steps[index-1][0],z(top)]);
    right.push([centre+edge,z(top)]);
  }
  const left=right.toReversed().map(([y,zLevel])=>[2*centre-y,zLevel]);
  const outline=[[centre-5.06,BASE],...left,...right,[centre+5.06,BASE]];
  return Manifold.extrude(new CrossSection([ccw(outline)]),.37)
    .transform([0,1,0,0, 0,0,1,0, 1,0,0,0, -9.32,0,0,1])
    .intersect(prism(FOOTPRINT,BASE,z(42)));
}

const parts = [
  prism(FOOTPRINT,BASE,z(23.30)),
  // Verbind de gemeten gevel en het portaal over hun gezamenlijke naad.
  prism([[-4.214,-4.634],[-3.329,-4.733],[-3.329,-4.50],[-4.214,-4.50]],BASE,z(25.15)),
  roofed([[-9.5,-4.76],[9.67,-4.63],[9.67,5.47],[-9.25,5.42]],roof),
  roofed([[-4.0,-6.18],[-1.28,-6.18],[-1.28,-4.50],[-4.0,-4.50]],[SIDE_ENTRY_ROOF]),
  rearGable(),
  roofed(rect(9.34,-4.57,9.655,5.40),[[.000675,1.572989,39.98],[.006139,-1.548106,40.92]],false),
];

function buttress(start,end,inner,far,top) {
  const band = (t,indent) => rect(start+indent,Math.min(inner,t),end-indent,Math.max(inner,t));
  const box=band(far,0);
  const mid=band(inner+(far-inner)*.72,.028);
  const high=band(inner+(far-inner)*.40,.065);
  return union([
    prism(box,BASE,z(top-3.54)),
    solidLoft(box,top-3.67,mid,top-2.95),
    prism(mid,z(top-3.04),z(top-1.42)),
    solidLoft(mid,top-1.53,high,top-.94),
    prism(high,z(top-1.01),z(top-.23)),
    solidLoft(high,top-.32,band(inner+(far-inner)*.14,.085),top+.015),
  ]).intersect(prism(FOOTPRINT,BASE,z(43)));
}
for (const [start,end] of [[-5.01,-4.18],[-.37,.38],[4.04,4.84],[8.95,9.68]]) {
  parts.push(buttress(start,end,-4.45,-5.61,31.89));
}
for (const [start,end] of [[-4.91,-4.17],[-.39,.38],[4.11,4.83],[7.89,9.64]]) {
  parts.push(buttress(start,end,5.29,6.43,31.58));
}
function frontSupport(y0,y1,top) {
  const end=rect(9.48,y0,10.53,y1);
  const end2=rect(9.48,y0+.025,10.26,y1-.025);
  const end3=rect(9.48,y0+.06,10.00,y1-.055);
  const member=union([prism(end,BASE,z(top-2.19)),
    solidLoft(end,top-2.28,end2,top-1.72),prism(end2,z(top-1.81),z(top-.98)),
    solidLoft(end2,top-1.10,end3,top-.34),prism(end3,z(top-.42),z(top))]);
  return member.intersect(prism(FOOTPRINT,BASE,z(42)));
}
parts.push(frontSupport(-4.83,-4.02,32.74),frontSupport(4.88,5.61,32.68),
  frontSupport(-1.78,-1.34,33.64),frontSupport(2.07,2.60,33.44));

// Taps ondersteunde gootlijsten langs de vrije gebouwzijden.
for(const [v,side] of [[-4.64,-1],[5.37,1]]) {
  const m = side<0?SOUTH_ROOF:NORTH_ROOF;
  const pts=[];
  for(const u of [-8.98,9.50]) {
    const h=m[0]*u+m[1]*v+m[2];
    pts.push([u,v-side*.19,z(h-.48)],[u,v-side*.19,z(h+.045)],
      [u,v+side*.21,z(h+.04)],[u,v+side*.12,z(h-.16)]);
  }
  parts.push(hull(pts));
}

function pointed(width, bottom, spring, tip) {
  const r=width/2;
  const p=[[-r,z(bottom)],[r,z(bottom)]];
  for(let i=0;i<=12;i++) {
    const y=r*(1-i/6);
    const curve=Math.sqrt(Math.max(0,4-(1+Math.abs(y/r))**2))/Math.sqrt(3);
    p.push([y,z(spring+(tip-spring)*curve)]);
  }
  return p;
}
function recess(profile, depth, minHeight, [x,y,angle], incline=1.64) {
  const overlap=.045;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth+overlap)
    .transform([0,1,0,0, 0,0,1,0, 1,0,-incline,0, -overlap,0,incline*overlap,1])
    .trimByPlane([0,0,1],z(minHeight))
    .rotate([0,0,angle]).translate([x,y,0]);
}
function arch(at,width,bottom,spring,head,depth) {
  return recess(pointed(width,bottom,spring,head),depth,bottom+.012,at);
}
function disk(at,r,height,depth) {
  return recess(circle([0,z(height)],r,14),depth,height-r,at);
}
const details = [];

function dormer(u,v,side,top) {
  const y0=v-side*1.67;
  const y1=v+side*.10;
  const pitch=1.07;
  const outline=rect(u-.67,Math.min(y0,y1),u+.67,Math.max(y0,y1));
  const body=roofed(outline,[[pitch,0,top-pitch*u],[-pitch,0,top+pitch*u]],false,z(32.04));
  details.push(arch([u,y1,-side*90],.59,top-1.46,top-.83,top-.62,.22));
  return body;
}

const bays = [-6.83,-2.30,2.16,6.63];
for (const u of bays) {
  parts.push(dormer(u,-3.96,-1,35.27),dormer(u,4.66,1,35.32));
  const southWall = u < -4 ? -4.760 : u < 0 ? -4.732 : -4.684;
  details.push(arch([u,southWall,90],2.42,24.73,28.86,30.77,.43),
    arch([u,5.373,-90],2.44,24.74,28.74,30.72,.37));
  for (const [x,v,angle] of [[u,southWall+.269,90],[u,5.373-.29,-90]]) {
    details.push(disk([x,v,angle],.49,29.79,.24));
  }
}
details.push(arch([-2.36,-6.127,90],1.22,21.32,22.72,23.65,.35));

const frontV=.38;
details.push(arch([9.622,frontV,180],2.88,25.98,30.04,32.95,.31),
  arch([9.388,frontV,180],2.28,26.01,30.26,32.48,.29),
  arch([9.636,frontV,180],2.67,21.24,24.10,25.42,.24),
  arch([9.456,frontV,180],2.08,21.25,23.86,25.07,.42));
for (const [distance,w,bottom,top] of [
  [2.26,.55,25.84,34.87],[3.14,.52,25.79,33.68],[4.07,.47,25.78,32.32],
  [.88,.61,34.10,37.88],
]) {
  for(const sign of [-1,1]) {
    details.push(arch([9.64,frontV+sign*distance,180],w,bottom,top-.57,top,.26));
  }
}
details.push(arch([9.645,frontV,180],.59,36.22,38.67,39.49,.22));
for (const sign of [-1,1]) {
  for(const distance of [2.22,2.90,3.55]) {
    details.push(arch([9.62,frontV+sign*distance,180],.47,23.18,24.67,25.14,.18));
  }
}

// Hoofdvorm dakruiter uit AHN onderaan en ijking van de RCE-foto bovenaan.
// Het smalle kruis boven de achtzijdige leiennaald is in de STL weggelaten.
const SX=-7.02, SY=.29;
const square=(radius)=>rect(SX-radius,SY-radius,SX+radius,SY+radius);
const oct=(radius)=>circle([SX,SY],radius,8,Math.PI/8);
parts.push(
  solidLoft(square(.725),38.08,square(.632),41.24),
  solidLoft(square(.632),41.13,square(.654),42.74),
  solidLoft(square(.645),42.43,square(.830),42.95),
  solidLoft(square(.817),42.93,oct(.530),44.12),
  solidLoft(oct(.535),44.04,oct(.246),TIP),
);
for (const degrees of [0,90,180,270]) {
  const a=degrees*Math.PI/180;
  const point=[SX-.642*Math.cos(a),SY-.642*Math.sin(a),degrees];
  details.push(arch(point,.76,41.28,42.18,42.62,.22));
}

// Stenen bekroning boven de topgevel, vereenvoudigd tot een stevige kruisbloem.
const finialFoot=rect(9.18,-.043,9.64,.737);
const finialNeck=rect(9.28,-.04,9.91,.73);
parts.push(solidLoft(finialFoot,39.22,finialNeck,40.76),
  solidLoft(rect(9.285,-.029,9.895,.70),40.72,rect(9.39,.02,9.95,.64),41.60));

const chapel = union(parts).subtract(union(details)).simplify(.001);
if (chapel.status()!=="NoError" || chapel.decompose().length!==1 || chapel.genus()!==0) {
  throw new Error("De buitenkapel moet één gesloten volume vormen.");
}
const PRINT_SCALES = [1000,100];
const requestedScale = flag("--scale",undefined);
if (!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal.");

await writeLandmark({
  slug: SLUG, base: BASE, nodes: [["building:kapel",chapel]],
  catalog: {
    name: "Buitenkapel Mariadal, Venlo",
    origin: ORIGIN, xAxis: AXIS, groundOffsetMetres: 0,
    groundSamplePoints: [[-2.954415,5.778965],[-2.754223,-6.967012],[2.754223,6.967012],
      [2.898153,-7.192059],[7.671921,6.063549],[7.532905,-6.315089],[13.09925,.186127],[12.900696,4.0862],[11.856579,-4.364233]],
    replacesBuildings: ["NL.IMBAG.Pand.0983100000008774"],
    description: "Neogotische buitenkapel van voormalig Dominicanessenklooster Mariadal uit 1902, met spaarvelden, gotische vensters, ingesnoerde dakruiter, dakkapellen en steunberen.",
    realWorld: {groundNapM:GROUND,ridgeNapM:40.04,estimatedSpireTipNapM:TIP},
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/524775",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/venlo/klooster-mariadal-voormalig",
      "https://www.christelijk-bouwen-door-de-eeuwen-heen.nl/traditionalisme-architectuur/traditionalisme-architectuur-foto-s/klooster-mariadal-venlo",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0983100000008774",
      "https://www.pdok.nl/introductie/-/article/actueel-hoogtebestand-nederland-ahn",
    ],
  },
});

if (requestedScale === undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const largerScale=100;
  const filename=SLUG+"-1-"+largerScale+".stl";
  const factor=scale/largerScale;
  const body=chapel.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(body,"NederPrint "+SLUG+" 1:"+largerScale+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=PRINT_SCALES.map(target=>SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
