// Elandsstraat 132 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168942",
  origin: [120410.06,487048.79],
  groundHeight: 43.587,
  groundSamplePoints: [[-1.68,3.408],[-3.46,2.548],[0.099,4.268],[-2.137,4.353]],
  groundNapM: 0.597,
  parts: [
  {
    vertices: [
      [4.654,-0.513,-0.55],
      [-2.481,-3.921,-0.55],
      [-4.651,0.459,-0.55],
      [2.466,3.899,-0.55],
      [3.498,1.818,-0.55],
      [-3.602,-1.657,-0.55],
      [3.498,1.818,6.991],
      [2.466,3.899,3.6],
      [-3.602,-1.657,7.004],
      [-2.481,-3.921,3.159],
      [-4.651,0.459,3.553],
      [4.654,-0.513,3.031],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [3,7,4],
      [6,4,7],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [2,10,3],
      [7,3,10],
      [11,1,0],
      [1,11,9],
      [4,6,11],
      [11,0,4],
      [8,6,7],
      [7,10,8],
      [9,6,8],
      [6,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.466,3.912],[-4.652,0.472]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.64,0.599]],
    depth: 0.41,
    arch: 0,
    crown: 4.28,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsstraat-132-amsterdam",
  name: "Elandsstraat 132 (Amsterdam)",
  description: "Elandsstraat 132 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002819?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
