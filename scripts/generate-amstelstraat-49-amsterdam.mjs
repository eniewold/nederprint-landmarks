// Amstelstraat 49 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182682",
  origin: [121814.04,486602.25],
  groundHeight: 44.535,
  groundSamplePoints: [[3.707,-5.299],[2.253,-5.709],[5.161,-4.889],[3.992,-6.309]],
  groundNapM: 1.545,
  parts: [
  {
    vertices: [
      [6.249,-3.191,-0.55],
      [0.434,-4.831,-0.55],
      [-5.529,1.908,-0.55],
      [-1.57,5.764,-0.55],
      [-0.03,4.001,-0.55],
      [1.841,1.859,-0.55],
      [3.383,-3.999,-0.55],
      [-3.414,3.968,-0.55],
      [-0.03,4.001,10.887],
      [-0.03,4.001,9.164],
      [-0.508,2.603,10.926],
      [-5.529,1.908,8.236],
      [0.434,-4.831,8.542],
      [-3.414,3.968,12.738],
      [-1.57,5.764,9.187],
      [3.383,-3.999,12.805],
      [6.249,-3.191,9.073],
      [1.841,1.859,9.137],
      [1.841,1.859,10.94],
      [-0.218,2.257,10.934],
    ],
    faces: [
      [6,5,0],
      [5,2,7],
      [4,7,3],
      [5,7,4],
      [2,5,1],
      [1,5,6],
      [8,9,10],
      [11,2,1],
      [1,12,11],
      [2,11,7],
      [13,7,11],
      [7,13,14],
      [14,3,7],
      [12,1,6],
      [6,15,12],
      [16,6,0],
      [6,16,15],
      [5,17,16],
      [16,0,5],
      [3,14,9],
      [9,4,3],
      [9,8,17],
      [5,4,17],
      [18,17,8],
      [9,17,4],
      [17,18,19],
      [8,10,19],
      [19,18,8],
      [15,13,11],
      [11,12,15],
      [9,14,13],
      [16,17,19],
      [13,15,19],
      [10,9,13],
      [16,19,15],
      [19,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.432,-4.82],[6.248,-3.179]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.41,0.636],[4.49,6.26,0.58],[7.16,8.93,0.58]],
    depth: 0.26,
    arch: 0,
    crown: 9.57,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstelstraat-49-amsterdam",
  name: "Amstelstraat 49 (Amsterdam)",
  description: "Amstelstraat 49 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_1333_Track01_Sphere_00248/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002704?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
