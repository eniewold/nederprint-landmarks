// Leliegracht 60 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172927",
  origin: [120798.41,487684.98],
  groundHeight: 44.485,
  groundSamplePoints: [[-4.399,-7.767],[-5.516,-7.15],[-3.281,-8.385],[-4.906,-8.687]],
  groundNapM: 1.495,
  parts: [
  {
    vertices: [
      [1.529,7.856,-0.55],
      [5.969,5.329,-0.55],
      [-1.509,-7.812,-0.55],
      [-5.98,-5.345,-0.55],
      [3.457,6.758,-0.55],
      [-3.973,-6.453,-0.55],
      [-3.973,-6.453,17.982],
      [-1.509,-7.812,13.428],
      [1.529,7.856,14.426],
      [-5.98,-5.345,14.176],
      [5.969,5.329,13.433],
      [3.457,6.758,18.108],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [7,5,2],
      [5,7,6],
      [9,0,3],
      [0,9,8],
      [9,3,5],
      [5,6,9],
      [1,10,7],
      [7,2,1],
      [4,11,10],
      [10,1,4],
      [0,8,4],
      [11,4,8],
      [6,7,10],
      [10,11,6],
      [11,8,9],
      [9,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.982,-5.351],[-1.51,-7.82]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.14,0.72],[5.22,7.66,0.58],[8.56,11.01,0.58],[11.91,14.35,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.99,
    sill: true,
    ledge: 4.66,
    top: {"center":2.55,"width":4.03,"peak":17.58,"eave":14.84,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "leliegracht-60-amsterdam",
  name: "Leliegracht 60",
  description: "De gevel aan de waterzijde is circa 5,11 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_03085/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
