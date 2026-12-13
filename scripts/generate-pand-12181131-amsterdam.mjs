// ARTIS · Zuidelijke portiersloge (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012181131",
  origin: [122677.72,486689.65],
  groundHeight: 43.372,
  groundSamplePoints: [[-2.503,1.406],[-2.22,1.909],[-2.785,0.904],[-3.418,1.92]],
  groundNapM: 0.382,
  parts: [
  {
    vertices: [
      [0.765,-1.756,-0.55],
      [0.256,-1.903,-0.55],
      [-1.753,-0.771,-0.55],
      [-1.892,-0.262,-0.55],
      [-0.764,1.748,-0.55],
      [-0.253,1.898,-0.55],
      [1.756,0.767,-0.55],
      [1.895,0.253,-0.55],
      [0.256,-1.903,4.817],
      [0.765,-1.756,4.825],
      [-1.892,-0.262,4.735],
      [-1.753,-0.771,4.749],
      [1.895,0.253,4.807],
      [-0.764,1.748,4.717],
      [-0.253,1.898,4.725],
      [1.756,0.767,4.793],
    ],
    faces: [
      [0,1,2],
      [7,3,4],
      [4,5,6],
      [3,7,0],
      [3,0,2],
      [7,4,6],
      [8,1,0],
      [0,9,8],
      [10,3,2],
      [2,11,10],
      [11,2,1],
      [1,8,11],
      [7,12,0],
      [9,0,12],
      [13,4,3],
      [3,10,13],
      [4,13,5],
      [14,5,13],
      [6,15,7],
      [12,7,15],
      [5,14,6],
      [15,6,14],
      [11,9,10],
      [11,8,9],
      [15,13,12],
      [15,14,13],
      [12,10,9],
      [10,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.764,-1.752],[1.755,0.77]],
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
    line: [[-0.762,1.748],[-1.752,-0.774]],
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
    line: [[-1.752,-0.774],[0.764,-1.752]],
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
    line: [[1.755,0.77],[-0.762,1.748]],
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
  prism([[-0.624,1.469],[1.461,0.65],[0.627,-1.472],[-1.458,-0.654]], 0, 4.99),
  dome([0.001,-0.002], [[0.73,3],[0.73,5.24],[0.49,5.97]], 12),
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
  "pand-12181131-amsterdam",
  "ARTIS · Zuidelijke portiersloge (Amsterdam)",
  "ARTIS · Zuidelijke portiersloge in Amsterdam. De twee afzonderlijke poortloges zijn als bij elkaar horende volumes behandeld, met een plint, doorgang, afdekking en kleine bekroning. Het open hekwerk tussen de loges is niet geprint.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
);
