// Bert Haanstrakade 382 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246874",
  origin: [128594.91,485582.15],
  groundHeight: 44.519,
  groundSamplePoints: [[-5.256,-6.006],[-6.314,-5.079],[-4.199,-6.934],[-5.949,-6.796]],
  groundNapM: 1.529,
  parts: [
  {
    vertices: [
      [6.467,3.271,-0.55],
      [-2.25,-6.851,-0.55],
      [-6.481,-3.14,-0.55],
      [-5.616,-2.153,-0.55],
      [2.409,6.832,-0.55],
      [3.138,-0.594,-0.55],
      [-0.903,3.124,-0.55],
      [-0.903,3.124,13.739],
      [-0.903,3.124,12.358],
      [3.138,-0.594,12.323],
      [3.138,-0.594,13.806],
      [-5.616,-2.153,12.451],
      [-6.481,-3.14,12.468],
      [-2.25,-6.851,12.431],
      [2.409,6.832,13.654],
      [6.467,3.271,13.717],
    ],
    faces: [
      [3,1,2],
      [5,6,0],
      [6,4,0],
      [1,3,5],
      [6,5,3],
      [7,8,9],
      [9,10,7],
      [8,6,3],
      [3,11,8],
      [11,3,2],
      [2,12,11],
      [13,2,1],
      [2,13,12],
      [8,4,6],
      [8,7,14],
      [4,8,14],
      [4,14,0],
      [15,0,14],
      [0,15,9],
      [9,5,0],
      [10,9,15],
      [5,9,1],
      [13,1,9],
      [14,7,15],
      [10,15,7],
      [11,12,13],
      [9,8,11],
      [11,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.481,-3.136],[-2.251,-6.847]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.92,0.72],[4.11,5.98,0.65],[6.99,8.87,0.65],[9.88,11.75,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.39,
    sill: false,
    ledge: 3.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "bert-haanstrakade-382-amsterdam",
  name: "Bert Haanstrakade 382",
  description: "De gevel aan de waterzijde is circa 5,63 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00708/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
