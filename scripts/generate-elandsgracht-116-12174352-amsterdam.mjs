// Elandsgracht 116 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174352",
  origin: [120423.5,486960.0],
  groundHeight: 43.419,
  groundSamplePoints: [[3.137,-5.934],[1.61,-6.74],[4.665,-5.128],[3.627,-6.863]],
  groundNapM: 0.429,
  parts: [
  {
    vertices: [
      [5.564,-3.139,-0.55],
      [-0.547,-6.365,-0.55],
      [-5.556,3.122,-0.55],
      [0.555,6.347,-0.55],
      [4.088,-0.345,-0.55],
      [-2.002,-3.61,-0.55],
      [-2.821,-2.058,-0.55],
      [-4.327,0.794,-0.55],
      [1.786,4.015,-0.55],
      [3.255,1.233,-0.55],
      [3.255,1.233,19.518],
      [1.786,4.015,18.033],
      [1.786,4.015,19.53],
      [-4.327,0.794,17.999],
      [-4.327,0.794,19.534],
      [-2.821,-2.058,19.521],
      [-2.002,-3.61,20.349],
      [0.555,6.347,16.79],
      [-5.556,3.122,16.758],
      [-0.547,-6.365,16.943],
      [5.564,-3.139,16.903],
      [4.088,-0.345,20.36],
    ],
    faces: [
      [5,0,1],
      [4,5,6],
      [7,2,3],
      [6,9,4],
      [0,5,4],
      [8,7,3],
      [7,9,6],
      [9,7,8],
      [11,12,10],
      [9,8,11],
      [11,10,9],
      [13,14,11],
      [12,11,14],
      [13,7,6],
      [13,15,14],
      [15,13,6],
      [15,6,5],
      [5,16,15],
      [2,18,3],
      [17,3,18],
      [20,1,0],
      [1,20,19],
      [19,5,1],
      [5,19,16],
      [4,21,20],
      [20,0,4],
      [3,17,8],
      [11,8,17],
      [18,2,7],
      [7,13,18],
      [9,10,4],
      [21,4,10],
      [12,14,10],
      [15,10,14],
      [16,19,20],
      [20,21,16],
      [11,17,13],
      [18,13,17],
      [15,16,21],
      [21,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.548,-6.352],[5.563,-3.128]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.71,3.51,0.532],[4.8,7.12,0.532],[8.13,10.44,0.532],[11.45,13.77,0.532],[14.73,17.05,0.532]],
    depth: 0.41,
    arch: 0,
    crown: 17.46,
    sill: false,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsgracht-116-12174352-amsterdam",
  name: "Elandsgracht 116 (Amsterdam)",
  description: "Elandsgracht 116 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-31-52_00178/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002818?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
