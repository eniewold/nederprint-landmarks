import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.697;
const topNap = 51.7;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-28.116,-2.207], [-27.245,-2.205], [-27.241,-5.495], [-23.77,-5.56],
  [-23.79,-6.959], [-21.481,-7.003], [-21.328,-8.273], [-20.374,-9.127],
  [-19.092,-9.137], [-18.125,-8.299], [-1.03,-8.084], [-1.029,-8.782],
  [3.108,-8.759], [3.104,-7.839], [5.621,-7.787], [5.847,-18.884],
  [4.177,-18.919], [4.293,-24.554], [19.349,-24.431], [19.292,-9.231],
  [23.889,-9.214], [23.801,1.917], [22.655,2.425], [22.632,5.486],
  [21.19,7.323], [21.077,13.874], [8.056,13.765], [8.113,15.517],
  [3.265,15.629], [3.283,16.362], [-1.062,16.321], [-1.087,15.573],
  [-18.241,15.538], [-19.212,16.362], [-20.486,16.333], [-21.418,15.463],
  [-21.538,14.197], [-23.59,14.164], [-23.636,12.763], [-27.261,12.761],
  [-27.257,9.471], [-28.128,9.469], [-28.845,8.74], [-28.844,7.708],
  [-28.266,7.112], [-28.265,6.444], [-28.145,6.444], [-28.144,5.816],
  [-28.841,5.816], [-28.841,5.108], [-28.618,5.108], [-28.619,4.996],
  [-28.508,4.998], [-28.507,4.885], [-28.061,4.887], [-28.061,3.631],
  [-28.06,2.376], [-28.505,2.377], [-28.504,2.265], [-28.615,2.264],
  [-28.615,2.154], [-28.838,2.154], [-28.839,1.445], [-28.139,1.446],
  [-28.138,0.818], [-28.259,0.818], [-28.259,0.151], [-28.836,-0.448],
  [-28.835,-1.479],
];

function roof(plan, eaves, crown, ridge) {
  return hull([...ring3(plan, base), ...ring3(plan, z(eaves)), ...ring3(crown, z(ridge))]);
}

function tiers(levels) {
  return union(levels.slice(1).map(([high, top], index) => {
    const [low, bottom] = levels[index];
    return hull([...ring3(bottom, Math.max(base, z(low))), ...ring3(top, z(high))]);
  }));
}

function radial(center, sides, levels, phase = 0) {
  return tiers(levels.map(([nap, radius]) => [nap, circle(center, radius, sides, phase)]));
}

function arch([x,y], direction, width, lo, hi, depth) {
  const half = width / 2;
  const shoulder = z(hi) - 1.16 * half;
  const section = [[-half,z(lo)],[half,z(lo)],[half,shoulder],[0,z(hi)],[-half,shoulder]];
  return prism(section, -depth, 0.83).rotate([90,0,direction]).translate([x,y,0]);
}

function squareNiche([x,y],direction,width,lo,hi,depth) {
  // Aflopende bovenzijde in de diepte houdt het rechthoekige venster steunvrij.
  const half=width/2;
  const corners=[-depth,.83].flatMap(d=>[
    [-half,z(lo),d],[half,z(lo),d],[half,z(hi)+1.2*d,d],[-half,z(hi)+1.2*d,d],
  ]);
  return hull(corners).rotate([90,0,direction]).translate([x,y,0]);
}

function finish(outline, masses, cuts) {
  const foundation = prism(outline, base, 0.68);
  const clip = prism(outline, base, z(topNap) + 1);
  return union([foundation, ...masses]).intersect(clip).subtract(union(cuts));
}

function rose([x,y], direction, radius, height, depth) {
  // De opening blijft rond en het plafond loopt naar binnen af.
  const rings = [-depth,.83].flatMap(d =>
    ring3(circle([0,z(height)+1.2*d], radius, 16, Math.PI/16),d));
  return hull(rings).rotate([90,0,direction]).translate([x,y,0]);
}

const nave = roof(rect(-28.91,-2.05,16.02,9.43),15.67,rect(-28.86,3.54,16.0,3.88),21.73);
const front = roof(rect(-28.92,-2.19,-27.38,9.48),15.77,rect(-28.87,3.32,-27.40,4.14),22.59);
const aisles = [
  roof(rect(-23.90,-9.17,16.52,-.96),7.69,rect(-23.83,-2.22,16.47,-1.69),10.57),
  roof(rect(-23.90,8.48,16.20,16.42),7.68,rect(-23.87,8.94,16.15,9.61),10.57),
  prism(rect(-28.87,-5.61,-22.80,-1.82),base,z(3.96)),
  prism(rect(-28.87,9.24,-22.80,12.86),base,z(3.96)),
];
const transept = roof(rect(-4.52,-8.89,6.69,16.42),15.67,rect(.80,-8.86,1.29,16.38),20.80);
const transeptGables = [-1,1].map(s=>roof(rect(-4.57,s<0?-8.89:15.10,6.71,s<0?-7.49:16.42),15.68,
  rect(.70,s<0?-8.87:15.15,1.38,s<0?-7.52:16.41),21.00));
const choirPlan=[[13.09,-1.78],[18.02,-1.56],[22.75,.31],[23.87,2.52],[23.08,5.63],[20.65,8.70],[13.07,9.15]];
const choir=roof(choirPlan,10.83,rect(14.55,3.16,18.16,4.09),20.38);
const chapels=[
  roof(rect(15.09,-5.34,23.91,1.13),5.46,rect(16.00,-2.64,23.86,-2.22),9.78),
  roof(rect(14.63,7.53,21.10,13.93),4.09,rect(15.01,8.96,20.78,10.58),6.73),
  prism(rect(18.86,-9.42,24.02,-5.16),base,z(4.44)),
];
const adjunct = [
  roof(rect(5.58,-24.60,19.41,-6.73),9.66,rect(9.94,-21.55,16.55,-10.07),12.97),
  roof(rect(4.13,-24.61,12.54,-18.80),9.69,rect(6.07,-22.10,12.48,-20.71),12.42),
  roof(rect(7.85,-19.94,13.27,-16.08),11.14,rect(9.32,-18.34,11.44,-17.24),12.60),
];
const flankTowers=[[-19.77,-7.59],[-19.79,14.89]].flatMap(([x,y])=>[
  radial([x,y],8,[[.54,1.70],[10.67,1.70],[11.03,1.76],[13.91,1.70],[15.65,.91],[17.71,.37]],Math.PI/8),
]);
const towerCenter=[1.11,3.65], [cx,cy]=towerCenter;
const tower = [
  tiers([[16.31,rect(-3.79,-1.27,5.97,8.54)],[22.17,rect(-3.69,-1.18,5.89,8.47)],
    [25.01,rect(-2.87,-.37,5.04,7.80)],[27.74,rect(-2.87,-.37,5.04,7.80)],
    [28.58,rect(-3.16,-.69,5.38,8.15)],[29.24,rect(-3.16,-.69,5.38,8.15)],
    [32.08,circle(towerCenter,3.43,8,Math.PI/8)]]),
  radial(towerCenter,8,[[31.82,3.43],[36.28,3.31],[36.96,3.47],[38.82,2.20],[40.22,1.92],
    [43.13,1.67],[44.02,1.83],[46.22,1.05],[48.60,.55],[topNap,.42]],Math.PI/8),
  ...[-1,1].flatMap(a=>[-1,1].map(b=>
    radial([cx+a*2.88,cy+b*2.92],8,[[27.28,.92],[30.13,.91],[31.23,.56],[32.52,.40]],Math.PI/8))),
];
const cuts = [
  arch([-28.07,3.66],-90,2.34,.73,5.90,.69),
  rose([-28.10,3.65],-90,1.66,13.56,.63),
  ...[-.63,7.95].map(y=>arch([-28.28,y],-90,1.24,3.07,9.79,.57)),
  ...[-23.08,-16.23,-10.83,-5.14,9.01,13.25].flatMap(x=>[
    ...(x>-22 && x<0 ? [arch([x,-8.13],0,1.41,2.04,7.38,.54)] : []),
    arch([x,15.53],180,1.42,2.05,7.39,.54),
  ]),
  ...[-23.01,-16.72,-10.70,-5.77,8.53,12.86].flatMap(x=>[
    arch([x,-2.05],0,1.10,11.81,15.25,.48),
    arch([x,9.35],180,1.10,11.80,15.25,.49),
  ]),
  ...[-1,1].flatMap(side=>[-2.08,.96,4.0].map(x=>
    arch([x,side<0?-7.96:15.62],side<0?0:180,1.54,9.23,14.97,.59))),
  ...[[22.33,.82,80],[23.40,3.27,90],[21.69,6.46,125]].map(([x,y,dir])=>arch([x,y],dir,1.18,11.32,16.02,.52)),
  ...[8.14,11.83,15.67].flatMap(x=>[2.26,6.19].map(h=>squareNiche([x,-24.49],0,1.21,h,h+2.35,.56))),
  ...[-20.37,-16.39,-12.45].flatMap(y=>[2.33,6.21].map(h=>squareNiche([19.30,y],90,1.18,h,h+2.40,.53))),
  ...[0,90,180,270].map(a=>{
    const angle=(a-90)*Math.PI/180;
    return rose([cx+4.0*Math.cos(angle),cy+4.0*Math.sin(angle)],a,1.10,26.21,.52);
  }),
  ...[0,45,90,135,180,225,270,315].flatMap(a=>{
    const angle=(a-90)*Math.PI/180;
    return [
      arch([cx+3.06*Math.cos(angle),cy+3.06*Math.sin(angle)],a,.94,32.59,35.87,.55),
      arch([cx+1.66*Math.cos(angle),cy+1.66*Math.sin(angle)],a,.74,40.45,42.85,.49),
    ];
  }),
];
const church=finish(footprint,[nave,front,...aisles,transept,...transeptGables,choir,...chapels,...adjunct,...flankTowers,...tower],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "sint-laurentiuskerk-heemskerk",
  base,
  nodes,
  catalog: {
    name: "Sint-Laurentiuskerk",
    origin: [106659.027,502956.967],
    xAxis: [0.8661730046,0.4997442606],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0396100000126969"],
    description: "Basilicale kruiskerk met houten vieringtoren, gotische voorgevel, traptorens en aangebouwde volumes.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 51.722,
      estimatedSpireNapM: topNap,
      modelHeightM: 51.003,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0396100000126969",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/21204",
      "https://www.historischekringheemskerk.nl/laurentiuskerk/",
      "https://www.haarlemsdagblad.nl/regio/ijmond/vroeg-uit-de-veren-om-de-laurentiuskerk-in-heemskerk-in-het-wit-te-zien/33110507.html",
      "https://www.heemskerk.nl/fileadmin/Heemskerk/PDF/Brochures_en_folders/wandelroute_rondje_heemskerk.pdf#page=4",
    ],
  },
});
