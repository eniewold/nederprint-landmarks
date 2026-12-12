// Lobo-Braakensiekstraat 94 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012154885",
  origin: [116374.37,485276.42],
  groundHeight: 42.238,
  groundSamplePoints: [[-6.765,-0.415],[-6.732,-2.692],[-6.797,1.862],[-7.815,-0.43]],
  groundNapM: -0.752,
  parts: [
  {
    vertices: [
      [-3.66,4.177,-0.55],
      [-3.676,6.177,-0.55],
      [-0.397,6.206,-0.55],
      [-0.379,4.204,-0.55],
      [5.631,4.257,-0.55],
      [5.715,-4.851,-0.55],
      [-5.35,-4.953,-0.55],
      [-5.48,4.155,-0.55],
      [-0.38,4.259,-0.55],
      [-3.662,4.416,-0.55],
      [-3.662,4.416,5.902],
      [-3.662,4.416,2.514],
      [-3.66,4.177,5.904],
      [-0.397,6.206,2.449],
      [-3.676,6.177,2.431],
      [-5.48,4.155,5.904],
      [-5.35,-4.953,5.969],
      [5.715,-4.851,5.965],
      [5.631,4.257,5.9],
      [-0.379,4.204,5.902],
      [-0.38,4.259,2.54],
      [-0.38,4.259,5.902],
    ],
    faces: [
      [9,2,8],
      [3,4,5],
      [0,6,7],
      [2,9,1],
      [0,8,3],
      [6,3,5],
      [8,0,9],
      [6,0,3],
      [11,9,0],
      [11,12,10],
      [12,11,0],
      [1,14,2],
      [13,2,14],
      [7,15,12],
      [12,0,7],
      [15,7,6],
      [6,16,15],
      [17,6,5],
      [6,17,16],
      [4,18,5],
      [17,5,18],
      [20,21,19],
      [3,8,20],
      [20,19,3],
      [14,1,9],
      [9,11,14],
      [2,13,8],
      [20,8,13],
      [11,10,20],
      [21,20,10],
      [3,19,18],
      [18,4,3],
      [13,14,11],
      [11,20,13],
      [16,17,19],
      [12,15,16],
      [21,10,12],
      [18,19,17],
      [21,12,19],
      [16,19,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.48,4.159],[-5.35,-4.95]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.66,0.72],[3.85,5.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.87,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "lobo-braakensiekstraat-94-amsterdam",
  name: "Lobo-Braakensiekstraat 94",
  description: "De gevel aan de waterzijde is circa 9,11 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241104_1213_Track12_Sphere_00001/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
