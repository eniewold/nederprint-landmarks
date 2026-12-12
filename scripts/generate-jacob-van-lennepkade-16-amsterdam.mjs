// Jacob van Lennepkade 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167031",
  origin: [120177.82,486646.98],
  groundHeight: 43.882,
  groundSamplePoints: [[3.202,-5.627],[2.094,-6.162],[4.309,-5.092],[3.658,-6.572]],
  groundNapM: 0.892,
  parts: [
  {
    vertices: [
      [0.4,-5.486,-0.55],
      [-1.299,-4.954,-0.55],
      [-4.73,3.403,-0.55],
      [0.669,5.9,-0.55],
      [4.831,-3.345,-0.55],
      [-3.964,3.757,-0.55],
      [4.613,-2.858,-0.55],
      [4.831,-3.345,14.481],
      [4.613,-2.858,14.481],
      [0.4,-5.486,14.494],
      [-3.964,3.757,14.479],
      [-4.73,3.403,14.481],
      [-3.964,3.757,16.071],
      [-0.397,-4.466,14.493],
      [-0.397,-4.466,15.891],
      [0.669,5.9,16.838],
      [-1.299,-4.954,14.495],
      [4.613,-2.858,16.665],
    ],
    faces: [
      [5,3,6],
      [6,4,0],
      [5,1,2],
      [1,5,6],
      [1,6,0],
      [6,8,7],
      [7,4,6],
      [7,0,4],
      [0,7,9],
      [2,11,10],
      [10,5,2],
      [14,10,13],
      [10,14,12],
      [10,12,15],
      [3,5,10],
      [10,15,3],
      [11,2,1],
      [1,16,11],
      [9,1,0],
      [1,9,16],
      [14,13,8],
      [8,17,14],
      [3,15,8],
      [8,6,3],
      [17,8,15],
      [9,7,8],
      [10,11,13],
      [9,8,13],
      [16,13,11],
      [16,9,13],
      [12,14,15],
      [17,15,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.399,-5.481],[4.83,-3.341]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.98,0.72],[5.06,7.38,0.58],[8.28,10.59,0.58],[11.49,13.8,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.44,
    sill: true,
    ledge: 4.5,
    top: {"center":2.46,"width":3.84,"peak":16.83,"eave":14.29,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-16-amsterdam",
  name: "Jacob van Lennepkade 16",
  description: "De gevel aan de waterzijde is circa 4,92 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01507/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
