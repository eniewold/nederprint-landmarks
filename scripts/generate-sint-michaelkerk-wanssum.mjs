// Sint-Michaëlkerk in Wanssum, J. Coumans, 1950–1951.
// +X volgt de nok van de westelijke roosgevel naar de oostelijke apsis.
import {
  Manifold, CrossSection, ccw, circle, flag, hull, prism, rect, ring3,
  scale, toStl, union, writeLandmark,
} from "./efteling-kit.mjs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const SLUG = "sint-michaelkerk-wanssum";
const ORIGIN = [202772,394403];
const YAW = 21.10*Math.PI/180;
const AXIS = [Math.cos(YAW),Math.sin(YAW)];
const GROUND = 15.3060;
const BASE = -.55;
const GROUND_SAMPLES = [[-24,-5],[-22,-11],[-8,-16],[5,-15],[19,-13],[26,1],[21,16],[2,14],[-15,15]];
const RIDGE = 36.35;
const TIP = 42.78;
const z = metresNap=>metresNap-GROUND;

// Kadaster/PDOK BAG (CC0) en 3D BAG LoD2.2 (CC BY 4.0).
// Dakvlakken 142/151/153/154; vereffend op een aansluitende nok en twee dakknikken.
const SHIP_S = [-.00047,1.128,36.950];
const SHIP_N = [-.00068,-1.13258,35.757];
const AISLE_S = [.00035,.65127,33.372];
const AISLE_N = [.00012,-.64234,32.594];

function roofOver(plan, planes) {
  let solid = prism(plan,BASE,z(49));
  for (const [a,b,c] of planes) {
    const normal = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/normal,b/normal,-1/normal],-z(c)/normal);
  }
  return solid;
}

function loftBetween(lowPlan, lo, highPlan, hi) {
  return hull([...ring3(lowPlan,z(lo)),...ring3(highPlan,z(hi))]);
}

const nave = roofOver([
  [-21.648,-6.979],[18.135,-6.965],[18.38,-.54],[17.78,6.06],[-21.631,6.066],
],[SHIP_S,SHIP_N]);
const southAisle = roofOver([
  [-21.009,-10.337],[12.659,-10.336],[12.66,-6.77],[-20.991,-6.78],
],[AISLE_S,SHIP_S]);
const northAisle = roofOver([
  [-15.801,5.75],[18.1,5.72],[12.305,9.387],[-15.176,9.424],[-15.795,9.404],
],[AISLE_N,SHIP_N]);

const apsePlan = [
  [17.45,-6.96],[18.104,-6.965],[20.376,-6.495],[22.34,-5.258],
  [23.745,-3.411],[24.415,-1.189],[24.263,1.127],[23.31,3.243],
  [21.677,4.89],[19.569,5.861],[17.45,6.06],
];
const apse = hull([
  ...ring3(apsePlan,BASE),...ring3(apsePlan,z(29.08)),
  [18.39,-.52,z(36.35)],[17.76,-.52,z(36.35)],
]);

const baptistryPlan = [
  [-15.18,8.94],[-9.582,8.94],[-9.582,10.289],[-10.301,10.290],[-10.299,12.268],
  [-11.713,13.669],[-13.715,13.682],[-15.132,12.27],
];
const baptistryCoping = baptistryPlan.map(([u,v])=>[-12.75+(u+12.75)*1.038,10.5+(v-10.5)*1.034]);
const baptistry = union([
  prism(baptistryPlan,BASE,z(19.88)),
  hull([
    ...ring3(baptistryPlan,z(19.67)),...ring3(baptistryCoping,z(19.89)),
    ...ring3(rect(-12.92,10.21,-12.49,11.67),z(22.28)),
  ]).intersect(prism(baptistryPlan,BASE,z(23.2))),
  loftBetween(rect(-13,10.63,-12.42,11.25),22.12,rect(-12.94,10.71,-12.48,11.17),22.68),
]);

// Het noordelijke poortje en het zuidelijke driezijdig open ingangsportaal.
const northDoorPlan = rect(-18.348,7.07,-15.60,9.08);
const northDoor = union([
  prism(rect(-18.355,7.07,-15.60,9.08),BASE,z(18.87)),
  hull([...ring3(northDoorPlan,z(18.78)),[-16.95,7.69,z(20.64)],[-17.18,7.73,z(20.64)]]),
]);
const porticoPlan = rect(-15.895,-14.945,-9.61,-10.02);
const portico = roofOver(porticoPlan,[
  [1.052,-.015,37.77],[-1.064,-.027,10.55],[0,1.51,43.745],
]);
function porticoButtress(plan, center) {
  const chin = plan.map(([u,v])=>[center[0]+(u-center[0])*.65,center[1]+(v-center[1])*.66]);
  return loftBetween(plan,GROUND+BASE,chin,21.13);
}
const porticoButtresses = [
  porticoButtress([[-16.508,-15.135],[-16.085,-15.503],[-15.10,-14.52],[-15.52,-14.12]],[-15.59,-14.70]),
  porticoButtress([[-9.471,-15.476],[-9.084,-15.105],[-9.94,-14.16],[-10.30,-14.56]],[-9.72,-14.66]),
];

const sacristyPlan = [[12.30,5.715],[19.574,5.72],[19.597,13.772],[12.307,13.758]];
const sacristy = roofOver(sacristyPlan,[[.98539,-.00438,8.60],[-1.00565,.00642,40.27]]);

function wallButtress(x, side) {
  const outer = side===1 ? 10.281 : 11.225;
  const wallY = side===1 ? 9.40 : 10.34;
  const y0 = Math.min(side*(wallY-.15),side*outer);
  const y1 = Math.max(side*(wallY-.15),side*outer);
  const centre = side*(wallY-.04);
  return union([
    prism(rect(x-.385,y0,x+.385,y1),BASE,z(24.22)),
    loftBetween(rect(x-.385,y0,x+.385,y1),24.11,rect(x-.28,centre-.28,x+.28,centre+.28),26.21),
  ]);
}
const buttresses = [
  ...[-4.50,1.015,6.51].map(u=>wallButtress(u,-1)),
  ...[1.035,6.527].map(u=>wallButtress(u,1)),
];

const towerPlan = [
  [-18.347,6.055],[-17.65,5.47],[-15.82,5.53],[-15.085,6.10],
  [-15.091,7.907],[-15.802,8.604],[-17.641,8.606],[-18.348,7.908],
];
const towerCentre = [-16.79,7.104];
function hex(apothem) {
  return circle(towerCentre,apothem/Math.cos(Math.PI/6),6,Math.PI/6);
}
const towerShaft = union([
  prism(towerPlan,BASE,z(32.10)),
  loftBetween(towerPlan,31.89,hex(1.63),32.42),
]);
const lantern = prism(hex(1.61),z(32.41),z(36.68));
const lanternTrim = hull([
  ...ring3(hex(1.61),z(36.18)),...ring3(hex(1.845),z(36.59)),
  ...ring3(hex(1.845),z(36.82)),...ring3(hex(1.22),z(37.01)),
]);
const steeple = hull([
  ...ring3(hex(1.21),z(36.78)),...ring3(hex(1.16),z(37.13)),...ring3(hex(.28),z(TIP)),
]);

function dormer(u,v,top,onNorth) {
  const yIn = v+(onNorth?-.49:.49);
  const yOut = v+(onNorth?.45:-.45);
  const y0 = Math.min(yIn,yOut), y1 = Math.max(yIn,yOut);
  const plane = onNorth ? SHIP_N : SHIP_S;
  const seat = plane[0]*u+plane[1]*v+plane[2];
  return hull([
    ...ring3(rect(u-.65,y0,u+.65,y1),z(seat-1.10)),
    ...ring3(rect(u-.63,y0,u+.63,y1),z(top-.57)),
    ...ring3(rect(u-.255,y0+.11,u+.255,y1-.05),z(top)),
  ]);
}
const dormers = [
  dormer(-12.64,-5.25,31.58,false),
  dormer(-12.62,4.91,31.46,true),
  dormer(-17.23,5.12,31.60,true),
];
const chimney = prism(rect(12.49,5.99,13.37,7.08),BASE,z(36.30));
const gableCap = loftBetween(rect(-21.61,-.927,-21.02,-.150),35.77,rect(-21.58,-.777,-21.08,-.319),37.04);

// De dichte uitsparingen krijgen naar binnen toe aflopende plafonds.
// De bovenkant van het zichtbare profiel volgt de rondboog of bovenlichtlijn.
function arch(width,bottom,spring,top) {
  const r = width/2;
  const points = [[-r,z(bottom)],[r,z(bottom)]];
  for (let i=0;i<=12;i+=1) {
    const angle=Math.PI*i/12;
    points.push([r*Math.cos(angle),z(spring+(top-spring)*Math.sin(angle))]);
  }
  return points;
}

function recess(profile,xy,rotation,depth,minNap,slope=1.65) {
  const extra=.07;
  return Manifold.extrude(new CrossSection([ccw(profile)]),depth+extra)
    .transform([0,1,0,0, 0,0,1,0, 1,0,-slope,0, -extra,0,slope*extra,1])
    .trimByPlane([0,0,1],z(minNap))
    .rotate([0,0,rotation]).translate([xy[0],xy[1],0]);
}

// De gemetselde ring blijft zichtbaar rond het ronde glas-in-lood. De
// onderkant van de lijst loopt vanaf de voorgevel schuin omhoog.
const roseFrame = Manifold.extrude(new CrossSection([circle([0,z(24.93)],2.66,28)]),.245)
  .transform([0,1,0,0, 0,0,1,0, -1,0,1.6,0, -21.57,-.445,0,1]);
const recesses = [
  recess(circle([0,z(25.20)],2.35,28),[-21.812,-.445],0,.56,22.69,1.5),
  recess(arch(.63,31.16,32.13,32.39),[-21.641,-.44],0,.36,31.19),
  ...[-3.24,2.38].map(y=>recess(arch(1.13,17.92,19.37,19.93),[-21.644,y],0,.43,17.98)),
  recess(circle([0,z(19.31)],.73,18),[-21.006,-8.60],0,.32,18.55,1.5),
  // Bij de transformatie is de centrale ondergevel al opengebroken.
  recess(rect(-1.41,z(15.85),1.41,z(18.96)),[-21.645,-.445],0,.56,15.92),
  recess(rect(-1.41,z(19.08),1.41,z(19.75)),[-21.639,-.445],0,.39,19.12),
  ...[-7.28,-1.73,3.76,9.42].map(u=>recess(arch(1.59,20.54,24.39,25.19),[u,-10.339],90,.46,20.61)),
  ...[-12.75,-7.26,-1.74,3.78,9.44].map(u=>recess(arch(1.58,20.54,24.27,25.08),[u,9.404],-90,.46,20.61)),
  recess(arch(2.48,15.84,18.81,20.10),[-12.75,-14.945],90,.89,15.89),
  recess(arch(1.31,15.86,18.27,18.91),[-15.894,-12.60],0,.42,15.91),
  recess(arch(1.31,15.79,18.16,18.82),[-9.61,-12.55],180,.42,15.85),
  recess(arch(1.05,15.85,17.50,18.05),[-16.90,9.072],-90,.42,15.90),
  ...[-17.10,-15.98].map(u=>recess(rect(-.16,z(21.86),.16,z(22.94)),[u,8.6],-90,.28,21.92)),
  recess(arch(.95,16.19,18.54,18.98),[-13.00,13.679],-90,.31,16.21),
  recess(arch(.93,16.28,18.49,18.94),[19.59,10.01],180,.34,16.33),
  ...[14.52,17.63].map(u=>recess(rect(-.62,z(16.88),.62,z(18.46)),[u,13.765],-90,.33,16.98)),
];

function roundedWallWindow(p1,p2,span,below,shoulder,top) {
  const [u,v] = [(p1[0]+p2[0])/2,(p1[1]+p2[1])/2];
  const bearing = -Math.atan2(p2[0]-p1[0],p2[1]-p1[1])*180/Math.PI+180;
  return recess(arch(span,below,shoulder,top),[u,v],bearing,.50,below+.05);
}
recesses.push(
  roundedWallWindow(apsePlan[3],apsePlan[4],1.61,21.91,26.21,27.02),
  roundedWallWindow(apsePlan[6],apsePlan[7],1.61,21.91,26.21,27.02),
  roundedWallWindow(baptistryPlan[4],baptistryPlan[5],.86,16.97,18.64,19.07),
  roundedWallWindow(baptistryPlan[6],baptistryPlan[7],.86,16.97,18.64,19.07),
);
for (let i=0;i<6;i+=1) {
  const bearing=i*60;
  const theta=bearing*Math.PI/180;
  const at=[towerCentre[0]+1.611*Math.cos(theta),towerCentre[1]+1.611*Math.sin(theta)];
  recesses.push(recess(rect(-.59,z(32.54),.59,z(36.19)),at,bearing+180,1.11,32.59,1.75));
}

const church = union([
  nave,southAisle,northAisle,apse,baptistry,northDoor,portico,...porticoButtresses,sacristy,
  ...buttresses,roseFrame,towerShaft,lantern,lanternTrim,steeple,...dormers,chimney,gableCap,
]).subtract(union(recesses)).simplify(.001);

// Eigen BAG-pand voor het platte elektriciteitshuisje. De app-PDOK vangt
// hier de hogere zijbeuk. 26 vlakke AHN-cellen meten rond +18,71 m NAP.
const transformerPlan = [[-4.078,9.365],[-4.077,10.283],[-4.847,10.284],[-4.845,12.053],[-9.281,12.057],[-9.283,9.366]];
const transformer = prism(transformerPlan,BASE,z(18.72)).subtract(union(
  [-7.87,-6.34].map(u=>recess(rect(-.47,z(15.86),.47,z(18.05)),[u,12.055],-90,.23,15.92)),
)).simplify(.001);
for (const [body,expectedGenus] of [[church,6],[transformer,0]]) {
  const components=body.decompose();

  if (body.status()!=="NoError" || components.length!==1 || body.genus()!==expectedGenus) throw new Error("Onverwachte topologie: " + body.genus());
  components.forEach(component=>component.delete());
}

const PRINT_SCALES = [1000,100];
const requestedScale = flag("--scale",undefined);
if (!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal.");

await writeLandmark({
  slug: SLUG, base: BASE, nodes: [["building:kerk",church],["building:elektriciteitshuisje",transformer]],
  catalog: {
    name: "Sint-Michaëlkerk (Wanssum)",
    origin: ORIGIN, xAxis: AXIS, groundOffsetMetres: 0,
    groundSamplePoints: GROUND_SAMPLES,
    replacesBuildings: ["NL.IMBAG.Pand.0984100001094409","NL.IMBAG.Pand.0984100001094389"],
    description: "Naoorlogse Sint-Michaëlkerk van J. Coumans uit 1950–1951, met zeszijdige klokkenlantaarn, leiennaald, geknikt zadeldak, apsis, doopkapel en zijportaal. Het aangebouwde elektriciteitshuisje heeft een eigen BAG-id.",
    realWorld: {
      groundNapM: GROUND, ridgeNapM: RIDGE, estimatedSteepleTipNapM: TIP, transformerRoofNapM:18.72,
    },
    sources: [
      "https://www.kerkgebouwen-in-limburg.nl/kerken/wanssum/michael",
      "https://commons.wikimedia.org/wiki/Category:Micha%C3%ABlkerk_(Wanssum)",
      "https://www.ruimtelijkekwaliteit.nl/wp-content/uploads/2024/12/Jaarverslag-Venray-2023.pdf#page=11",
      "https://nl.linkedin.com/posts/raedtsbouwbedrijf_raedts-mfcwanssum-wanssum-activity-7510247313139961856-dxdg",
      "https://www.omroepvenray.nl/nieuws/item/4212-mfc-wanssum-start-met-bouwen-van-nieuw-multifunctioneel-centrum",
      "https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0984100001094409",
      "https://www.ahn.nl/dataroom",
    ],
  },
});

if (requestedScale === undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const largerScale=100;
  const filename=SLUG+"-1-"+largerScale+".stl";
  const factor=scale/largerScale;
  const body=union([church,transformer]).translate([0,0,-BASE]).scale([factor,factor,factor]);
  const {buffer}=toStl(body,"NederPrint "+SLUG+" 1:"+largerScale+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=PRINT_SCALES.map(target=>SLUG+"-1-"+target+".stl");
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
