import { hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 1.179;
const topNap = 17.77;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-11.708,4.303], [-12.097,4.296], [-12.099,3.509], [-11.938,3.503], [-11.961,-3.36], [-12.135,-3.367],
  [-12.135,-4.152], [-11.365,-4.151], [-9.821,-4.298], [-5.836,-4.714], [-5.67,-4.075], [-3.38,-3.957],
  [11.225,-3.938], [11.249,-3.759], [11.241,-2.043], [12.182,-2.006], [13.421,-0.767], [13.445,0.938],
  [12.269,1.972], [11.395,1.955], [11.397,4.076], [10.754,4.05], [-0.71,4.104], [-11.361,4.011],
  [-11.372,4.317],
];

function roof(plan, eaves, crown, ridge) {
  return hull([...ring3(plan, base), ...ring3(plan, z(eaves)), ...ring3(crown, z(ridge))]);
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

const nave = roof(rect(-12.2,-4.76,11.41,4.33),12.99,rect(-12.12,-.07,11.34,.16),17.10);
const apse = roof([[10.74,-2.12],[12.18,-2.02],[13.46,-.79],[13.46,.96],[12.28,1.99],[10.75,2.16]],
  10.37,rect(10.82,-.21,11.12,.22),12.41);
const front = roof(rect(-12.14,-4.33,-11.14,4.33),13.10,rect(-12.13,-.23,-11.24,.25),topNap);
const sidePilasters = [-4.03,4.15].map(y=>roof(rect(-12.16,y-.29,-11.35,y+.29),13.09,
  rect(-12.13,y-.19,-11.36,y+.20),13.80));
const centralRecess = roundArch([-11.96,.06],-90,4.75,1.45,12.30,.48);
const window = roundArch([-11.51,.06],-90,3.42,6.47,11.61,.64);
const doors = roundArch([-11.52,.06],-90,2.79,1.44,5.82,.50);
const sideWindows = [-8.5,-4.3,.19,4.63,9.10].flatMap(x=>[
  roundArch([x,4.03],180,1.35,5.32,11.48,.55),
  roundArch([x,-4.02],0,1.35,5.32,11.48,.58),
]);
const rearWindow = roundArch([11.34,.07],90,1.52,12.6,15.25,.67);
const church = finish(footprint,[nave,apse,front,...sidePilasters],
  [centralRecess,window,doors,...sideWindows,rearWindow]);

const nodes = [["building:kerk", church]];
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Kerk: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "t-huis-te-poort-schiedam",
  base,
  nodes,
  catalog: {
    name: "’t Huis te Poort",
    origin: [86754.736,437081.649],
    xAxis: [0.1719291003,0.9851093262],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0606100000013312"],
    description: "Oud-katholieke zaalkerk aan Dam 28 met een tuitgevel, hoge rondboogpartij en driezijdige apsis.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 17.772,
      estimatedRidgeNapM: topNap,
      modelHeightM: 16.591,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0606100000013312",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/525382",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928",
      "https://commons.wikimedia.org/wiki/Category:%E2%80%98t_Huis_te_Poort_(Schiedam)",
      "https://www.sdam.nl/Portals/0/OpenMonumentendag-2023-Boekje-Def.pdf#page=18",
    ],
  },
});
