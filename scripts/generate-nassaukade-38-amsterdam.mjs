// Nassaukade 38 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012166896",
  origin: [120424.78,488418.63],
  groundHeight: 44.101,
  groundSamplePoints: [[6.584,-7.015],[5.269,-7.835],[7.899,-6.196],[7.14,-7.906]],
  groundNapM: 1.111,
  parts: [
  {
    vertices: [
      [8.499,-4.231,-0.55],
      [3.239,-7.51,-0.55],
      [-8.087,3.681,-0.55],
      [-3.759,7.933,-0.55],
      [6.667,-5.372,-0.55],
      [7.592,-3.33,-0.55],
      [3.239,-7.51,18.048],
      [6.667,-5.372,14.211],
      [6.667,-5.372,18.105],
      [7.592,-3.33,15.232],
      [7.592,-3.33,18.041],
      [-8.087,3.681,16.883],
      [-3.759,7.933,16.871],
      [8.499,-4.231,13.854],
    ],
    faces: [
      [3,1,2],
      [1,3,5],
      [5,0,4],
      [1,5,4],
      [7,1,4],
      [7,8,6],
      [1,7,6],
      [9,10,8],
      [8,7,9],
      [11,2,1],
      [1,6,11],
      [2,11,12],
      [12,3,2],
      [13,4,0],
      [4,13,7],
      [3,12,9],
      [9,5,3],
      [10,9,12],
      [5,9,13],
      [13,0,5],
      [6,8,10],
      [12,11,6],
      [6,10,12],
      [9,7,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.24,-7.51],[8.499,-4.23]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.75,0.72],[3.94,5.68,0.65],[6.69,8.43,0.65],[9.44,11.18,0.65],[12.19,13.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.57,
    sill: false,
    ledge: 3.27,
    top: {"center":3.1,"width":5.12,"peak":18.08,"eave":14.42,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-38-amsterdam",
  name: "Nassaukade 38",
  description: "De gevel aan de waterzijde is circa 6,2 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01290/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
