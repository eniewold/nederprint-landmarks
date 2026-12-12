// Nassaukade 64 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159648",
  origin: [120256.79,487898.04],
  groundHeight: 43.626,
  groundSamplePoints: [[7.023,-3.591],[7.505,-2.343],[6.541,-4.839],[7.748,-1.628]],
  groundNapM: 0.636,
  parts: [
  {
    vertices: [
      [4.799,-5.599,-0.55],
      [-7.394,-0.692,-0.55],
      [-5.003,5.56,-0.55],
      [5.962,1.211,-0.55],
      [7.648,-0.189,-0.55],
      [6.728,-0.608,-0.55],
      [3.99,-5.274,-0.55],
      [6.854,1.621,-0.55],
      [-7.394,-0.692,17.664],
      [3.99,-5.274,15.963],
      [3.99,-5.274,17.854],
      [-5.003,5.56,17.69],
      [5.962,1.211,17.874],
      [5.373,-3.152,15.943],
      [5.373,-3.152,17.873],
      [4.799,-5.599,15.907],
      [6.854,1.621,15.991],
      [6.854,1.621,17.888],
      [6.728,-0.608,15.936],
      [7.648,-0.189,15.894],
    ],
    faces: [
      [3,1,2],
      [3,7,4],
      [5,0,6],
      [1,3,6],
      [3,4,5],
      [5,6,3],
      [9,1,6],
      [9,10,8],
      [1,9,8],
      [8,2,1],
      [2,8,11],
      [2,11,3],
      [12,3,11],
      [13,14,9],
      [10,9,14],
      [15,6,0],
      [6,15,9],
      [16,17,14],
      [14,13,16],
      [3,12,16],
      [16,7,3],
      [17,16,12],
      [19,5,4],
      [5,19,18],
      [7,16,19],
      [19,4,7],
      [5,18,15],
      [15,0,5],
      [10,14,8],
      [11,8,12],
      [17,12,14],
      [12,8,14],
      [13,9,15],
      [18,19,16],
      [13,15,18],
      [18,16,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.8,-5.601],[6.728,-0.609]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.47,0.72],[4.55,6.55,0.58],[7.45,9.46,0.58],[10.36,12.36,0.58],[13.26,15.27,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.91,
    sill: true,
    ledge: 3.99,
    top: {"center":2.68,"width":4.27,"peak":18.3,"eave":15.76,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-64-amsterdam",
  name: "Nassaukade 64",
  description: "De gevel aan de waterzijde is circa 5,35 m breed met tuitgevel. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01401/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
