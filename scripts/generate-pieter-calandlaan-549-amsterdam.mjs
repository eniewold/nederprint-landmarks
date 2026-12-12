// Pieter Calandlaan 549 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012142828",
  origin: [115211.6,485111.57],
  groundHeight: 42.591,
  groundSamplePoints: [[-5.48,-1.761],[-6.128,0.252],[-4.481,-1.439],[-3.833,-3.452]],
  groundNapM: -0.399,
  parts: [
  {
    vertices: [
      [-4.491,2.987,-0.55],
      [1.911,5.039,-0.55],
      [4.485,-3.01,-0.55],
      [-1.901,-5.062,-0.55],
      [-3.176,-1.101,-0.55],
      [3.174,1.092,-0.55],
      [-4.491,2.987,5.922],
      [-3.176,-1.101,8.866],
      [4.485,-3.01,5.863],
      [3.174,1.092,8.761],
      [1.911,5.039,5.921],
      [-1.901,-5.062,6.064],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [5,9,8],
      [8,2,5],
      [0,6,10],
      [10,1,0],
      [1,10,5],
      [9,5,10],
      [11,4,3],
      [4,11,7],
      [8,3,2],
      [3,8,11],
      [6,7,9],
      [9,10,6],
      [9,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.49,2.999],[-1.901,-5.051]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.0,0.72],[4.19,5.92,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.56,
    sill: false,
    ledge: 3.52,
    top: {"center":4.23,"width":7.38,"peak":8.95,"eave":6.41,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "pieter-calandlaan-549-amsterdam",
  name: "Pieter Calandlaan 549",
  description: "De gevel aan de waterzijde is circa 8,46 m breed met tuitgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_24_09_11_56_00165/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
