// Weteringschans 221 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168175",
  origin: [121435.78,485857.03],
  groundHeight: 43.792,
  groundSamplePoints: [[-0.77,8.652],[-0.173,8.593],[-1.367,8.711],[-0.667,9.697]],
  groundNapM: 0.802,
  parts: [
  {
    vertices: [
      [-3.483,-6.529,-0.55],
      [-2.097,7.429,-0.55],
      [0.291,7.192,-0.55],
      [0.233,6.6,-0.55],
      [3.519,6.273,-0.55],
      [2.196,-7.077,-0.55],
      [0.233,6.6,17.562],
      [0.291,7.192,17.554],
      [3.519,6.273,17.539],
      [-2.097,7.429,17.571],
      [-3.483,-6.529,17.747],
      [2.196,-7.077,17.707],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,3],
      [6,3,7],
      [3,6,8],
      [8,4,3],
      [9,1,0],
      [0,10,9],
      [1,9,7],
      [7,2,1],
      [11,0,5],
      [0,11,10],
      [4,8,5],
      [11,5,8],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.479,6.275],[-2.117,6.83]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.87,0.72],[4.95,7.26,0.58],[8.16,10.46,0.58],[11.36,13.67,0.58],[14.57,16.87,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 17.51,
    sill: true,
    ledge: 4.39,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringschans-221-amsterdam",
  name: "Weteringschans 221",
  description: "De gevel aan de waterzijde is circa 5,62 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_001239/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
