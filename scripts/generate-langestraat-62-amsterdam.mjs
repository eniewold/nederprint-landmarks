// Langestraat 62 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179678",
  origin: [121245.7,487879.01],
  groundHeight: 43.733,
  groundSamplePoints: [[4.091,-2.558],[4.655,-1.516],[3.527,-3.601],[5.015,-3.058]],
  groundNapM: 0.743,
  parts: [
  {
    vertices: [
      [1.778,-4.016,-0.55],
      [-4.06,-0.003,-0.55],
      [-1.863,3.905,-0.55],
      [4.034,0.153,-0.55],
      [-4.06,-0.003,8.977],
      [1.778,-4.016,8.891],
      [4.034,0.153,8.776],
      [-1.863,3.905,8.868],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.776,-4.001],[4.032,0.169]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.73,3.27,0.513],[3.9,5.44,0.513],[6.87,8.41,0.513]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.77,
    sill: true,
    ledge: 3.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "langestraat-62-amsterdam",
  name: "Langestraat 62 (Amsterdam)",
  description: "Langestraat 62 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00994/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004126?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
