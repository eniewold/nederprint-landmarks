// Jan Ligthartstraat 87 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012124500",
  origin: [115220.65,485080.68],
  groundHeight: 42.561,
  groundSamplePoints: [[2.97,-5.086]],
  groundNapM: -0.429,
  parts: [
  {
    vertices: [
      [-1.092,-4.984,-0.55],
      [-3.698,3.2,-0.55],
      [-3.637,3.22,-0.55],
      [-3.704,3.416,-0.55],
      [1.083,4.951,-0.55],
      [3.773,-3.421,-0.55],
      [-3.152,1.486,-0.55],
      [1.699,3.035,-0.55],
      [-1.092,-4.984,5.516],
      [3.773,-3.421,5.51],
      [1.699,3.035,8.629],
      [-3.152,1.486,8.639],
      [1.083,4.951,5.332],
      [-3.704,3.416,5.353],
      [-3.698,3.2,5.693],
      [-3.637,3.22,5.691],
    ],
    faces: [
      [6,1,2],
      [2,3,4],
      [6,7,5],
      [5,0,6],
      [7,2,4],
      [2,7,6],
      [9,0,5],
      [0,9,8],
      [7,10,9],
      [9,5,7],
      [8,6,0],
      [6,8,11],
      [3,13,12],
      [12,4,3],
      [14,1,6],
      [6,11,14],
      [4,12,7],
      [10,7,12],
      [1,14,15],
      [15,2,1],
      [13,3,2],
      [2,15,13],
      [9,10,11],
      [11,8,9],
      [10,12,11],
      [14,11,15],
      [13,15,12],
      [15,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.76,3.41],[-1.091,-4.971]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.77,0.72],[3.96,5.45,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.09,
    sill: false,
    ledge: 3.29,
    top: {"center":4.4,"width":7.72,"peak":8.5,"eave":5.94,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jan-ligthartstraat-87-amsterdam",
  name: "Jan Ligthartstraat 87",
  description: "De gevel aan de waterzijde is circa 8,8 m breed met tuitgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_24_09_11_56_00171/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
