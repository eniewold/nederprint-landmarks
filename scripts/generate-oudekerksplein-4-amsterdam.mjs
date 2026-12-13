// Oudekerksplein 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178277",
  origin: [121734.89,487528.56],
  groundHeight: 44.018,
  groundSamplePoints: [[-1.888,-3.789],[-0.188,-4.61],[-3.588,-2.967],[-2.345,-4.734]],
  groundNapM: 1.028,
  parts: [
  {
    vertices: [
      [2.101,-4.213,-0.55],
      [-4.645,-0.94,-0.55],
      [-4.7,-0.926,-0.55],
      [-1.975,4.181,-0.55],
      [4.605,1.025,-0.55],
      [3.388,-1.52,-0.55],
      [-3.281,1.734,-0.55],
      [2.101,-4.213,8.893],
      [3.388,-1.52,12.976],
      [-4.645,-0.94,8.879],
      [-1.975,4.181,9.141],
      [-3.281,1.734,12.986],
      [-4.7,-0.926,8.863],
      [4.605,1.025,9.06],
    ],
    faces: [
      [6,0,1],
      [1,2,6],
      [5,3,4],
      [0,6,5],
      [3,5,6],
      [5,8,7],
      [7,0,5],
      [9,1,0],
      [0,7,9],
      [10,3,6],
      [6,11,10],
      [12,6,2],
      [6,12,11],
      [3,10,13],
      [13,4,3],
      [12,2,1],
      [1,9,12],
      [4,13,5],
      [8,5,13],
      [11,7,8],
      [9,11,12],
      [7,11,9],
      [10,11,8],
      [8,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.701,-0.93],[2.1,-4.216]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.97,0.577],[4.16,6.03,0.577],[7.04,8.91,0.577]],
    depth: 0.41,
    arch: 0,
    crown: 9.55,
    sill: false,
    ledge: 3.49,
  },
  {
    line: [[4.604,1.022],[-1.976,4.177]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.04,0.561],[4.23,6.18,0.561],[7.19,9.13,0.561]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudekerksplein-4-amsterdam",
  name: "Oudekerksplein 4 (Amsterdam)",
  description: "Oudekerksplein 4 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02049/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004771?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
