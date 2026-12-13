// Beursstraat 25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171965",
  origin: [121597.61,487545.69],
  groundHeight: 44.172,
  groundSamplePoints: [[-7.535,4.994],[-8.624,4.007],[-6.447,5.981],[-8.241,5.772]],
  groundNapM: 1.182,
  parts: [
  {
    vertices: [
      [-4.451,5.973,-0.55],
      [8.105,-1.486,-0.55],
      [5.246,-6.31,-0.55],
      [-8.806,2.023,-0.55],
      [-8.66,2.103,-0.55],
      [5.6,-5.712,-0.55],
      [6.757,-0.685,-0.55],
      [-8.66,2.103,14.495],
      [-8.806,2.023,14.494],
      [-4.451,5.973,14.533],
      [5.246,-6.31,14.673],
      [8.105,-1.486,5.294],
      [6.757,-0.685,3.122],
      [4.992,-5.35,14.668],
      [4.992,-5.35,4.047],
      [6.757,-0.685,14.676],
      [5.6,-5.712,5.027],
      [5.6,-5.712,14.676],
    ],
    faces: [
      [4,2,3],
      [5,0,6],
      [6,1,5],
      [2,4,5],
      [0,5,4],
      [3,8,4],
      [7,4,8],
      [4,7,0],
      [9,0,7],
      [8,3,2],
      [2,10,8],
      [6,12,1],
      [11,1,12],
      [12,15,14],
      [13,14,15],
      [0,9,12],
      [12,6,0],
      [15,12,9],
      [1,11,16],
      [16,5,1],
      [16,17,10],
      [2,5,16],
      [16,10,2],
      [14,13,16],
      [17,16,13],
      [14,16,11],
      [11,12,14],
      [8,10,13],
      [15,9,13],
      [17,13,10],
      [7,13,9],
      [8,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.451,5.969],[-8.806,2.019]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.99,0.624],[5.07,7.39,0.58],[8.29,10.61,0.58],[11.51,13.83,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.47,
    sill: true,
    ledge: 4.51,
  },
];

await canalBuilding(survey, facades, {
  slug: "beursstraat-25-amsterdam",
  name: "Beursstraat 25 (Amsterdam)",
  description: "Beursstraat 25 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02727/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002926?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
