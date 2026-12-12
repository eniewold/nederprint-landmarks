// Zeedijk 21 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571534",
  origin: [121874.66,487656.94],
  groundHeight: 45.46,
  groundSamplePoints: [[-2.796,3.075],[-3.188,2.687],[-2.403,3.464],[-3.534,3.822]],
  groundNapM: 2.47,
  parts: [
  {
    vertices: [
      [-1.062,2.895,-0.55],
      [2.871,-1.317,-0.55],
      [0.498,-2.689,-0.55],
      [-2.631,1.341,-0.55],
      [-2.35,0.979,-0.55],
      [-2.488,1.484,-0.55],
      [2.871,-1.317,10.777],
      [-1.062,2.895,11.193],
      [-2.488,1.484,12.257],
      [-2.488,1.484,3.403],
      [-2.174,1.097,3.407],
      [-2.174,1.097,12.24],
      [-2.631,1.341,3.171],
      [0.498,-2.689,12.243],
      [-2.35,0.979,3.164],
      [-2.35,0.979,12.353],
    ],
    faces: [
      [4,1,2],
      [5,4,3],
      [4,5,0],
      [1,4,0],
      [0,7,6],
      [6,1,0],
      [11,9,10],
      [9,11,8],
      [12,5,3],
      [5,12,9],
      [6,2,1],
      [2,6,13],
      [14,3,4],
      [3,14,12],
      [14,15,10],
      [11,10,15],
      [9,8,7],
      [0,5,9],
      [9,7,0],
      [14,4,2],
      [14,13,15],
      [13,14,2],
      [9,12,10],
      [14,10,12],
      [7,8,11],
      [13,6,11],
      [11,15,13],
      [7,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.061,2.893],[-2.631,1.339]],
    margin: 0.18,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.18,0.72],[5.26,7.6,0.58],[8.5,10.84,0.58]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-21-amsterdam",
  name: "Zeedijk 21",
  description: "De gevel aan de waterzijde is circa 2,21 m breed. Het model heeft 1 vensteras en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track08_Sphere_00114/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
