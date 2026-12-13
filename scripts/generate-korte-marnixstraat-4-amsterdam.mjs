// Korte Marnixstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176973",
  origin: [120657.82,488630.3],
  groundHeight: 44.851,
  groundSamplePoints: [[7.132,-2.943],[6.643,-4.128],[7.62,-1.758],[8.102,-3.343]],
  groundNapM: 1.861,
  parts: [
  {
    vertices: [
      [-5.7,0.252,-0.55],
      [-7.69,1.102,-0.55],
      [-6.95,2.983,-0.55],
      [-5.03,2.163,-0.55],
      [-4.05,4.605,-0.55],
      [-0.91,3.222,-0.55],
      [6.86,-0.056,-0.55],
      [4.909,-4.794,-0.55],
      [-5.886,-0.188,-0.55],
      [-0.91,3.222,15.694],
      [-4.05,4.605,15.597],
      [6.86,-0.056,15.933],
      [-5.03,2.163,15.607],
      [-6.95,2.983,15.548],
      [-7.69,1.102,15.556],
      [-5.7,0.252,15.617],
      [-5.886,-0.188,15.619],
      [4.909,-4.794,15.952],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [5,6,7],
      [5,8,0],
      [1,3,0],
      [8,5,7],
      [5,0,3],
      [4,10,5],
      [9,5,10],
      [5,9,6],
      [11,6,9],
      [10,4,3],
      [3,12,10],
      [2,13,3],
      [12,3,13],
      [14,1,0],
      [0,15,14],
      [13,2,1],
      [1,14,13],
      [15,0,8],
      [8,16,15],
      [16,8,7],
      [7,17,16],
      [6,11,7],
      [17,7,11],
      [15,16,9],
      [13,14,12],
      [9,10,12],
      [17,11,9],
      [15,12,14],
      [17,9,16],
      [12,15,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.907,-4.798],[6.86,-0.059]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.76,3.24,0.557],[4.44,6.44,0.557],[7.5,9.5,0.557],[10.51,12.52,0.557],[13.39,15.39,0.557]],
    depth: 0.41,
    arch: 0,
    crown: 15.89,
    sill: false,
    ledge: 3.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-marnixstraat-4-amsterdam",
  name: "Korte Marnixstraat 4 (Amsterdam)",
  description: "Korte Marnixstraat 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02020/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004082?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
