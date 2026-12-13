// Elandsstraat 150 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174240",
  origin: [120407.24,487038.97],
  groundHeight: 43.438,
  groundSamplePoints: [[2.683,-5.524],[1.9,-5.897],[3.465,-5.151],[3.134,-6.472]],
  groundNapM: 0.448,
  parts: [
  {
    vertices: [
      [0.537,-5.063,-0.55],
      [-3.762,3.941,-0.55],
      [-2.205,4.685,-0.55],
      [-1.839,3.918,-0.55],
      [-0.269,4.668,-0.55],
      [3.668,-3.571,-0.55],
      [-1.5,-0.796,-0.55],
      [1.654,0.643,-0.55],
      [-1.839,3.918,7.325],
      [-2.205,4.685,6.512],
      [-0.269,4.668,7.168],
      [-3.762,3.941,6.668],
      [-1.5,-0.796,11.695],
      [0.537,-5.063,7.283],
      [3.668,-3.571,7.082],
      [1.654,0.643,11.44],
    ],
    faces: [
      [3,1,2],
      [3,4,7],
      [7,5,0],
      [1,3,6],
      [6,7,0],
      [7,6,3],
      [2,9,3],
      [8,3,9],
      [3,8,10],
      [10,4,3],
      [11,1,6],
      [6,12,11],
      [1,11,9],
      [9,2,1],
      [13,6,0],
      [6,13,12],
      [14,0,5],
      [0,14,13],
      [4,10,7],
      [15,7,10],
      [7,15,14],
      [14,5,7],
      [11,12,8],
      [8,9,11],
      [15,10,8],
      [15,8,12],
      [12,13,15],
      [14,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.537,-5.051],[3.667,-3.56]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.52,0.72],[4.71,6.95,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 7.59,
    sill: false,
    ledge: 4.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsstraat-150-amsterdam",
  name: "Elandsstraat 150 (Amsterdam)",
  description: "Elandsstraat 150 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-31-52_00029/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002819?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
