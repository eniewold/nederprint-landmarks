// Sint-Michielskerk aan de Markt in Sittard, rijksmonument 33702.
// De lokale X-as loopt van de barokke voorgevel naar de sacristie.

import { Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3, scale, toStl, union, writeLandmark } from "./efteling-kit.mjs";
import { readFile,writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-michielskerk-sittard";
const ORIGIN = [188947,334436];
const ROTATION = 56.558 * Math.PI / 180;
const AXIS = [Math.cos(ROTATION),Math.sin(ROTATION)];
const BASE = -.5;
const GROUND = 43.702;
const FACE = -23.87;
const FACE_Y = -.71;
const FACE_SKEW = .024;
const SHARED_WALL = 5.635;
const RIDGE = 64.31;
const SPIRE_TIP = 74.03;
const z = nap => nap-GROUND;

// Gemeten 3D BAG-vlakken en BAG-gevellijnen (CC BY 4.0).
const NAVE_PLAN = [[-23.65,-6.86],[14.58,-6.59],[14.29,SHARED_WALL],[-23.50,SHARED_WALL]];
const NAVE_ROOF = [[.01294,-1.30399,63.48740],[-.01613,1.26462,65.02541]];
// De losse dakvlakken van het driezijdige koor, sacristie en zijdeur.
const CHOIR_AND_SACRISTY = [
  [[-0.00134, 0.18769, 47.59527], [[20.64, -7.79], [20.62, -6.41], [16.31, -6.7], [16.31, -7.72], [18.75, -7.71]]],
  [[-0.01717, 1.22035, 60.86865], [[17.83, -3.37], [15.76, -5.97], [16.19, -6.37], [16.31, -6.37], [16.31, -6.7], [20.62, -6.41], [22.91, -6.34], [23.01, -6.01], [20.54, -4.32]]],
  [[0.04354, -0.8644, 54.18648], [[20.52, -0.55], [23.69, -0.62], [23.7, 2.33], [22.68, 2.09], [20.18, -0.54], [20.34, -0.7]]],
  [[0.08374, 0.90146, 54.33311], [[23.69, -0.62], [20.52, -0.55], [20.34, -0.7], [23.68, -4.17]]],
  [[-0.18644, 0.05507, 59.86971], [[15.5, 4.94], [18.1, 3.06], [18.89, 4.84], [18.84, 5.37], [16.93, 5.64], [16.23, 5.64]]],
  [[-0.65951, -0.60173, 70.44286], [[15.98, 1.77], [16.14, 1.23], [16.5, 1.02], [17.06, 0.69], [17.55, 1.81], [18.1, 3.06], [15.5, 4.94], [16.23, 5.64], [14.16, 5.64], [14.25, 3.74], [14.29, 3.0], [15.4, 2.69], [15.09, 1.85], [15.23, 1.77]]],
  [[-1.99544, -0.57232, 92.45058], [[16.6, -0.34], [16.98, 0.51], [17.06, 0.69], [16.5, 1.02], [16.14, 1.23], [15.98, 1.77], [15.23, 1.77], [15.09, 1.85], [14.26, -0.44], [14.47, -0.66], [16.87, -1.26]]],
  [[-1.55621, 1.18852, 87.25342], [[16.81, -1.76], [16.97, -1.59], [16.87, -1.26], [14.47, -0.66], [14.57, -2.79], [15.82, -2.78], [15.91, -2.69]]],
  [[-0.85859, -0.0062, 72.8601], [[17.07, -1.94], [17.32, -2.78], [17.45, -3.23], [17.83, -3.37], [20.54, -4.32], [23.01, -6.01], [22.91, -6.34], [23.67, -6.33], [23.68, -4.17], [20.34, -0.7], [20.18, -0.54], [22.68, 2.09], [23.7, 2.33], [23.71, 5.64], [23.34, 5.64], [23.34, 5.54], [20.78, 5.1], [19.1, 5.33], [18.89, 4.84], [18.1, 3.06], [17.55, 1.81], [17.06, 0.69], [16.98, 0.51], [16.6, -0.34], [16.87, -1.26], [16.97, -1.59], [16.81, -1.76]]],
  [[-0.8595, 0.86332, 75.29575], [[17.45, -3.23], [17.32, -2.78], [17.07, -1.94], [16.81, -1.76], [15.91, -2.69], [15.82, -2.78], [14.57, -2.79], [14.68, -4.98], [15.76, -5.97], [17.83, -3.37]]],
];

function roofed(plan,planes,margin=0) {
  return planes.reduce((solid,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },Manifold.extrude(new CrossSection([ccw(plan)]).offset(margin,"Square"),z(68)-BASE).translate([0,0,BASE]));

}

function loft(first,z0,last,z1) {
  return hull([...ring3(first,z(z0)),...ring3(last,z(z1))]);
}

function edge([x0,y0],[x1,y1],[insideX,insideY],fraction=.5) {
  const x=x0+(x1-x0)*fraction;
  const y=y0+(y1-y0)*fraction;
  let degrees=Math.atan2(y1-y0,x1-x0)*180/Math.PI+90;
  const a=degrees*Math.PI/180;
  if (Math.cos(a)*(insideX-x)+Math.sin(a)*(insideY-y)<0) degrees+=180;
  return [x,y,degrees];
}

function frontProfile(profile,x0,x1,rake=0) {
  const points=profile.map(([offset,nap]) => [offset,z(nap)]);
  return Manifold.extrude(new CrossSection([ccw(points)]),x1-x0)
    .transform([FACE_SKEW,1,0,0,0,0,1,0,1,0,rake,0,x0,FACE_Y,0,1]);
}

function facePlan(depth,width,center) {
  const y0=center-width/2, y1=center+width/2;
  const offset=y=>FACE+FACE_SKEW*(y-FACE_Y);
  return [[offset(y0)-depth,y0],[offset(y0)+.26,y0],[offset(y1)+.26,y1],[offset(y1)-depth,y1]];
}

function frontLoc(offset,depth=0) {
  return [FACE+FACE_SKEW*offset-depth,FACE_Y+offset,-Math.atan(FACE_SKEW)*180/Math.PI];
}

function opening(width,floor,spring,tip) {
  const half=width/2;
  const profile=[[-half,z(floor)],[half,z(floor)]];
  for (let i=0;i<=14;i++) {
    const t=i*Math.PI/14;
    profile.push([half*Math.cos(t),z(spring+(tip-spring)*Math.sin(t))]);
  }
  return profile;
}

function recess(profile,depth,floor,[x,y,angle]) {
  const overlap=.045;
  const slope=1.94;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth+overlap)
    .transform([0,1,0,0,0,0,1,0,1,0,-slope,0,-overlap,0,slope*overlap,1])
    .trimByPlane([0,0,1],z(floor))
    .rotate([0,0,angle]).translate([x,y,0]);
}

function arch(loc,width,floor,spring,tip,depth) {
  return recess(opening(width,floor,spring,tip),depth,floor+.012,loc);
}

function oculus(loc,r,height,depth) {
  const profile=Array.from({length:24},(_,i) => {
    const t=i*Math.PI/12;
    return [r*Math.cos(t),z(height+r*Math.sin(t))];
  });
  return recess(profile,depth,height-r,loc);
}

function cornice(y,width,height,projection,rise) {
  const insetWidth=width-2*projection-.10;
  return loft(facePlan(-.025,insetWidth,y),height-Math.max(rise,projection+.125),facePlan(projection,width,y),height);
}

function profiledCornice(y,width,height,projection) {
  return [
    cornice(y,width,height-.16,projection*.83,.24),
    cornice(y,width+.07,height,projection,.31),
  ];
}

const parts = [
  roofed(NAVE_PLAN,NAVE_ROOF),
  ...CHOIR_AND_SACRISTY.map(([plane,plan]) => roofed(plan,[plane],.012)),
  roofed([[13.84,-.48],[14.26,-.44],[15.09,1.85],[15.40,2.69],[14.29,3.0],[14.25,3.74],
    [14.16,SHARED_WALL],[13.84,SHARED_WALL]],[NAVE_ROOF[0]],.02),
  roofed([[23.34,5.54],[23.34,SHARED_WALL],[16.93,SHARED_WALL],[18.84,5.37],[18.89,4.84],
    [19.10,5.33],[20.78,5.10]],[[-.85859,-.00620,72.86010]],.02),
  roofed([[14.00,-6.62],[14.324,-6.597],[14.619,-7.776],[15.64,-7.361],[15.512,-7.046],
    [16.093,-7.015],[15.979,-6.376],[16.19,-6.37],[15.76,-5.97],[14.68,-4.98],[14.0,-5.2]],
    [NAVE_ROOF[1]],.015),
  roofed([[13.98,-6.56],[14.68,-4.98],[14.47,-.66],[14.29,3.0],[14.16,SHARED_WALL],[13.84,SHARED_WALL]],NAVE_ROOF),
  prism(rect(23.45,-6.329,23.726,SHARED_WALL),BASE,z(52.32)),
  prism([[13.55,-6.58],[16.315,-6.58],[16.315,-7.725],[20.637,-7.794],[20.616,-6.368],
    [23.67,-6.332],[23.716,SHARED_WALL],[13.55,SHARED_WALL]],BASE,z(46.04)),
];

// Drie gevelgeledingen met de kenmerkende gezwenkte voluten en het fronton.
const FACADE_HALF = [
  [6.76,GROUND+BASE],[6.76,56.72],[6.71,57.94],[6.59,58.52],[6.06,58.57],
  [5.50,58.71],[4.93,58.91],[4.37,59.21],[3.88,59.60],[3.43,60.07],
  [3.03,60.70],[2.76,61.47],[2.86,62.66],[2.99,62.84],[2.95,63.01],
  [2.41,63.35],[1.65,63.87],[.81,64.41],[.18,64.92],
];
const FACADE=[...FACADE_HALF,...FACADE_HALF.toReversed().map(([y,h])=>[-y,h])];
parts.push(frontProfile(FACADE,FACE,FACE+.56));

for (const [width,height,projection] of [[13.63,52.07,.42],
  [13.52,58.08,.39],[5.98,63.00,.29]]) {
  parts.push(...profiledCornice(FACE_Y,width,height,projection));
}

for (const offset of [-3.88,3.88]) parts.push(...profiledCornice(FACE_Y+offset,5.72,45.30,.16));

function pilaster(offset,floor,top,width,depth) {
  const y=FACE_Y+offset;
  return [
    prism(facePlan(depth,width,y),z(floor),z(top-.27)),
    loft(facePlan(depth*.95,width,y),top-.42,facePlan(depth+.15,width+.19,y),top-.07),
    loft(facePlan(depth+.15,width+.19,y),top-.07,facePlan(depth+.12,width+.22,y),top+.09),
  ];
}
for (const offset of [-6.15,-2.31,2.31,6.15]) {
  parts.push(...pilaster(offset,GROUND+BASE,51.90,.80,.41));
  parts.push(...pilaster(offset,51.89,57.92,.64,.26));
}
for (const offset of [-2.49,2.49]) parts.push(...pilaster(offset,57.93,62.70,.60,.25));

// Smalle profiellijsten lopen opwaarts langs het hoofdfronton.
for (const sign of [-1,1]) {
  const strip=[[sign*.16,64.68],[sign*2.85,62.87],[sign*2.94,62.96],
    [sign*2.76,63.08],[sign*.20,64.90]];
  parts.push(frontProfile(strip,FACE-.13,FACE+.17,-1.45));
}

function crossRing(width,depth) {
  return rect(FACE+.265-depth/2,FACE_Y-width/2,FACE+.265+depth/2,FACE_Y+width/2);
}
parts.push(
  loft(crossRing(.89,.48),64.35,crossRing(.89,.82),64.62),
  loft(crossRing(.89,.82),64.62,crossRing(.53,.58),65.08),
  loft(crossRing(.53,.58),65.08,crossRing(.51,.55),65.55),
  loft(crossRing(.51,.55),65.55,crossRing(.98,.55),65.83),
  loft(crossRing(.98,.55),65.83,crossRing(.53,.52),66.05),
  loft(crossRing(.53,.52),66.05,crossRing(.47,.49),66.31),
);

for (const offset of [-6.31,6.31]) {
  const center=[FACE+FACE_SKEW*offset+.145,FACE_Y+offset];
  const foot=[center[0]+.12,center[1]];
  parts.push(
    loft(circle(foot,.24,12,Math.PI/12),57.93,circle(center,.40,12,Math.PI/12),58.30),
    loft(circle(center,.40,12,Math.PI/12),58.30,circle(center,.25,12,Math.PI/12),59.04),
    loft(circle(center,.25,12,Math.PI/12),59.04,circle(center,.30,12,Math.PI/12),59.39),
    loft(circle(center,.30,12,Math.PI/12),59.39,circle(center,.24,12,Math.PI/12),59.71),
  );
}

// Tempelfront van de ingang, met eigen zuilen en driehoekig dakje.
for (const offset of [-1.40,1.40]) parts.push(...pilaster(offset,GROUND+BASE,48.17,.47,.35));
parts.push(frontProfile([[-1.75,48.02],[1.75,48.02],[1.75,48.17],[0,49.12],[-1.75,48.17]],FACE-.30,FACE+.16,-1.63));

const cuts = [
  arch(frontLoc(0,.01),1.75,43.91,46.92,47.39,.41),
  arch(frontLoc(0),.67,49.28,50.06,50.36,.18),
  arch(frontLoc(0),2.73,52.57,56.82,57.31,.37),
  arch(frontLoc(0),3.68,58.76,61.60,62.25,.19),
  oculus(frontLoc(0),.35,63.81,.17),
];
for (const offset of [-4.47,4.47]) {
  cuts.push(oculus(frontLoc(offset),1.17,49.29,.15));
  cuts.push(oculus(frontLoc(offset),.93,49.29,.26));
  cuts.push(arch(frontLoc(offset),1.71,52.86,55.73,56.22,.24));
}

const BUTTRESSES = [
  [-19.52,-18.512,-8.00],[-15.250,-14.180,-7.99],[-11.094,-10.057,-7.955],
  [-6.915,-5.868,-7.93],[-2.766,-1.693,-7.915],[1.381,2.465,-7.881],
  [5.543,6.621,-7.851],[9.728,10.801,-7.794],[14.619,15.519,-7.664],
];
for (const [first,last,outside] of BUTTRESSES) {
  const against=-6.66+(first+5)*.006;
  const at=(edge,shift)=>rect(first+shift,edge,last-shift,against+.21);
  parts.push(
    prism(at(outside,0),BASE,z(47.59)),
    loft(at(outside,0),47.59,at(outside+.31,.036),47.99),
    prism(at(outside+.31,.036),z(47.96),z(52.78)),
    loft(at(outside+.31,.036),52.74,at(outside+.51,.05),53.12),
    roofed(at(outside+.51,.05),NAVE_ROOF),
  );
}

for (const u of [-21.30,-16.86,-12.63,-8.53,-4.35,-.18,3.98,8.15,12.55]) {
  const v=-6.86+(u+24)*.27/38.65;
  cuts.push(arch([u,v,89.6],1.61,49.14,54.78,55.22,.31));
}

// De sacristie heeft een eigen twee verdieping hoge pilastergevel.
const BACK=23.69;
function backPillar(y,floor,top,width,reach) {
  const first=rect(BACK-.15,y-width/2,BACK-.064,y+width/2);
  const last=rect(BACK-.15,y-width/2,BACK+reach,y+width/2);
  return [loft(first,floor,last,floor+.25),prism(last,z(floor+.25),z(top))];
}
for (const y of [-5.85,-2.53,1.42,5.25]) parts.push(...backPillar(y,44.26,52.47,.47,.15));
for (const height of [48.75,52.67]) {
  parts.push(loft(rect(BACK-.20,-6.27,BACK-.022,SHARED_WALL),height-.30,
    rect(BACK-.20,-6.27,BACK+.20,SHARED_WALL),height));
}
for (const y of [-4.17,-.55,3.39]) {
  const door=y>3;
  const lower=door?44.13:45.47;
  cuts.push(arch([BACK,y,180],door?1.31:1.18,lower,47.39,47.72,.23));
  cuts.push(arch([BACK,y,180],1.26,49.28,51.14,51.43,.22));
}
const SMALL_GABLE_HALF=[[3.06,52.27],[3.02,52.77],[2.78,53.10],[2.48,53.33],[2.14,53.61],
  [1.85,54.02],[1.80,54.39],[1.37,54.75],[.79,55.18],[.16,55.56]];
const courtyardGable=[...SMALL_GABLE_HALF,...SMALL_GABLE_HALF.toReversed().map(([y,h])=>[-y,h])];
parts.push(frontProfile(courtyardGable,23.54,23.708,1.48).translate([0,.09,-.19]));
cuts.push(arch([BACK,-.60,180],1.12,53.01,54.52,54.88,.22));

// De gemeten dakkapel ligt op het vrije zuidoostelijke dakvlak.
const DORMER_NEAR=[-16.45,-4.65];
parts.push(roofed(rect(-17.01,-4.65,-15.89,-3.37),
  [[.95,.37,77.435],[-.95,.37,46.180]]));
cuts.push(arch([...DORMER_NEAR,90],.59,59.47,59.81,59.97,.115));

const DORMER_EAST=[10.74,-3.56];
parts.push(roofed(rect(10.17,-3.56,11.31,-2.14),
  [[.95,.31,51.908],[-.95,.31,72.314]]));
cuts.push(arch([...DORMER_EAST,90],.59,60.44,60.73,60.99,.105));

const DORMER_BACK=[16.18,-.59];
parts.push(roofed(rect(15.27,-1.16,16.18,-.02),
  [[-.25,.90,65.996],[-.25,-.90,64.934]]));
cuts.push(arch([...DORMER_BACK,180],.58,60.65,61.03,61.19,.115));

// Achtkantige dakruiter met lantaarn, ingesnoerde ui, sierkraag en naald.
const TURRET=[8.28,-.46];
const octagon=apothem=>circle(TURRET,apothem/Math.cos(Math.PI/8),8,Math.PI/8);
const APOTHEMS=[
  [1.31,62.31],[1.18,64.34],[1.01,65.25],[.965,67.46],[1.22,67.83],[1.275,68.02],
  [.90,68.44],[.985,68.79],[.962,69.18],[.836,69.57],[.655,69.89],[.527,70.32],
  [.545,70.70],[.653,71.14],[.634,71.51],[.539,71.73],[.643,72.04],[.498,72.19],[.235,SPIRE_TIP],
];
for (let index=0;index<APOTHEMS.length-1;index++) {
  const [radius,bottom]=APOTHEMS[index];
  const [next,top]=APOTHEMS[index+1];
  parts.push(loft(octagon(radius),bottom,octagon(next),top));
}
const louvre=octagon(1.013);
for (let index=0;index<louvre.length;index++) {
  const opening=edge(louvre[index],louvre[(index+1)%louvre.length],TURRET);
  cuts.push(arch(opening,.65,65.69,67.44,67.69,.105));
}

// De beelden en het grote mergelreliëf blijven aan hun nisachtergrond
// verbonden. Kleine armen en attributen zijn op schaal samengevoegd.
const reliefs=[];
function figure(profile,offset,front,back) {
  const shape=profile.map(([width,nap])=>[offset+width,nap]);
  return frontProfile(shape,FACE+front,FACE+back,-1.62);
}
for (const offset of [-4.47,4.47]) {
  reliefs.push(figure([[-.36,53.01],[.36,53.01],[.25,53.86],[.32,54.31],[.20,54.59],
    [.16,54.88],[.03,54.96],[-.17,54.84],[-.21,54.67],[-.34,54.37],[-.29,53.92]],offset,.12,.31));
}
reliefs.push(
  figure([[-.42,59.15],[.45,59.15],[.39,59.80],[.50,60.17],[.38,60.47],[.28,60.61],
    [.16,60.71],[.19,60.98],[.04,61.20],[-.18,61.18],[-.28,60.98],[-.24,60.70],[-.37,60.32]],-.79,.085,.25),
  figure([[-.43,59.05],[.44,59.05],[.43,59.37],[.27,59.80],[.20,60.22],[.28,60.49],
    [.19,60.70],[-.04,60.73],[-.21,60.49],[-.16,60.25],[-.38,60.04]],.71,.10,.25),
);

// Houd de volledige gedeelde bouwmuur op de eigen BAG-grens.
const inside=prism([[-40,-15],[40,-15],[40,SHARED_WALL],[-18.41,SHARED_WALL],[-18.42,8],[-40,8]],BASE-.01,z(78));
const carved=union(parts).subtract(union(cuts));
const solid=union([carved,...reliefs]).intersect(inside).simplify(.001);
const components=solid.decompose();
if (solid.status() !== "NoError" || components.length !== 1 || solid.genus() !== 0) {
  const diagnostics=components.map(component=>[component.volume(),component.boundingBox()]);
  throw new Error("De kerk moet één gesloten volume vormen. "+JSON.stringify([solid.status(),solid.genus(),diagnostics]));
}
components.forEach(component=>component.delete());

const STANDALONE_SCALES = [100,1000];
const requestedScale=flag("--scale",undefined);
if (!Number.isFinite(scale) || scale <= 0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug: SLUG,
  base: BASE,
  nodes: [["building:kerk",solid]],
  catalog: {
    name: "Sint-Michielskerk",
    origin: ORIGIN,
    xAxis: AXIS,
    groundOffsetMetres: 0,
    groundSamplePoints: [[-23.2,6.549],[-25.12,.1],[-25.12,-6.8],[-10.785,-8.621],[-3,-8.7],[5,-8.7],[13.2,-8.7],[18.55,-8.55],[24.4,0],[24.365,6.204]],
    replacesBuildings: ["NL.IMBAG.Pand.1883100000010649"],
    description: "Eenbeukige Paterskerk in Sittard met barokke marktgevel, driezijdig koor, ingesnoerde dakruiter en tweelaagse sacristie.",
    realWorld: {
      groundNapM: GROUND,
      ridgeNapM: RIDGE,
      facadePedimentTipNapM: 64.92,
      facadeCrossTopNapM: 66.31,
      roofTurretTopNapM: SPIRE_TIP,
      ahnPeakNapM: 74.808,
    },
    sources: [
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/33702",
      "https://www.rk-kerken-sittard.nl/?page_id=401",
      "https://www.openmonumentendag.nl/monument/st-michielskerk-2/",
      "https://www.christelijk-bouwen-door-de-eeuwen-heen.nl/barokarchitectuur-nederland/sint-michielskerk-sittard",
      "https://www.historiesittard.nl/sittardintro/St.-Michielskerk.html",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1883100000010649",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
    ],
  },
});

if (requestedScale === undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const otherScale=STANDALONE_SCALES.find(target=>target!==scale);
  const file=SLUG+"-1-"+otherScale+".stl";
  const factor=scale/otherScale;
  const printSolid=solid.translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(printSolid,"NederPrint "+SLUG+" 1:"+otherScale+" mm Z-up");
  await writeFile(path.join(dir,file),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=STANDALONE_SCALES.map(target=>SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
