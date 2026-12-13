// Waterlooplein 345–349 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181768",
  origin: [121969.76,486637.47],
  groundHeight: 44.581,
  groundSamplePoints: [[-2.211,6.43],[-1.234,6.918],[-3.188,5.943],[-2.68,7.37]],
  groundNapM: 1.591,
  parts: [
  {
    vertices: [
      [-3.562,4.236,-0.55],
      [0.347,6.186,-0.55],
      [3.64,-4.611,-0.55],
      [-0.505,-5.872,-0.55],
      [3.149,-3.004,-0.55],
      [-1.079,-3.971,-0.55],
      [-3.562,4.236,16.289],
      [-1.079,-3.971,13.098],
      [-1.079,-3.971,16.306],
      [1.607,-2.856,13.177],
      [1.607,-2.856,16.342],
      [-0.505,-5.872,13.175],
      [3.149,-3.004,16.361],
      [3.149,-3.004,13.244],
      [0.347,6.186,16.342],
      [3.64,-4.611,13.309],
      [2.952,-3.428,13.248],
      [2.952,-3.428,16.358],
    ],
    faces: [
      [4,2,3],
      [4,0,1],
      [5,4,3],
      [0,4,5],
      [7,0,5],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [7,5,3],
      [3,11,7],
      [1,14,13],
      [13,4,1],
      [12,13,14],
      [0,6,1],
      [14,1,6],
      [11,3,2],
      [2,15,11],
      [10,9,16],
      [16,17,10],
      [13,12,16],
      [17,16,12],
      [4,13,2],
      [15,2,13],
      [6,8,10],
      [12,14,10],
      [10,17,12],
      [6,10,14],
      [7,11,9],
      [16,9,11],
      [15,13,16],
      [15,16,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.346,6.197],[-3.563,4.247]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.55,0.72],[4.63,6.71,0.58],[7.61,9.68,0.58],[10.58,12.65,0.58],[13.55,15.62,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 16.26,
    sill: true,
    ledge: 4.07,
  },
];

await canalBuilding(survey, facades, {
  slug: "waterlooplein-345349-amsterdam",
  name: "Waterlooplein 345–349 (Amsterdam)",
  description: "Waterlooplein 345–349 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_04403/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004822?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
