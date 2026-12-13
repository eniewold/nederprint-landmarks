// Leidsekruisstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169656",
  origin: [120820.69,486343.43],
  groundHeight: 43.961,
  groundSamplePoints: [[5.029,-5.388],[3.71,-6.618],[6.348,-4.158],[5.745,-6.156]],
  groundNapM: 0.971,
  parts: [
  {
    vertices: [
      [6.745,-1.947,-0.55],
      [1.469,-6.867,-0.55],
      [-6.793,1.997,-0.55],
      [-1.416,6.807,-0.55],
      [-0.315,5.625,-0.55],
      [-5.134,0.216,-0.55],
      [-0.315,5.625,9.273],
      [-0.315,5.625,2.921],
      [-5.134,0.216,2.808],
      [-5.134,0.216,9.343],
      [6.745,-1.947,9.232],
      [-6.793,1.997,3.86],
      [-1.416,6.807,3.618],
      [1.469,-6.867,9.304],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [9,7,8],
      [7,9,6],
      [7,6,10],
      [0,4,7],
      [7,10,0],
      [8,2,5],
      [2,8,11],
      [2,11,12],
      [12,3,2],
      [3,12,7],
      [7,4,3],
      [8,5,1],
      [8,13,9],
      [13,8,1],
      [10,1,0],
      [1,10,13],
      [11,8,7],
      [7,12,11],
      [6,9,10],
      [13,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.47,-6.861],[6.746,-1.941]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.86,0.555],[4.05,5.8,0.555],[6.81,8.57,0.555]],
    depth: 0.41,
    arch: 0,
    crown: 9.21,
    sill: false,
    ledge: 3.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsekruisstraat-4-amsterdam",
  name: "Leidsekruisstraat 4 (Amsterdam)",
  description: "Leidsekruisstraat 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01341/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004155?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
