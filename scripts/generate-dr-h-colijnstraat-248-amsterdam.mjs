// Dr. H. Colijnstraat 248 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012132806",
  origin: [115543.76,488160.41],
  groundHeight: 42.01,
  groundSamplePoints: [[0.022,8.026],[-1.6,7.992],[1.645,8.06],[0.0,9.076]],
  groundNapM: -0.98,
  parts: [
  {
    vertices: [
      [-5.558,0.243,-0.55],
      [-3.058,0.296,-0.55],
      [-3.19,6.613,-0.55],
      [3.298,6.749,-0.55],
      [3.467,-1.25,-0.55],
      [5.985,-1.196,-0.55],
      [6.063,-4.923,-0.55],
      [-5.444,-5.166,-0.55],
      [-5.444,-5.166,3.179],
      [6.063,-4.923,3.19],
      [5.985,-1.196,3.185],
      [3.467,-1.25,3.183],
      [-3.19,6.613,3.168],
      [-3.058,0.296,3.175],
      [3.298,6.749,3.174],
      [-5.558,0.243,3.173],
    ],
    faces: [
      [1,2,3],
      [4,5,6],
      [1,7,0],
      [1,3,4],
      [7,4,6],
      [7,1,4],
      [8,7,6],
      [6,9,8],
      [5,10,6],
      [9,6,10],
      [4,11,5],
      [10,5,11],
      [12,2,1],
      [1,13,12],
      [2,12,3],
      [14,3,12],
      [15,0,7],
      [7,8,15],
      [3,14,4],
      [11,4,14],
      [0,15,1],
      [13,1,15],
      [14,12,13],
      [9,10,11],
      [15,8,13],
      [11,14,13],
      [9,11,8],
      [11,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.295,6.744],[-3.194,6.608]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.49,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "dr-h-colijnstraat-248-amsterdam",
  name: "Dr. H. Colijnstraat 248",
  description: "De gevel aan de waterzijde is circa 6,49 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_06-04-09_00920/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
