// Rozengracht 245 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169814",
  origin: [120135.2,487231.62],
  groundHeight: 44.603,
  groundSamplePoints: [[-2.626,7.382],[-4.082,6.85],[-1.17,7.914],[-2.986,8.368]],
  groundNapM: 1.613,
  parts: [
  {
    vertices: [
      [-5.072,5.038,-0.55],
      [0.75,7.165,-0.55],
      [5.048,-4.593,-0.55],
      [1.422,-5.917,-0.55],
      [1.821,-7.008,-0.55],
      [-0.377,-7.812,-0.55],
      [0.75,7.165,14.046],
      [-5.072,5.038,14.105],
      [-0.377,-7.812,14.036],
      [1.821,-7.008,14.013],
      [1.422,-5.917,14.019],
      [5.048,-4.593,13.982],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,6],
      [6,1,0],
      [9,5,4],
      [5,9,8],
      [3,10,9],
      [9,4,3],
      [11,3,2],
      [3,11,10],
      [1,6,11],
      [11,2,1],
      [8,0,5],
      [0,8,7],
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
    line: [[0.749,7.178],[-5.074,5.05]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,4.13,0.647],[4.67,6.89,0.58],[8.11,10.33,0.58],[11.44,13.66,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.02,
    sill: true,
    ledge: 4.37,
  },
  {
    line: [[1.42,-5.905],[5.046,-4.58]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.83,0.72],[4.91,7.11,0.58],[8.01,10.21,0.58],[11.11,13.31,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-245-amsterdam",
  name: "Rozengracht 245 (Amsterdam)",
  description: "Rozengracht 245 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00379/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
