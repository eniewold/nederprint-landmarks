// Willemsstraat 163 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172765",
  origin: [120583.16,488210.12],
  groundHeight: 43.354,
  groundSamplePoints: [[3.946,0.94],[3.639,2.222],[4.252,-0.341],[4.967,1.184]],
  groundNapM: 0.364,
  parts: [
  {
    vertices: [
      [-3.243,1.932,-0.55],
      [2.02,3.189,-0.55],
      [3.244,-1.936,-0.55],
      [-2.019,-3.193,-0.55],
      [-0.734,2.531,-0.55],
      [0.472,-2.597,-0.55],
      [2.02,3.189,7.76],
      [-0.734,2.531,11.674],
      [3.244,-1.936,7.777],
      [-3.243,1.932,7.857],
      [-2.019,-3.193,7.93],
      [0.472,-2.597,11.718],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [4,7,6],
      [6,1,4],
      [1,6,2],
      [8,2,6],
      [0,9,4],
      [7,4,9],
      [9,0,3],
      [3,10,9],
      [10,3,5],
      [5,11,10],
      [8,5,2],
      [5,8,11],
      [9,11,7],
      [11,9,10],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.245,-1.936],[2.02,3.189]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.52,0.572],[5.6,7.82,0.572]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.46,
    sill: true,
    ledge: 5.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-163-12172765-amsterdam",
  name: "Willemsstraat 163 (Amsterdam)",
  description: "Willemsstraat 163 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
