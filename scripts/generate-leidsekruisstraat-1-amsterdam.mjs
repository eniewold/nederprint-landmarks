// Leidsekruisstraat 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172386",
  origin: [120834.35,486332.69],
  groundHeight: 43.996,
  groundSamplePoints: [[-2.834,3.09],[-2.176,3.683],[-3.491,2.497],[-3.537,3.87]],
  groundNapM: 1.006,
  parts: [
  {
    vertices: [
      [3.227,-0.9,-0.55],
      [0.621,-3.302,-0.55],
      [-3.245,0.894,-0.55],
      [-0.614,3.268,-0.55],
      [1.696,0.76,-0.55],
      [2.095,-1.943,-0.55],
      [-1.484,-1.018,-0.55],
      [1.144,1.36,-0.55],
      [1.144,1.36,12.885],
      [-0.614,3.268,9.009],
      [-1.484,-1.018,12.831],
      [0.621,-3.302,8.709],
      [-3.245,0.894,8.949],
      [2.095,-1.943,8.764],
      [2.095,-1.943,10.15],
      [1.386,-1.272,10.055],
      [0.946,-0.855,9.996],
      [0.946,-0.855,10.857],
      [1.696,0.76,11.804],
      [1.696,0.76,10.639],
      [3.227,-0.9,10.793],
    ],
    faces: [
      [4,0,5],
      [5,1,6],
      [6,2,3],
      [6,4,5],
      [7,6,3],
      [4,6,7],
      [3,9,7],
      [8,7,9],
      [11,6,1],
      [6,11,10],
      [12,2,6],
      [6,10,12],
      [2,12,3],
      [9,3,12],
      [13,14,15],
      [17,15,16],
      [11,1,5],
      [5,13,11],
      [7,8,19],
      [19,4,7],
      [18,19,8],
      [13,5,0],
      [13,20,14],
      [20,13,0],
      [19,18,17],
      [17,16,19],
      [4,19,0],
      [20,0,19],
      [10,8,9],
      [9,12,10],
      [11,13,15],
      [8,10,17],
      [17,18,8],
      [11,15,17],
      [11,17,10],
      [15,14,20],
      [19,16,15],
      [15,20,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.614,3.274],[-3.245,0.901]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.47,0.72],[4.55,6.36,0.58],[7.26,9.07,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.71,
    sill: true,
    ledge: 3.99,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsekruisstraat-1-amsterdam",
  name: "Leidsekruisstraat 1 (Amsterdam)",
  description: "Leidsekruisstraat 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01341/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004155?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
