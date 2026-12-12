// Prinsengracht 1025 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180194",
  origin: [121472.26,486126.74],
  groundHeight: 43.802,
  groundSamplePoints: [[-2.055,-8.758],[-3.245,-8.476],[-0.865,-9.041],[-2.298,-9.78]],
  groundNapM: 0.812,
  parts: [
  {
    vertices: [
      [-0.727,7.966,-0.55],
      [4.165,6.846,-0.55],
      [0.636,-7.997,-0.55],
      [-4.124,-6.866,-0.55],
      [1.859,7.374,-0.55],
      [-1.646,-7.455,-0.55],
      [1.859,7.374,16.755],
      [-0.727,7.966,12.585],
      [4.165,6.846,12.903],
      [-4.124,-6.866,12.774],
      [-1.646,-7.455,16.777],
      [0.636,-7.997,12.957],
    ],
    faces: [
      [3,0,4],
      [4,1,2],
      [4,5,3],
      [5,4,2],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [1,8,2],
      [11,2,8],
      [7,0,3],
      [3,9,7],
      [11,5,2],
      [5,11,10],
      [6,9,10],
      [9,6,7],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.124,-6.88],[0.637,-8.01]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.77,0.72],[4.85,7.0,0.58],[7.9,10.06,0.58],[10.96,13.11,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.75,
    sill: true,
    ledge: 4.29,
    top: {"center":2.45,"width":3.81,"peak":16.62,"eave":13.6,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-1025-amsterdam",
  name: "Prinsengracht 1025",
  description: "De gevel aan de waterzijde is circa 4,89 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01531/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
