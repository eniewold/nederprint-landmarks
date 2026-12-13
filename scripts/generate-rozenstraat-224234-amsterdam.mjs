// Rozenstraat 224–234 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174275",
  origin: [120268.5,487235.43],
  groundHeight: 43.431,
  groundSamplePoints: [[-2.972,7.261],[-0.523,8.247],[-5.422,6.275],[-3.364,8.235]],
  groundNapM: 0.441,
  parts: [
  {
    vertices: [
      [-7.366,4.024,-0.55],
      [2.433,7.968,-0.55],
      [7.275,-3.825,-0.55],
      [7.009,-3.931,-0.55],
      [7.105,-4.165,-0.55],
      [-2.427,-8.003,-0.55],
      [2.433,7.968,11.096],
      [-7.366,4.024,11.071],
      [-2.427,-8.003,11.081],
      [7.105,-4.165,11.105],
      [7.009,-3.931,11.105],
      [7.275,-3.825,11.106],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,1],
      [6,1,7],
      [8,5,4],
      [4,9,8],
      [3,10,9],
      [9,4,3],
      [10,3,2],
      [2,11,10],
      [1,6,2],
      [11,2,6],
      [7,0,5],
      [5,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.429,-7.99],[7.369,-4.045]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.58,0.612],[3.77,5.31,0.612],[6.32,7.86,0.612],[8.87,10.41,0.612]],
    depth: 0.41,
    arch: 0,
    crown: 11.05,
    sill: false,
    ledge: 3.1,
  },
  {
    line: [[2.431,7.981],[-7.367,4.037]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.58,0.612],[3.77,5.3,0.612],[6.31,7.85,0.612],[8.86,10.4,0.612]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozenstraat-224234-amsterdam",
  name: "Rozenstraat 224–234 (Amsterdam)",
  description: "Rozenstraat 224–234 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01288/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004425?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
