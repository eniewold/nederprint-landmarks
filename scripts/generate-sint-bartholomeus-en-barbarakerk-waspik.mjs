import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.815;
const topNap = 31.23;
const z = (nap) => nap - groundHeight;

// Grondvlak van het gebouw volgens de 3D BAG LoD2.2-GroundSurface.
const footprint = [
  [-22.972,5.368], [-22.978,6.262], [-23,9.958], [-23.003,10.294],
  [-21.932,10.301], [-21.878,10.302], [-21.876,10.061], [-17.3,10.087],
  [-17.305,10.842], [-16.563,10.846], [-16.558,9.993], [-12.297,10.019],
  [-12.303,10.851], [-11.51,10.856], [-11.503,9.937], [-7.321,9.963],
  [-7.326,10.854], [-6.581,10.857], [-6.577,10.028], [-2.236,10.056],
  [-2.242,10.8], [-1.575,10.804], [-1.569,9.991], [2.727,10.016],
  [2.722,10.784], [3.492,10.788], [3.497,10.002], [7.595,10.028],
  [7.589,10.848], [8.498,10.856], [8.502,10.064], [12.875,10.091],
  [12.871,10.797], [13.683,10.802], [13.687,10.165], [13.759,10.164],
  [13.989,10.167], [13.989,9.964], [19.092,9.996], [27.717,10.049],
  [27.72,9.967], [27.96,9.976], [27.996,4.138], [23.391,3.957],
  [22.542,3.285], [22.535,3.082], [22.829,2.884], [22.532,2.983],
  [22.492,1.675], [23.019,-1.63], [22.377,-2.085], [22.312,-3.05],
  [22.344,-3.68], [22.547,-3.673], [22.565,-6.411], [22.485,-6.412],
  [22.572,-7.565], [22.58,-8.69], [21.685,-8.696], [14.489,-8.741],
  [13.942,-8.744], [13.873,-8.744], [13.875,-9.072], [13.608,-9.073],
  [13.613,-9.647], [12.835,-9.652], [12.829,-8.898], [8.735,-8.922],
  [8.738,-9.655], [7.754,-9.661], [7.749,-8.887], [3.605,-8.913],
  [3.61,-9.599], [2.848,-9.605], [2.844,-8.879], [-1.373,-8.905],
  [-1.368,-9.631], [-2.122,-9.635], [-2.128,-8.873], [-6.276,-8.898],
  [-6.272,-9.66], [-7.196,-9.666], [-7.201,-8.903], [-11.564,-8.93],
  [-11.563,-9.188], [-11.56,-9.684], [-11.854,-9.686], [-11.946,-14.644],
  [-11.95,-14.886], [-23.003,-14.685], [-23,-14.514], [-22.891,-14.515],
  [-22.889,-14.447], [-22.788,-9.859], [-22.772,-9.121], [-22.881,-9.121],
  [-22.908,-5.016], [-22.946,1.182], [-22.819,1.138], [-22.708,2.285],
  [-22.953,2.299],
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

function niche([x,y], direction, width, lo, hi, depth) {
  const half = width / 2;
  const section = [[-half,z(lo)],[half,z(lo)],[half,z(hi)-1.12*half],[0,z(hi)],[-half,z(hi)-1.12*half]];
  return prism(section, -depth, 0.83).rotate([90,0,direction]).translate([x,y,0]);
}

function finish(masses, cuts) {
  const foundation = prism(footprint, base, 0.68);
  const clip = prism(footprint, base, z(topNap) + 1);
  return union([foundation, ...masses]).intersect(clip).subtract(union(cuts));
}

const hall = roof([[-22.42,-9.12],[19.22,-9.07],[19.24,10.26],[-22.42,10.36]],10.7,
  rect(-22.38,.51,19.16,.71),22.25);
const choir = roof([[18.48,-4.54],[22.27,-4.15],[23.16,-1.60],[22.49,3.09],[21.77,5.9],[18.52,6.15]],15.98,
  rect(18.86,.51,19.31,.72),22.23);
const sideRooms = [
  roof(rect(13.71,-8.93,22.64,-3.38),6.02,rect(14.0,-6.29,22.37,-6.10),8.80),
  roof(rect(13.72,5.11,19.32,10.19),7.04,rect(13.89,7.50,19.28,7.71),9.78),
  prism(rect(18.64,3.08,28.12,10.18),base,z(4.44)),
  prism(rect(-23.12,-14.98,-11.41,-8.87),base,z(4.81)),
];
const engagedPortico = [
  prism(rect(-22.57,-9.22,-21.36,10.34),base,z(15.72)),
  prism(rect(-22.57,-6.14,-21.34,6.82),base,z(18.65)),
  prism(rect(-22.54,-5.14,-21.30,5.59),base,z(22.11)),
  prism(rect(-22.52,-1.9,-20.4,2.88),base,z(23.34)),
  ...[-4.34,-1.41,1.47,4.42].map(y => radial([-22.66,y],8,[[.515,.60],[2.12,.60],[2.6,.47],
    [13.58,.44],[14.32,.61],[15.42,.61]],Math.PI/8)),
  tiers([
    [13.66,rect(-22.50,-5.82,-21.28,6.51)],
    [14.55,rect(-23.25,-5.82,-21.28,6.51)],
    [15.63,rect(-23.24,-5.73,-21.28,6.42)],
    [18.22,rect(-23.04,.20,-21.27,.55)],
  ]),
];
const cupola = radial([-20.31,.55],8,[[19.17,1.82],[23.47,1.82],[23.95,1.58],[26.96,1.57],
  [27.39,1.73],[28.10,1.75],[28.82,1.47],[29.48,1.03],[30.11,.60],[topNap,.45]],Math.PI/8);
const windows = [
  niche([-22.59,.40],-90,1.89,2.83,10.40,.73),
  ...[-7.35,7.86].map(y=>niche([-22.59,y],-90,1.68,6.08,12.45,.71)),
  ...[-14.43,-9.50,-4.39,.51,5.57,10.62].flatMap(x => [
    niche([x,-8.96],0,1.73,5.94,10.22,.59),
    niche([x,10.05],180,1.73,5.94,10.25,.59),
  ]),
  ...[0,45,90,135,180,225,270,315].map(angle=>{
    const a=angle*Math.PI/180;
    return niche([-20.31+1.55*Math.sin(a),.55-1.55*Math.cos(a)],angle,.66,24.56,26.58,.33);
  }),
];
const church = finish([hall,choir,...sideRooms,...engagedPortico,cupola],windows);

if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(`Ongeldige kerkgeometrie: ${church.status()}, ${church.decompose().length} componenten, genus ${church.genus()}`);
}

await writeLandmark({
  slug: "sint-bartholomeus-en-barbarakerk-waspik",
  base,
  nodes: [["building:kerk", church]],
  catalog: {
    name: "Sint-Bartholomeus- en Barbarakerk",
    origin: [124494.547,411001.121],
    xAxis: [0.17366886,-0.98480411],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0867100000001185"],
    description: "Waterstaatskerk in Waspik met dorisch portiek, getrapte voorgevel, achtkante koepellantaarn en lage aanbouwen bij het koor.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 30.795,
      estimatedSpireNapM: topNap,
      modelHeightM: 30.415,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0867100000001185",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/38340",
      "https://commons.wikimedia.org/wiki/Category:Sint-Bartholomeus-_en_Barbarakerk",
      "https://waalwijk.nieuws.nl/nieuws/bartholomeuskerk-waspik-ontvangt-400-000-euro-subsidie"
    ],
  },
});
