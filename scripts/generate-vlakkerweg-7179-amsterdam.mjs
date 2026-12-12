// Vlakkerweg 71–79 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012129831",
  origin: [121835.85,490856.95],
  groundHeight: 44.708,
  groundSamplePoints: [[4.477,5.714],[7.328,3.485],[5.123,6.542],[7.974,4.312]],
  groundNapM: 1.718,
  parts: [
  {
    vertices: [
      [-8.834,0.443,-0.55],
      [-2.06,9.105,-0.55],
      [9.345,0.186,-0.55],
      [2.562,-8.486,-0.55],
      [-0.651,-5.955,-0.55],
      [-1.726,-7.296,-0.55],
      [-6.76,-3.358,-0.55],
      [-5.686,-2.018,-0.55],
      [-2.06,9.105,8.378],
      [-8.834,0.443,8.392],
      [-5.686,-2.018,8.392],
      [-6.76,-3.358,8.394],
      [-1.726,-7.296,8.396],
      [9.345,0.186,8.38],
      [-0.651,-5.955,8.393],
      [2.562,-8.486,8.394],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [7,5,6],
      [1,7,0],
      [5,7,4],
      [1,4,7],
      [8,1,0],
      [0,9,8],
      [7,9,0],
      [9,7,10],
      [10,7,6],
      [6,11,10],
      [11,6,5],
      [5,12,11],
      [1,8,2],
      [13,2,8],
      [14,4,3],
      [3,15,14],
      [2,13,3],
      [15,3,13],
      [4,14,5],
      [12,5,14],
      [10,11,12],
      [8,9,10],
      [15,13,14],
      [10,12,14],
      [8,14,13],
      [8,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.347,0.192],[-2.057,9.11]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.81,2.85,0.72],[3.94,5.4,0.65],[6.51,7.98,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.34,
    sill: false,
    ledge: 3.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "vlakkerweg-7179-amsterdam",
  name: "Vlakkerweg 71–79",
  description: "De gevel aan de waterzijde is circa 14,48 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_00744/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
