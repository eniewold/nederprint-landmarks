// ARTIS · Verblijf bij het zuidpad (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012181751",
  origin: [122988.21,486503.38],
  groundHeight: 43.647,
  groundSamplePoints: [[-2.246,-3.962],[-4.824,-2.498],[0.332,-5.426],[-2.765,-4.875]],
  groundNapM: 0.657,
  parts: [
  {
    vertices: [
      [-6.738,0.139,-0.55],
      [-4.203,4.602,-0.55],
      [-1.355,2.986,-0.55],
      [-0.194,5.03,-0.55],
      [4.379,2.484,-0.55],
      [3.197,0.403,-0.55],
      [6.111,-1.251,-0.55],
      [3.574,-5.718,-0.55],
      [3.397,0.289,-0.55],
      [4.911,-3.364,-0.55],
      [1.308,-4.43,-0.55],
      [-3.559,-1.667,-0.55],
      [-5.337,2.606,-0.55],
      [-1.564,3.104,-0.55],
      [-1.564,3.104,6.195],
      [-1.564,3.104,3.667],
      [-2.521,0.815,5.706],
      [-2.521,0.815,6.191],
      [3.197,0.403,6.166],
      [4.379,2.484,6.169],
      [-0.194,5.03,6.196],
      [-6.738,0.139,3.421],
      [-3.559,-1.667,3.594],
      [-3.559,-1.667,6.186],
      [-4.203,4.602,3.773],
      [-5.337,2.606,5.683],
      [4.911,-3.364,5.786],
      [6.111,-1.251,3.744],
      [3.574,-5.718,3.523],
      [1.308,-4.43,6.157],
      [1.308,-4.43,3.537],
      [2.383,-2.002,5.747],
      [2.383,-2.002,6.161],
      [-1.355,2.986,6.194],
      [3.397,0.289,6.165],
      [3.397,0.289,3.644],
    ],
    faces: [
      [8,6,9],
      [9,7,10],
      [12,11,0],
      [13,12,1],
      [5,3,4],
      [10,8,9],
      [5,10,11],
      [11,13,2],
      [3,5,2],
      [8,10,5],
      [13,11,12],
      [11,2,5],
      [14,15,16],
      [16,17,14],
      [4,19,18],
      [18,5,4],
      [3,20,19],
      [19,4,3],
      [21,0,11],
      [11,22,21],
      [23,16,22],
      [16,23,17],
      [24,1,12],
      [12,25,24],
      [6,27,9],
      [26,9,27],
      [9,26,28],
      [28,7,9],
      [21,12,0],
      [12,21,25],
      [31,32,29],
      [29,30,31],
      [30,11,10],
      [22,29,23],
      [11,30,22],
      [29,22,30],
      [15,14,33],
      [2,13,15],
      [15,33,2],
      [33,3,2],
      [3,33,20],
      [1,24,15],
      [15,13,1],
      [28,10,7],
      [10,28,30],
      [5,18,35],
      [35,8,5],
      [34,35,18],
      [35,34,31],
      [32,31,34],
      [8,35,6],
      [27,6,35],
      [22,16,21],
      [25,21,16],
      [25,16,15],
      [15,24,25],
      [26,31,30],
      [30,28,26],
      [23,29,32],
      [33,14,17],
      [19,20,18],
      [32,34,18],
      [17,23,32],
      [33,18,20],
      [17,32,18],
      [17,18,33],
      [31,26,27],
      [27,35,31],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.736,0.143],[3.577,-5.714]],
    storeys: [[0.62,3.59,0.66]],
    bays: 3,
    arch: 0.64,
    entrance: 1,
    margin: 0.44,
    depth: 0.4,
    bands: [3.86],
    pilasters: 0,
  },
  {
    line: [[4.378,2.479],[-0.19,5.027]],
    storeys: [[0.62,5.14,0.66]],
    bays: 1,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [5.97],
    pilasters: 0,
  },
  {
    line: [[3.577,-5.714],[6.11,-1.253]],
    storeys: [[0.62,3.68,0.66]],
    bays: 1,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [3.95],
    pilasters: 0,
  },
  {
    line: [[-4.202,4.604],[-6.736,0.143]],
    storeys: [[0.62,3.7,0.66]],
    bays: 1,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [3.97],
    pilasters: 0,
  },
];

// De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.
const details = [
];
const building = rokinBuilding({
  ...closeRoofContacts(survey, details),
  ring: facades.flatMap(({ line }) => line),
});
facades.forEach((face, i) => {
  const side = building.wall(2 * i, 2 * i + 1);
  const { bays, storeys, entrance, margin, depth, bands, arch, pilasters } = face;
  const pitch = (side.width - 2 * margin) / bays;
  for (const [j, [low, high, ratio]] of storeys.entries()) {
    for (let k=0; k<bays; k++) {
      const door = j === 0 && k === entrance;
      const x = margin + (k + 0.5) * pitch;
      side.opening(x, pitch * ratio, door ? 0.12 : low, high, depth, j ? 0 : arch);
    }
  }
  for(const z of bands) side.band(margin, side.width-margin, z-.52, z, .24);
  if(pilasters) side.pilasters(pilasters, .58, storeys.at(-1)[1]+.23, .62);
});
await building.save(
  "pand-12181751-amsterdam",
  "ARTIS · Verblijf bij het zuidpad (Amsterdam)",
  "ARTIS · Verblijf bij het zuidpad in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
);
