// Herengracht 84 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175702",
  origin: [121101.79,487782.42],
  groundHeight: 44.447,
  groundSamplePoints: [[5.722,-3.215],[6.413,-2.007],[6.634,-3.736],[7.324,-2.528]],
  groundNapM: 1.457,
  parts: [
  {
    vertices: [
      [3.423,-4.535,-0.55],
      [3.342,-4.488,-0.55],
      [3.094,-4.934,-0.55],
      [-5.87,-0.024,-0.55],
      [-3.133,5.028,-0.55],
      [5.933,-0.144,-0.55],
      [-5.499,0.66,-0.55],
      [-4.227,3.008,-0.55],
      [4.712,-2.28,-0.55],
      [5.933,-0.144,10.372],
      [-3.133,5.028,10.621],
      [-4.227,3.008,14.421],
      [3.094,-4.934,10.33],
      [3.342,-4.488,10.149],
      [4.712,-2.28,14.442],
      [-5.499,0.66,10.012],
      [-5.87,-0.024,10.288],
      [3.423,-4.535,10.151],
    ],
    faces: [
      [1,2,3],
      [7,4,5],
      [8,0,1],
      [1,3,6],
      [8,7,5],
      [6,8,1],
      [8,6,7],
      [4,10,9],
      [9,5,4],
      [10,4,7],
      [7,11,10],
      [1,13,2],
      [12,2,13],
      [5,9,8],
      [14,8,9],
      [15,7,6],
      [7,15,11],
      [16,3,2],
      [2,12,16],
      [15,6,3],
      [3,16,15],
      [8,14,17],
      [17,0,8],
      [13,1,0],
      [0,17,13],
      [9,10,14],
      [11,14,10],
      [16,12,13],
      [13,15,16],
      [13,17,14],
      [13,11,15],
      [11,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.169,-4.961],[5.931,-0.129]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.04,0.72],[5.12,7.33,0.58],[8.23,10.43,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.07,
    sill: true,
    ledge: 4.56,
    top: {"center":2.78,"width":4.49,"peak":16.44,"eave":10.92,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-84-amsterdam",
  name: "Herengracht 84",
  description: "De gevel aan de waterzijde is circa 5,57 m breed met tuitgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_0939_Track01_Sphere_00622/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
