// Nassaukade 336 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156739",
  origin: [120206.12,486808.36],
  groundHeight: 43.753,
  groundSamplePoints: [[7.955,3.371],[8.558,2.102],[7.352,4.64],[8.904,3.821]],
  groundNapM: 0.763,
  parts: [
  {
    vertices: [
      [-7.897,-0.394,-0.55],
      [5.325,5.192,-0.55],
      [5.532,5.325,-0.55],
      [7.943,0.248,-0.55],
      [-5.893,-5.236,-0.55],
      [-6.82,-2.996,-0.55],
      [4.959,5.038,-0.55],
      [7.724,0.712,-0.55],
      [-7.897,-0.394,14.261],
      [-6.82,-2.996,17.272],
      [7.724,0.712,14.344],
      [7.724,0.712,14.299],
      [5.069,2.366,17.238],
      [5.532,5.325,14.149],
      [-5.893,-5.236,14.578],
      [7.943,0.248,13.775],
      [5.325,5.192,14.585],
      [4.959,5.038,14.582],
      [4.959,5.038,15.295],
      [5.13,3.047,16.599],
    ],
    faces: [
      [5,0,6],
      [1,2,7],
      [7,3,4],
      [7,5,6],
      [6,1,7],
      [5,7,4],
      [8,0,5],
      [5,9,8],
      [11,12,10],
      [2,13,7],
      [11,7,13],
      [14,5,4],
      [5,14,9],
      [11,10,15],
      [3,7,15],
      [11,15,7],
      [17,18,16],
      [1,6,17],
      [17,16,1],
      [1,16,13],
      [13,2,1],
      [15,4,3],
      [4,15,14],
      [18,17,19],
      [0,8,6],
      [17,6,8],
      [12,15,10],
      [14,12,9],
      [15,12,14],
      [11,13,16],
      [19,12,11],
      [16,18,19],
      [19,11,16],
      [12,19,8],
      [8,9,12],
      [17,8,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.942,0.253],[5.53,5.33]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.4,0.72],[5.45,7.89,0.58],[8.25,10.69,0.58],[11.59,14.02,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.94,
    sill: true,
    ledge: 4.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-336-amsterdam",
  name: "Nassaukade 336",
  description: "De gevel aan de waterzijde is circa 5,62 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-53-44_00800/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
