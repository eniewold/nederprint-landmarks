// Reguliersdwarsstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176257",
  origin: [121081.45,486663.12],
  groundHeight: 44.089,
  groundSamplePoints: [[2.018,2.686],[0.842,3.438],[3.194,1.933],[2.583,3.57]],
  groundNapM: 1.099,
  parts: [
  {
    vertices: [
      [3.642,0.029,-0.55],
      [0.492,-3.263,-0.55],
      [-3.457,0.43,-0.55],
      [-1.062,3.038,-0.55],
      [-0.991,2.975,-0.55],
      [2.738,-0.915,-0.55],
      [1.153,-2.573,-0.55],
      [-3.04,0.884,-0.55],
      [-1.817,2.216,-0.55],
      [-0.991,2.975,10.309],
      [-1.062,3.038,10.287],
      [3.642,0.029,10.369],
      [1.153,-2.573,9.733],
      [2.738,-0.915,12.147],
      [-3.457,0.43,10.134],
      [0.492,-3.263,10.09],
      [-3.04,0.884,9.903],
      [-1.817,2.216,11.81],
    ],
    faces: [
      [7,6,1],
      [1,2,7],
      [4,8,3],
      [4,0,5],
      [8,6,7],
      [5,8,4],
      [8,5,6],
      [3,10,4],
      [9,4,10],
      [4,9,0],
      [11,0,9],
      [5,13,12],
      [12,6,5],
      [15,2,1],
      [2,15,14],
      [16,7,2],
      [2,14,16],
      [10,3,8],
      [8,17,10],
      [16,8,7],
      [8,16,17],
      [6,12,1],
      [15,1,12],
      [0,11,5],
      [13,5,11],
      [14,15,16],
      [12,16,15],
      [13,17,12],
      [16,12,17],
      [10,17,9],
      [13,11,9],
      [13,9,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.642,0.044],[-1.062,3.053]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.01,0.6],[5.09,7.26,0.58],[8.16,10.34,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.98,
    sill: true,
    ledge: 4.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersdwarsstraat-4-amsterdam",
  name: "Reguliersdwarsstraat 4 (Amsterdam)",
  description: "Reguliersdwarsstraat 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250109_1300_Track05_Sphere_00283/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004628?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
