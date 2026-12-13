// Zeedijk 63 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171642",
  origin: [121892.18,487547.84],
  groundHeight: 45.02,
  groundSamplePoints: [[-5.348,3.317],[-5.889,2.239],[-4.808,4.395],[-6.287,3.788]],
  groundNapM: 2.03,
  parts: [
  {
    vertices: [
      [-3.062,4.873,-0.55],
      [4.356,0.257,-0.55],
      [3.259,-1.508,-0.55],
      [5.14,-2.678,-0.55],
      [3.701,-4.989,-0.55],
      [-5.222,0.559,-0.55],
      [2.093,-3.989,-0.55],
      [-4.211,2.578,-0.55],
      [4.034,0.457,-0.55],
      [4.034,0.457,12.021],
      [4.034,0.457,10.354],
      [-3.062,4.873,11.975],
      [4.356,0.257,10.341],
      [-4.211,2.578,13.948],
      [-5.222,0.559,11.918],
      [3.259,-1.508,10.379],
      [5.14,-2.678,10.302],
      [3.701,-4.989,10.352],
      [2.093,-3.989,10.417],
      [2.093,-3.989,11.97],
      [3.001,-1.91,10.388],
      [3.001,-1.91,13.996],
    ],
    faces: [
      [2,5,7],
      [7,0,8],
      [8,1,2],
      [6,3,4],
      [5,2,6],
      [7,8,2],
      [3,6,2],
      [0,11,10],
      [10,8,0],
      [9,10,11],
      [8,10,12],
      [12,1,8],
      [14,7,5],
      [7,14,13],
      [11,0,7],
      [7,13,11],
      [1,12,2],
      [15,2,12],
      [2,15,16],
      [16,3,2],
      [3,16,4],
      [17,4,16],
      [18,5,6],
      [18,19,14],
      [5,18,14],
      [17,6,4],
      [6,17,18],
      [20,21,19],
      [19,18,20],
      [10,9,20],
      [21,20,9],
      [13,14,21],
      [19,21,14],
      [15,12,10],
      [17,16,20],
      [20,18,17],
      [15,10,20],
      [15,20,16],
      [11,13,9],
      [21,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.061,4.869],[-5.222,0.556]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.34,0.523],[4.42,6.26,0.523],[7.16,9.01,0.523],[9.91,11.75,0.523]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.39,
    sill: true,
    ledge: 3.86,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-63-amsterdam",
  name: "Zeedijk 63 (Amsterdam)",
  description: "Zeedijk 63 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track08_Sphere_00090/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005558?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
