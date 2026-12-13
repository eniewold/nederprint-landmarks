// ARTIS · Noordelijke portiersloge (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012181128",
  origin: [122686.23,486704.71],
  groundHeight: 43.357,
  groundSamplePoints: [[-2.469,1.477],[-2.764,0.985],[-2.174,1.97],[-3.37,2.016]],
  groundNapM: 0.367,
  parts: [
  {
    vertices: [
      [-0.205,1.89,-0.55],
      [1.754,0.716,-0.55],
      [1.889,0.203,-0.55],
      [0.709,-1.767,-0.55],
      [0.197,-1.882,-0.55],
      [-1.778,-0.66,-0.55],
      [-1.902,-0.202,-0.55],
      [-0.723,1.768,-0.55],
      [1.754,0.716,4.882],
      [-0.205,1.89,4.77],
      [-1.778,-0.66,4.623],
      [0.197,-1.882,4.735],
      [0.709,-1.767,4.771],
      [1.889,0.203,4.882],
      [-0.723,1.768,4.733],
      [-1.902,-0.202,4.622],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [7,5,6],
      [5,7,0],
      [5,1,4],
      [1,5,0],
      [0,9,1],
      [8,1,9],
      [10,5,4],
      [4,11,10],
      [11,4,3],
      [3,12,11],
      [2,13,12],
      [12,3,2],
      [1,8,13],
      [13,2,1],
      [7,14,0],
      [9,0,14],
      [15,7,6],
      [7,15,14],
      [15,6,5],
      [5,10,15],
      [9,14,10],
      [13,8,11],
      [11,12,13],
      [15,10,14],
      [8,9,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.203,1.885],[-1.898,-0.204]],
    storeys: [[0.73,3.43,0.56]],
    bays: 1,
    arch: 0.37,
    entrance: 0,
    margin: 0.44,
    depth: 0.28,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[-1.898,-0.204],[0.196,-1.877]],
    storeys: [[0.73,3.43,0.56]],
    bays: 1,
    arch: 0.37,
    entrance: -1,
    margin: 0.44,
    depth: 0.28,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[1.885,0.205],[-0.203,1.885]],
    storeys: [[0.73,3.43,0.56]],
    bays: 1,
    arch: 0.37,
    entrance: -1,
    margin: 0.44,
    depth: 0.28,
    bands: [],
    pilasters: 0,
  },
  {
    line: [[0.196,-1.877],[1.885,0.205]],
    storeys: [[0.73,3.43,0.56]],
    bays: 1,
    arch: 0.37,
    entrance: -1,
    margin: 0.44,
    depth: 0.28,
    bands: [],
    pilasters: 0,
  },
];

// De twee afzonderlijke poortloges zijn als bij elkaar horende volumes behandeld, met een plint, doorgang, afdekking en kleine bekroning. Het open hekwerk tussen de loges is niet geprint.
const details = [
  prism([[0.145,-1.59],[-1.594,-0.179],[-0.158,1.591],[1.581,0.18]], 0, 4.99),
  dome([-0.007,0.0], [[0.73,3],[0.73,5.24],[0.49,5.97]], 12),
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
  "pand-12181128-amsterdam",
  "ARTIS · Noordelijke portiersloge (Amsterdam)",
  "ARTIS · Noordelijke portiersloge in Amsterdam. De twee afzonderlijke poortloges zijn als bij elkaar horende volumes behandeld, met een plint, doorgang, afdekking en kleine bekroning. Het open hekwerk tussen de loges is niet geprint.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
);
