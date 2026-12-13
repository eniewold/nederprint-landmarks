// Kerkstraat 317 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179872",
  origin: [121513.02,486184.52],
  groundHeight: 44.328,
  groundSamplePoints: [[-0.78,-3.36],[-1.682,-3.144],[0.123,-3.575],[-1.024,-4.381]],
  groundNapM: 1.338,
  parts: [
  {
    vertices: [
      [1.338,-2.466,-0.55],
      [-2.271,-1.602,-0.55],
      [-1.349,2.469,-0.55],
      [2.271,1.65,-0.55],
      [1.915,0.08,-0.55],
      [1.522,-1.654,-0.55],
      [-2.153,-1.083,-0.55],
      [-1.74,0.742,-0.55],
      [1.338,-2.466,9.776],
      [1.522,-1.654,9.803],
      [-2.153,-1.083,9.698],
      [-2.271,-1.602,9.681],
      [-1.74,0.742,13.08],
      [-1.349,2.469,10.309],
      [2.271,1.65,10.497],
      [1.915,0.08,13.016],
    ],
    faces: [
      [6,0,1],
      [4,7,2],
      [2,3,4],
      [0,6,5],
      [5,7,4],
      [7,5,6],
      [5,9,8],
      [8,0,5],
      [11,6,1],
      [6,11,10],
      [10,7,6],
      [7,10,12],
      [13,2,7],
      [7,12,13],
      [2,13,3],
      [14,3,13],
      [11,1,0],
      [0,8,11],
      [3,14,4],
      [15,4,14],
      [4,15,9],
      [9,5,4],
      [9,10,8],
      [11,8,10],
      [13,12,15],
      [15,14,13],
      [9,15,12],
      [12,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.27,-1.615],[1.339,-2.478]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.47,0.72],[4.6,6.4,0.58],[7.49,9.29,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.68,
    sill: true,
    ledge: 3.98,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-317-amsterdam",
  name: "Kerkstraat 317 (Amsterdam)",
  description: "Kerkstraat 317 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01210/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
