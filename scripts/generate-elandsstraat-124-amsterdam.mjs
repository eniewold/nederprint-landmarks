// Elandsstraat 124 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174523",
  origin: [120393.67,487067.26],
  groundHeight: 43.609,
  groundSamplePoints: [[3.443,1.676],[2.484,3.521],[4.401,-0.17],[4.374,2.16]],
  groundNapM: 0.619,
  parts: [
  {
    vertices: [
      [4.162,-2.651,-0.55],
      [-0.21,-4.921,-0.55],
      [-4.206,2.832,-0.55],
      [0.327,4.732,-0.55],
      [0.444,4.508,-0.55],
      [-3.901,2.24,-0.55],
      [2.079,-3.733,-0.55],
      [0.444,4.508,8.805],
      [0.444,4.508,3.634],
      [0.327,4.732,8.802],
      [-1.618,3.432,8.891],
      [-1.618,3.432,7.238],
      [-3.901,2.24,3.337],
      [-0.21,-4.921,3.207],
      [-4.206,2.832,8.98],
      [-3.901,2.24,8.987],
      [4.162,-2.651,3.474],
      [2.079,-3.733,7.111],
    ],
    faces: [
      [6,1,5],
      [5,2,3],
      [6,4,0],
      [4,6,5],
      [4,5,3],
      [3,9,8],
      [8,4,3],
      [7,8,9],
      [7,11,8],
      [11,7,10],
      [13,5,1],
      [5,13,12],
      [12,2,5],
      [12,15,14],
      [2,12,14],
      [2,14,9],
      [9,3,2],
      [15,12,11],
      [11,10,15],
      [4,8,16],
      [16,0,4],
      [13,1,6],
      [6,17,13],
      [16,6,0],
      [6,16,17],
      [9,14,10],
      [10,7,9],
      [15,10,14],
      [12,17,11],
      [17,12,13],
      [8,11,16],
      [17,16,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.162,-2.638],[0.327,4.745]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.64,0.621]],
    depth: 0.41,
    arch: 0.35,
    crown: 4.28,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsstraat-124-amsterdam",
  name: "Elandsstraat 124 (Amsterdam)",
  description: "Elandsstraat 124 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002819?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
