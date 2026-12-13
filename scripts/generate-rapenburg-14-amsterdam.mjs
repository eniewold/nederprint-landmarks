// Rapenburg 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182732",
  origin: [122334.43,487204.14],
  groundHeight: 44.352,
  groundSamplePoints: [[4.149,4.57],[5.307,3.569],[2.991,5.57],[4.835,5.364]],
  groundNapM: 1.362,
  parts: [
  {
    vertices: [
      [0.95,5.535,-0.55],
      [5.584,1.532,-0.55],
      [-1.84,-6.173,-0.55],
      [-3.231,-4.486,-0.55],
      [-2.465,-3.692,-0.55],
      [-5.302,-0.955,-0.55],
      [3.489,-0.642,-0.55],
      [3.072,3.702,-0.55],
      [3.072,3.702,16.801],
      [3.072,3.702,16.506],
      [0.95,5.535,16.284],
      [5.584,1.532,16.386],
      [-5.302,-0.955,16.61],
      [-2.465,-3.692,17.346],
      [-3.231,-4.486,17.386],
      [-1.84,-6.173,17.801],
      [3.489,-0.642,17.523],
      [3.489,-0.642,17.272],
    ],
    faces: [
      [4,2,3],
      [7,5,0],
      [6,7,1],
      [2,4,6],
      [6,5,7],
      [5,6,4],
      [0,10,7],
      [9,7,10],
      [8,9,10],
      [7,9,11],
      [11,1,7],
      [12,5,4],
      [4,13,12],
      [13,4,3],
      [3,14,13],
      [14,3,2],
      [2,15,14],
      [10,0,5],
      [5,12,10],
      [9,8,17],
      [16,17,8],
      [1,11,6],
      [17,6,11],
      [17,16,15],
      [2,6,17],
      [17,15,2],
      [11,9,17],
      [13,14,15],
      [10,12,8],
      [16,8,12],
      [13,15,16],
      [13,16,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.583,1.547],[0.95,5.549]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.61,0.641],[4.69,6.8,0.58],[7.7,9.81,0.58],[10.71,12.83,0.58],[13.73,15.84,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 16.48,
    sill: true,
    ledge: 4.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "rapenburg-14-amsterdam",
  name: "Rapenburg 14 (Amsterdam)",
  description: "Rapenburg 14 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1041_Track13_Sphere_00036/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004615?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
