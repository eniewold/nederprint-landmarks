import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.193;
const topNap = 32.2;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [3.646,-8.19], [3.678,-9.802], [6.782,-9.742], [6.834,-12.504],
  [17.597,-12.301], [17.428,-3.361], [17.821,-3.354], [17.64,6.242],
  [14.436,6.181], [14.357,10.39], [-14.676,9.841], [-14.686,10.39],
  [-16.881,10.348], [-16.869,9.749], [-18.905,9.712], [-18.558,-8.609],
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

const nave=roof([[-18.96,-8.68],[17.87,-8.09],[17.72,10.47],[-18.96,9.77]],8.32,
 [[-18.87,.25],[17.80,1.15],[17.80,1.82],[-18.86,.97]],20.53);
const aisleGables=[
 ...[-15.46,-10.02,-4.52].map(x=>roof(rect(x-2.27,-8.62,x+2.29,-6.62),8.43,
  rect(x-.31,-8.61,x+.32,-6.73),10.78)),
 ...[-15.74,-10.43,-4.95].map(x=>roof(rect(x-2.27,8.10,x+2.29,10.43),8.50,
  rect(x-.31,8.19,x+.31,10.40),10.83)),
];
const arms=[
 roof(rect(-1.77,1.43,14.48,10.46),8.67,rect(6.51,1.54,7.21,10.42),17.21),
 roof(rect(-1.78,-8.50,15.10,1.36),8.43,rect(6.64,-8.43,7.36,1.23),17.32),
];
const sacristy=roof(rect(6.75,-12.56,17.70,-7.62),6.18,rect(11.98,-12.43,12.65,-7.67),11.75);
const chapel=roof(rect(3.55,-9.86,6.92,-7.97),3.52,rect(4.45,-8.33,6.61,-8.00),5.44);
const front=roof(rect(-18.98,-8.65,-17.65,9.79),8.99,rect(-18.89,.27,-17.69,.98),20.50);
const eastGable=roof(rect(16.63,-3.34,17.89,6.25),13.74,rect(16.68,1.15,17.82,1.80),20.46);
const bell=radial([11.46,1.31],6,[[17.54,1.16],[19.46,1.47],[22.24,1.49],[24.13,1.39],[25.43,1.25],
 [26.83,1.06],[29.21,.73],[31.81,.50],[topNap,.45]],Math.PI/6);
const frontPiers=[-7.22,-4.73,-2.76,3.85,5.96,8.26].map(y=>
 tiers([[.19,rect(-18.96,y-.49,-17.75,y+.48)],[8.66,rect(-18.91,y-.41,-17.82,y+.42)],
  [9.90,rect(-18.83,y-.30,-17.94,y+.30)]]));
const cuts=[
 arch([-18.74,.61],-91,2.35,.49,6.55,.68),
 ...[-1.05,.62,2.29].map((y,i)=>arch([-18.77,y],-91,i===1?1.18:.97,7.12,i===1?13.85:12.41,.63)),
 rose([-18.78,.65],-91,.98,15.94,.57),
 arch([-18.58,-6.27],-91,1.17,.42,4.83,.57),
 ...[-5.66,6.31].map(y=>arch([-18.74,y],-91,1.16,5.40,9.52,.56)),
 ...[-15.45,-10.31,-5.17].flatMap(x=>[-.80,.80].flatMap(dx=>[
  arch([x+dx,-8.35],0,.91,3.38,8.32,.56),
  arch([x+dx,9.76+(x+15.45)*.014],180,.93,3.42,8.34,.57),
 ])),
 ...[3.56,5.66,7.00,8.34,10.51].map((x,i)=>arch([x,9.99],180,i===2?1.08:.81,3.60,i===2?13.54:10.81,.56)),
 rose([6.91,10.16],180,.66,15.25,.48),
 ...[-.85,1.35,3.55].map(y=>arch([17.61,y],90,1.37,6.91,13.43,.57)),
 rose([17.68,1.35],90,.91,15.58,.54),
 ...[8.91,11.05,13.40,15.66].map(x=>squareNiche([x,-12.35],0,.92,2.73,5.57,.54)),
 ...[0,60,120,180,240,300].map(a=>{const t=(a-90)*Math.PI/180;return arch([11.46+1.31*Math.cos(t),1.31+1.31*Math.sin(t)],a,.60,22.16,24.94,.46);}),
];
const church=finish(footprint,[nave,...aisleGables,...arms,sacristy,chapel,front,eastGable,bell,...frontPiers],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "onze-lieve-vrouw-hemelvaartkerk-oude-tonge",
  base,
  nodes,
  catalog: {
    name: "Onze Lieve Vrouw Hemelvaartkerk",
    origin: [73654.49,411927.024],
    xAxis: [0.8802664764,-0.4744796419],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0580100000243974"],
    description: "Neogotische pseudobasiliek aan de Nieuwstraat met een rechtgesloten koor, dwarskappen, sacristie en zeskante dakruiter.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 32.243,
      estimatedSpireNapM: topNap,
      modelHeightM: 32.007,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0580100000243974",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/521890",
      "https://www.ahn.nl/ahn-viewer",
      "https://www.monumenten.nl/monument/521890",
      "https://deheiligefamilie.nl/kerkwijken/o-l-v-hemelvaart/",
      "https://commons.wikimedia.org/wiki/Category:OLV_Hemelvaart_(Oude-Tonge)",
    ],
  },
});
