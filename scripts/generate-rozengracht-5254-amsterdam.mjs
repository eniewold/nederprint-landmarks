// Rozengracht 52–54 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170091",
  origin: [120517.97,487429.3],
  groundHeight: 43.265,
  groundSamplePoints: [[-3.343,9.077],[-0.986,9.95],[-5.7,8.205],[-3.708,10.062]],
  groundNapM: 0.275,
  parts: [
  {
    vertices: [
      [-7.585,6.056,-0.55],
      [1.843,9.546,-0.55],
      [7.365,-5.367,-0.55],
      [-1.772,-9.644,-0.55],
      [-7.307,5.302,-0.55],
      [2.381,8.095,-0.55],
      [2.381,8.095,14.521],
      [2.381,8.095,3.769],
      [-7.307,5.302,3.719],
      [-7.307,5.302,14.528],
      [1.843,9.546,3.667],
      [-7.585,6.056,3.666],
      [7.365,-5.367,14.676],
      [-1.772,-9.644,14.701],
    ],
    faces: [
      [2,3,4],
      [4,0,1],
      [4,5,2],
      [5,4,1],
      [8,9,7],
      [6,7,9],
      [1,10,5],
      [7,5,10],
      [11,0,4],
      [4,8,11],
      [0,11,1],
      [10,1,11],
      [7,6,12],
      [2,5,7],
      [7,12,2],
      [8,4,3],
      [8,13,9],
      [13,8,3],
      [12,3,2],
      [3,12,13],
      [8,7,10],
      [10,11,8],
      [6,9,12],
      [13,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.755,-9.688],[7.532,-5.816]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.76,0.693],[3.95,5.71,0.65],[6.72,8.47,0.65],[9.48,11.24,0.65],[12.25,14.0,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 14.64,
    sill: false,
    ledge: 3.28,
  },
  {
    line: [[1.84,9.556],[-7.589,6.066]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.02,0.693]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-5254-amsterdam",
  name: "Rozengracht 52–54 (Amsterdam)",
  description: "Rozengracht 52–54 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track18_Sphere_00246/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
