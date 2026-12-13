// Lijndenstraat 26 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180901",
  origin: [123928.5,487138.87],
  groundHeight: 43.963,
  groundSamplePoints: [[3.667,3.655],[2.82,4.505],[4.514,2.804],[4.411,4.396]],
  groundNapM: 0.973,
  parts: [
  {
    vertices: [
      [-1.022,-4.403,-0.55],
      [-4.41,-1.0,-0.55],
      [1.017,4.405,-0.55],
      [4.405,1.002,-0.55],
      [-1.601,1.797,-0.55],
      [1.772,-1.62,-0.55],
      [0.82,-2.568,-0.55],
      [-3.116,-2.3,-0.55],
      [-1.601,1.797,17.0],
      [-4.41,-1.0,14.547],
      [-3.116,-2.3,14.562],
      [1.017,4.405,14.528],
      [4.405,1.002,14.54],
      [1.772,-1.62,17.026],
      [-1.022,-4.403,16.684],
      [0.82,-2.568,16.195],
      [0.82,-2.568,16.619],
      [-0.075,-2.164,15.971],
    ],
    faces: [
      [4,2,3],
      [4,5,6],
      [6,0,7],
      [7,1,4],
      [5,4,3],
      [6,7,4],
      [1,9,4],
      [8,4,9],
      [9,1,7],
      [7,10,9],
      [4,8,11],
      [11,2,4],
      [2,11,3],
      [12,3,11],
      [12,5,3],
      [5,12,13],
      [15,0,6],
      [15,16,14],
      [0,15,14],
      [15,17,16],
      [15,6,5],
      [5,13,15],
      [10,7,0],
      [0,14,10],
      [11,8,12],
      [13,12,8],
      [8,9,10],
      [15,13,17],
      [8,10,17],
      [8,17,13],
      [16,17,14],
      [10,14,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.404,1.001],[1.016,4.403]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.1,0.521],[5.18,7.59,0.521],[8.49,10.9,0.521],[11.8,14.21,0.521]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.85,
    sill: true,
    ledge: 4.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijndenstraat-26-amsterdam",
  name: "Lijndenstraat 26 (Amsterdam)",
  description: "Lijndenstraat 26 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241204_1003_Track31_Sphere_00014/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004182?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
