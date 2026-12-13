// Palmgracht 71 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172066",
  origin: [120641.88,488325.9],
  groundHeight: 43.36,
  groundSamplePoints: [[-2.313,10.287],[-3.872,9.937],[-0.755,10.638],[-2.544,11.311]],
  groundNapM: 0.37,
  parts: [
  {
    vertices: [
      [-5.134,8.28,-0.55],
      [1.1,9.682,-0.55],
      [5.128,-8.228,-0.55],
      [-1.089,-9.701,-0.55],
      [1.1,9.682,6.856],
      [-5.134,8.28,6.854],
      [5.128,-8.228,6.901],
      [-1.089,-9.701,6.9],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.1,9.671],[-5.134,8.269]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.61,0.659],[4.69,6.18,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 6.82,
    sill: true,
    ledge: 4.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "palmgracht-71-amsterdam",
  name: "Palmgracht 71 (Amsterdam)",
  description: "Palmgracht 71 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00800/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004798?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
