import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.755;
const topNap = 26.39;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [3.66,8.875], [3.007,8.886], [3.027,8.04], [0.188,7.97],
  [0.167,8.494], [-0.628,8.469], [-0.617,7.965], [-3.999,7.887],
  [-4.011,8.39], [-4.81,8.326], [-4.804,7.872], [-8.116,7.787],
  [-8.13,8.29], [-8.945,8.266], [-8.933,7.763], [-12.296,7.682],
  [-12.308,8.186], [-13.103,8.16], [-13.11,7.679], [-13.723,7.678],
  [-13.728,6.874], [-13.227,6.867], [-13.23,4.085], [-13.723,4.08],
  [-13.729,3.288], [-13.228,3.28], [-13.223,-3.43], [-13.725,-3.433],
  [-13.723,-4.236], [-13.23,-4.234], [-13.227,-7.046], [-13.729,-7.048],
  [-13.724,-7.853], [-13.085,-7.874], [-13.092,-8.375], [-12.29,-8.401],
  [-12.282,-7.889], [-8.943,-7.947], [-8.946,-8.619], [-8.385,-8.632],
  [-8.376,-7.799], [-4.803,-7.839], [-4.812,-8.662], [-4.26,-8.673],
  [-4.251,-7.83], [-0.769,-7.871], [-0.778,-8.715], [-0.226,-8.716],
  [-0.217,-7.874], [2.743,-7.915], [2.735,-8.747], [3.387,-8.759],
  [3.397,-7.906], [6.609,-7.94], [6.601,-8.754], [7.225,-8.742],
  [7.2,-7.957], [11.001,-6.751], [11.584,-7.691], [12.138,-7.362],
  [11.668,-6.494], [14.371,-2.904], [15.213,-3.245], [15.453,-2.615],
  [14.568,-2.3], [14.698,1.896], [15.604,2.132], [15.435,2.79],
  [14.529,2.555], [12.185,6.104], [12.739,6.744], [12.241,7.122],
  [11.68,6.393], [7.781,7.86], [7.769,8.785], [7.099,8.819],
  [7.08,7.977], [3.649,8.032],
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

const nave=roof([[-13.32,-7.97],[7.82,-8.00],[7.90,8.09],[-13.32,7.83]],8.54,
 rect(-13.25,-.46,7.95,.28),18.96);
const choir=roof([[6.50,-7.96],[7.84,-7.95],[11.46,-6.79],[14.64,-2.80],[14.79,2.13],[12.11,6.25],[7.94,7.97],[6.50,8.04]],
 8.50,rect(6.55,-.40,7.78,.27),18.89);
const front=roof(rect(-13.39,-7.94,-12.02,7.83),8.85,rect(-13.31,-.54,-12.09,.36),19.43);
const lantern=radial([-12.16,-.23],8,[[17.38,1.45],[20.91,1.40],[22.82,1.27],[23.43,1.26],
 [24.03,1.49],[24.64,1.47],[25.13,1.23],[25.65,.85],[26.12,.50],[topNap,.45]],Math.PI/8);
const piers=[
 ...[-12.72,-8.60,-4.53,-.50,3.08,6.96].flatMap(x=>[-1,1].map(side=>{
  const y=side<0?-8.14:8.03;
  return tiers([[.71,rect(x-.50,y-.67,x+.50,y+.67)],[7.06,rect(x-.42,y-.58,x+.42,y+.58)],
   [8.91,rect(x-.29,y-.33,x+.29,y+.33)]]);
 })),
 ...[[11.73,-7.03],[14.88,-2.67],[14.98,2.18],[12.21,6.64]].map(([x,y])=>
  tiers([[.73,rect(x-.58,y-.52,x+.58,y+.52)],[7.02,rect(x-.49,y-.47,x+.49,y+.47)],
   [8.84,rect(x-.34,y-.28,x+.34,y+.28)]])),
];
const cuts=[
 roundArch([-13.15,-.05],-90,1.65,.93,5.15,.62),
 ...[-2.44,2.28].map(y=>roundArch([-13.12,y],-90,1.55,5.50,12.43,.67)),
 roundArch([-13.13,-.07],-90,1.25,12.84,16.88,.57),
 ...[-10.74,-6.55,-2.58,1.32,5.13].flatMap(x=>[
  roundArch([x,-7.76],0,1.81,3.55,9.01,.61),
  roundArch([x,7.76],180,1.82,3.55,9.02,.61),
 ]),
 ...[[14.58,-.06,90],[13.45,-4.40,58],[13.26,4.49,123],[9.94,-7.03,19],[10.02,7.02,160]].map(([x,y,a])=>roundArch([x,y],a,1.53,3.57,8.57,.58)),
 ...[0,90,180,270].map(a=>{const t=(a-90)*Math.PI/180;return roundArch([-12.16+1.14*Math.cos(t),-.23+1.14*Math.sin(t)],a,.78,21.28,23.28,.48);}),
];
const church=finish(footprint,[nave,choir,front,lantern,...piers],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "hervormde-kerk-van-nieuwpoort",
  base,
  nodes,
  catalog: {
    name: "Hervormde Kerk van Nieuwpoort",
    origin: [119390.84,438586.2],
    xAxis: [0.9954954726,0.0948090927],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0694100000002283"],
    description: "Driebeukige kerk aan de Binnenhaven met doorlopende hoge kap, vijfzijdig koor, steunberen en achtzijdige koepellantaarn.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 26.568,
      estimatedSpireNapM: topNap,
      modelHeightM: 25.635,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0694100000002283",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/30569",
      "https://www.ahn.nl/ahn-viewer",
      "https://www.kerkvannieuwpoort.nl/fotos/de-kerk-door-de-jaren-heen/",
      "https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0114.php",
    ],
  },
});
