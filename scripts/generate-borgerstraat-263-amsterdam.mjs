// Borgerstraat 263 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012123199",
  origin: [119056.29,486288.41],
  groundHeight: 43.614,
  groundSamplePoints: [[-2.412,5.974],[-4.032,5.343],[-0.791,6.606],[-2.793,6.953]],
  groundNapM: 0.624,
  parts: [
  {
    vertices: [
      [-3.413,-2.775,-0.55],
      [-2.954,-0.359,-0.55],
      [-5.163,3.445,-0.55],
      [1.32,5.971,-0.55],
      [5.023,-3.467,-0.55],
      [-0.793,-5.749,-0.55],
      [-2.954,-0.359,14.651],
      [-3.413,-2.775,14.851],
      [-0.793,-5.749,15.22],
      [-5.163,3.445,14.223],
      [1.32,5.971,14.244],
      [5.023,-3.467,15.238],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [6,1,0],
      [0,7,6],
      [7,0,5],
      [5,8,7],
      [9,2,1],
      [1,6,9],
      [2,9,3],
      [10,3,9],
      [3,10,4],
      [11,4,10],
      [8,5,4],
      [4,11,8],
      [6,7,8],
      [10,9,6],
      [8,11,6],
      [10,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.32,5.98],[-5.163,3.453]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.7,2.86,0.72],[3.77,5.45,0.65],[6.83,8.51,0.65],[9.52,11.19,0.65],[12.2,13.88,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.24,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "borgerstraat-263-amsterdam",
  name: "Borgerstraat 263",
  description: "De gevel aan de waterzijde is circa 6,96 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-29-06_00033/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
