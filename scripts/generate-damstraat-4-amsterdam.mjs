// Damstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179177",
  origin: [121426.36,487272.62],
  groundHeight: 44.783,
  groundSamplePoints: [[2.487,4.577],[1.64,5.045],[3.335,4.11],[2.994,5.497]],
  groundNapM: 1.793,
  parts: [
  {
    vertices: [
      [0.137,4.319,-0.55],
      [3.527,2.448,-0.55],
      [-0.115,-4.293,-0.55],
      [-3.555,-2.513,-0.55],
      [1.959,3.313,-0.55],
      [-1.835,-3.403,-0.55],
      [-1.835,-3.403,16.135],
      [-1.835,-3.403,15.575],
      [1.959,3.313,15.39],
      [1.959,3.313,16.479],
      [-0.115,-4.293,14.643],
      [0.137,4.319,12.662],
      [-3.555,-2.513,12.582],
      [3.527,2.448,14.529],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [8,9,6],
      [6,7,8],
      [10,5,2],
      [5,10,7],
      [12,0,3],
      [0,12,11],
      [12,3,5],
      [7,6,12],
      [12,5,7],
      [1,13,2],
      [10,2,13],
      [4,8,13],
      [13,1,4],
      [0,11,4],
      [8,4,11],
      [9,8,11],
      [7,10,8],
      [13,8,10],
      [9,11,12],
      [12,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.53,2.46],[0.14,4.33]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.91,0.72],[4.99,7.25,0.58],[8.15,10.41,0.58],[11.31,13.57,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.21,
    sill: true,
    ledge: 4.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "damstraat-4-amsterdam",
  name: "Damstraat 4 (Amsterdam)",
  description: "Damstraat 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02274/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003189?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
