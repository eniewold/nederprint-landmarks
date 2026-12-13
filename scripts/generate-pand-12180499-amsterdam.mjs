// ARTIS · Historisch parkpaviljoen (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012180499",
  origin: [122961.37,486561.74],
  groundHeight: 44.279,
  groundSamplePoints: [[-5.705,2.74],[-7.349,-0.083],[-4.061,5.564],[-6.612,3.269]],
  groundNapM: 1.289,
  parts: [
  {
    vertices: [
      [4.531,-3.694,-0.55],
      [4.494,-3.751,-0.55],
      [2.222,-2.443,-0.55],
      [-0.821,-7.668,-0.55],
      [-7.829,-3.588,-0.55],
      [-1.252,7.706,-0.55],
      [8.311,2.199,-0.55],
      [4.794,-3.906,-0.55],
      [-5.421,-4.989,-0.55],
      [-0.296,7.156,-0.55],
      [7.766,1.254,-0.55],
      [2.222,-2.443,8.422],
      [4.494,-3.751,8.147],
      [-0.821,-7.668,8.177],
      [-5.421,-4.989,8.736],
      [4.531,-3.694,8.149],
      [4.794,-3.906,8.112],
      [7.766,1.254,8.356],
      [8.311,2.199,8.069],
      [-0.296,7.156,8.061],
      [-0.296,7.156,8.326],
      [-1.252,7.706,8.098],
      [0.909,4.925,8.413],
      [0.909,4.925,8.779],
      [0.52,2.882,8.932],
      [-7.829,-3.588,8.16],
      [0.624,2.617,8.979],
    ],
    faces: [
      [9,4,5],
      [10,9,6],
      [10,7,0],
      [0,1,2],
      [2,3,8],
      [4,9,8],
      [2,10,0],
      [9,2,8],
      [9,10,2],
      [12,2,1],
      [2,12,11],
      [2,11,13],
      [13,3,2],
      [13,8,3],
      [8,13,14],
      [16,0,7],
      [0,16,15],
      [0,15,12],
      [12,1,0],
      [6,18,10],
      [17,10,18],
      [10,17,16],
      [16,7,10],
      [9,19,6],
      [18,6,19],
      [5,21,19],
      [19,9,5],
      [20,19,21],
      [23,24,22],
      [19,20,22],
      [23,22,20],
      [21,5,4],
      [4,25,21],
      [25,4,8],
      [8,14,25],
      [15,16,17],
      [11,12,15],
      [14,13,11],
      [17,26,11],
      [11,15,17],
      [14,11,26],
      [20,21,23],
      [24,23,21],
      [14,26,25],
      [25,24,21],
      [24,25,26],
      [22,24,26],
      [18,19,22],
      [26,17,22],
      [18,22,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.247,7.706],[-7.825,-3.589]],
    storeys: [[0.62,5.14,0.66]],
    bays: 3,
    arch: 0.64,
    entrance: 1,
    margin: 0.44,
    depth: 0.4,
    bands: [8.05],
    pilasters: 0,
  },
  {
    line: [[8.309,2.198],[-1.247,7.706]],
    storeys: [[0.62,5.14,0.66]],
    bays: 3,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [8.03],
    pilasters: 0,
  },
  {
    line: [[-7.825,-3.589],[-0.816,-7.67]],
    storeys: [[0.62,5.14,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [8.1],
    pilasters: 0,
  },
  {
    line: [[4.792,-3.9],[8.309,2.198]],
    storeys: [[0.62,5.14,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [8.01],
    pilasters: 0,
  },
  {
    line: [[-0.816,-7.67],[2.228,-2.442]],
    storeys: [[0.97,3.37,0.54],[5.12,7.52,0.54]],
    bays: 2,
    arch: 0.38,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [8.1],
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
  "pand-12180499-amsterdam",
  "ARTIS · Historisch parkpaviljoen (Amsterdam)",
  "ARTIS · Historisch parkpaviljoen in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
);
