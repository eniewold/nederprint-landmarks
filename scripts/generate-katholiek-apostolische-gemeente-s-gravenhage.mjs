import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.616;
const topNap = 21.77;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [16.594,-11.359], [16.597,-11.071], [18.187,-10.965], [18.108,-9.99],
  [16.67,-9.982], [16.551,-5.752], [16.268,-5.758], [16.227,-2.021],
  [13.326,0.686], [13.289,2.503], [7.317,2.558], [7.341,5.421],
  [1.655,5.324], [1.558,12.338], [-15.633,12.338], [-15.571,3.146],
  [-9.257,3.17], [-9.253,1.879], [-10.333,1.877], [-10.331,0.907],
  [-10.1,0.908], [-10.072,-8.742], [-10.303,-8.743], [-10.298,-9.713],
  [-9.199,-9.709], [-9.199,-9.909], [-0.48,-9.415], [8.664,-9.572],
  [8.733,-11.316],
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

function roundArch([x,y], direction, width, lo, hi, depth) {
  const radius = width/2;
  const section = (d)=>[
    [-radius,z(lo),d],[radius,z(lo),d],
    ...Array.from({length:9},(_,i)=>{
      const angle = Math.PI*i/8;
      return [radius*Math.cos(angle),z(hi)-radius+radius*Math.sin(angle)+1.2*d,d];
    }),
  ];
  return hull([...section(-depth),...section(.83)]).rotate([90,0,direction]).translate([x,y,0]);
}

const nave=roof(rect(-10.37,-10.07,9.52,3.30),10.18,rect(-10.33,-4.25,9.41,-3.68),17.02);
const apse=roof([[7.88,-10.04],[12.25,-9.41],[16.36,-5.84],[16.43,-1.99],[13.43,.83],[9.55,2.68],[7.87,2.63]],
 10.36,rect(8.31,-4.31,11.81,-3.65),16.75);
const facade=roof(rect(-10.46,-9.86,-9.05,2.15),11.15,rect(-10.39,-4.55,-9.08,-3.58),17.43);
const kosterij=[
 roof(rect(-15.72,3.04,1.70,12.43),9.78,rect(-12.15,5.29,-6.81,8.98),13.02),
 prism(rect(-4.52,5.00,7.45,12.43),base,z(4.29)),
 prism(rect(-3.76,1.31,9.25,5.51),base,z(4.72)),
 prism(rect(8.08,.12,13.47,2.61),base,z(3.55)),
 prism(rect(8.67,-11.45,18.25,-5.54),base,z(4.67)),
];
const tower=radial([-9.05,-3.99],8,[[15.20,1.32],[17.22,1.31],[19.95,1.23],[20.22,1.30],[21.21,.69],[topNap,.37]],Math.PI/8);
const pilasters=[-9.15,1.57].map(y=>tiers([[.45,rect(-10.44,y-.43,-9.46,y+.43)],
 [12.93,rect(-10.43,y-.41,-9.49,y+.41)],[13.33,rect(-10.41,y-.34,-9.53,y+.34)],[14.20,rect(-10.28,y-.24,-9.68,y+.24)]]));
const cuts=[
 roundArch([-10.12,-4.02],-90,1.48,.68,4.61,.64),
 roundArch([-10.12,-4.02],-90,1.95,5.45,10.72,.59),
 ...[-7.27,-.82].map(y=>roundArch([-10.13,y],-90,1.64,4.10,9.88,.59)),
 rose([-10.15,-4.00],-90,.62,13.26,.55),
 ...[-6.85,-2.72,1.48,5.61].map(x=>roundArch([x,-9.57],0,1.18,3.43,9.60,.53)),
 ...[6.1,9.5].map(y=>squareNiche([-15.58,y],-90,1.17,1.57,4.25,.58)),
 ...[-13.63,-10.14,-6.63].flatMap(x=>[1.69,5.24].map(h=>squareNiche([x,12.30],180,1.22,h,h+2.46,.53))),
 ...[0,90,180,270].map(a=>{const t=(a-90)*Math.PI/180;return roundArch([-9.05+1.13*Math.cos(t),-3.99+1.13*Math.sin(t)],a,.76,17.61,19.81,.50);}),
];
const church=finish(footprint,[nave,apse,facade,...kosterij,tower,...pilasters],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "katholiek-apostolische-gemeente-s-gravenhage",
  base,
  nodes,
  catalog: {
    name: "Katholiek Apostolische Gemeente",
    origin: [80535.721,455158.155],
    xAxis: [0.8386309566,0.5447000262],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0518100000240236"],
    description: "Zaalkerk aan de Eerste De Riemerstraat met klokkenlantaarn, vijfzijdig koor, kosterij en lage uitbouwen.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 21.684,
      estimatedSpireNapM: topNap,
      modelHeightM: 21.154,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000240236",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/452781",
      "https://www.burgy.nl/nieuws/kerk-apostolische-gemeente-straalt-weer",
      "https://monumentenzorgdenhaag.nl/monumenten/eerste-de-riemerstraat-1",
      "https://www.haagsorgelkontakt.nl/katholiek-apostolische-kerk/",
    ],
  },
});
