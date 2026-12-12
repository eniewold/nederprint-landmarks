// Albardagracht 70 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240146",
  origin: [115353.85,488244.25],
  groundHeight: 42.611,
  groundSamplePoints: [[0.133,-5.999],[-1.222,-6.028],[1.487,-5.97],[0.155,-7.049]],
  groundNapM: -0.379,
  parts: [
  {
    vertices: [
      [-2.796,4.597,-0.55],
      [2.616,4.71,-0.55],
      [2.816,-4.586,-0.55],
      [-2.602,-4.704,-0.55],
      [2.756,-1.805,-0.55],
      [2.791,-3.393,-0.55],
      [-2.677,-1.148,-0.55],
      [-2.796,4.597,9.18],
      [-2.677,-1.148,6.212],
      [-2.677,-1.148,9.146],
      [-2.602,-4.704,6.197],
      [2.616,4.71,9.177],
      [2.816,-4.586,6.191],
      [2.791,-3.393,7.988],
      [2.791,-3.393,6.196],
      [2.756,-1.805,8.114],
      [1.193,-2.915,7.971],
      [1.193,-2.915,6.2],
      [1.702,-1.678,6.204],
      [1.702,-1.678,8.088],
      [1.702,-1.678,9.14],
      [2.756,-1.805,9.138],
    ],
    faces: [
      [3,5,2],
      [5,3,6],
      [6,0,1],
      [5,6,4],
      [6,1,4],
      [8,0,6],
      [8,9,7],
      [0,8,7],
      [10,6,3],
      [6,10,8],
      [0,7,11],
      [11,1,0],
      [12,3,2],
      [3,12,10],
      [4,15,14],
      [14,5,4],
      [13,14,15],
      [16,17,14],
      [14,13,16],
      [5,14,12],
      [12,2,5],
      [19,8,18],
      [19,20,9],
      [8,19,9],
      [16,18,17],
      [18,16,19],
      [20,19,15],
      [15,21,20],
      [1,11,15],
      [15,4,1],
      [21,15,11],
      [12,14,17],
      [8,10,17],
      [17,18,8],
      [12,17,10],
      [16,13,15],
      [15,19,16],
      [9,20,7],
      [11,7,20],
      [21,11,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.606,-4.708],[2.813,-4.591]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.8,0.72],[3.99,5.51,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.15,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "albardagracht-70-amsterdam",
  name: "Albardagracht 70",
  description: "De gevel aan de waterzijde is circa 5,42 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-17_06-04-09_02182/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
