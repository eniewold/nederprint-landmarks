// Blankenstraat 390 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247355",
  origin: [123994.63,487068.02],
  groundHeight: 44.138,
  groundSamplePoints: [[-5.899,5.97],[-6.661,5.217],[-5.137,6.723],[-6.637,6.717]],
  groundNapM: 1.148,
  parts: [
  {
    vertices: [
      [6.482,-3.514,-0.55],
      [3.426,-6.517,-0.55],
      [-6.473,3.505,-0.55],
      [-3.426,6.516,-0.55],
      [4.113,-1.116,-0.55],
      [1.09,-4.152,-0.55],
      [2.376,0.642,-0.55],
      [1.49,0.04,9.275],
      [1.49,0.04,8.878],
      [2.376,0.642,8.881],
      [2.376,0.642,9.413],
      [4.113,-1.116,8.924],
      [4.113,-1.116,3.135],
      [-6.473,3.505,8.823],
      [1.09,-4.152,3.115],
      [1.09,-4.152,8.865],
      [-3.426,6.516,9.381],
      [3.426,-6.517,3.113],
      [6.482,-3.514,3.132],
      [2.85,-2.384,9.19],
      [2.85,-2.384,8.925],
      [2.85,-2.384,3.127],
    ],
    faces: [
      [5,0,1],
      [6,5,2],
      [2,3,6],
      [0,5,4],
      [4,5,6],
      [7,8,9],
      [9,10,7],
      [6,9,12],
      [12,4,6],
      [11,12,9],
      [14,2,5],
      [14,15,13],
      [2,14,13],
      [2,13,3],
      [16,3,13],
      [17,1,0],
      [0,18,17],
      [3,16,9],
      [9,6,3],
      [10,9,16],
      [8,7,19],
      [19,20,8],
      [20,19,15],
      [14,21,15],
      [20,15,21],
      [17,5,1],
      [5,17,14],
      [12,11,20],
      [20,21,12],
      [4,12,18],
      [18,0,4],
      [16,13,7],
      [7,10,16],
      [15,19,7],
      [15,7,13],
      [9,8,11],
      [20,11,8],
      [14,17,21],
      [12,21,18],
      [18,21,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.426,6.515],[-6.474,3.504]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.75,0.72],[3.94,5.6,0.65],[6.61,8.26,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.9,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "blankenstraat-390-12247355-amsterdam",
  name: "Blankenstraat 390 (Amsterdam)",
  description: "Blankenstraat 390 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002951?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
