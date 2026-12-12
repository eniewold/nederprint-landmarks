// Polygoongracht 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012142219",
  origin: [128741.46,485331.14],
  groundHeight: 43.276,
  groundSamplePoints: [[-0.169,5.703],[5.684,0.555]],
  groundNapM: 0.286,
  parts: [
  {
    vertices: [
      [-7.413,-4.567,-0.55],
      [1.155,5.188,-0.55],
      [3.595,7.933,-0.55],
      [7.417,4.569,-0.55],
      [-3.573,-7.94,-0.55],
      [0.668,-3.112,-0.55],
      [-3.228,0.197,-0.55],
      [0.668,-3.112,5.402],
      [0.668,-3.112,11.341],
      [7.417,4.569,11.346],
      [-3.573,-7.94,5.389],
      [3.595,7.933,11.334],
      [1.155,5.188,11.332],
      [-3.228,0.197,5.383],
      [-3.228,0.197,11.329],
      [-7.413,-4.567,5.37],
    ],
    faces: [
      [1,2,3],
      [6,4,0],
      [5,1,3],
      [4,6,5],
      [1,5,6],
      [3,9,7],
      [7,5,3],
      [8,7,9],
      [5,7,10],
      [10,4,5],
      [12,2,1],
      [2,12,11],
      [2,11,3],
      [9,3,11],
      [13,1,6],
      [13,14,12],
      [1,13,12],
      [14,13,7],
      [7,8,14],
      [15,0,4],
      [4,10,15],
      [15,6,0],
      [6,15,13],
      [11,12,9],
      [8,9,12],
      [14,8,12],
      [10,7,13],
      [13,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.417,4.573],[3.596,7.936]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.64,0.72],[3.83,5.43,0.65],[6.44,8.04,0.65],[9.05,10.66,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.3,
    sill: false,
    ledge: 3.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "polygoongracht-18-amsterdam",
  name: "Polygoongracht 18",
  description: "De gevel aan de waterzijde is circa 5,09 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000611/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
