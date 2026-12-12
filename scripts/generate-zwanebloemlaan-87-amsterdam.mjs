// Zwanebloemlaan 87 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158772",
  origin: [128337.41,485169.63],
  groundHeight: 43.353,
  groundSamplePoints: [[5.689,6.486],[4.503,7.527],[6.875,5.445],[6.382,7.275]],
  groundNapM: 0.363,
  parts: [
  {
    vertices: [
      [4.793,0.651,-0.55],
      [-2.411,-7.552,-0.55],
      [-7.188,-3.376,-0.55],
      [1.173,6.106,-0.55],
      [2.427,7.55,-0.55],
      [7.172,3.386,-0.55],
      [-2.652,-7.341,-0.55],
      [-6.054,-2.091,-0.55],
      [7.172,3.386,9.871],
      [2.427,7.55,9.859],
      [1.173,6.106,9.848],
      [-6.054,-2.091,6.626],
      [-6.054,-2.091,9.784],
      [4.793,0.651,9.85],
      [-7.188,-3.376,6.468],
      [-2.652,-7.341,6.543],
      [-2.411,-7.552,9.786],
      [-2.556,-7.236,6.557],
      [-2.556,-7.236,9.786],
      [-2.652,-7.341,9.785],
    ],
    faces: [
      [6,2,7],
      [3,4,5],
      [6,0,1],
      [0,6,7],
      [0,3,5],
      [3,0,7],
      [4,9,5],
      [8,5,9],
      [10,4,3],
      [4,10,9],
      [11,3,7],
      [11,12,10],
      [3,11,10],
      [5,8,13],
      [13,0,5],
      [14,2,6],
      [6,15,14],
      [0,13,16],
      [16,1,0],
      [18,11,17],
      [11,18,12],
      [14,7,2],
      [7,14,11],
      [19,17,15],
      [17,19,18],
      [15,6,1],
      [15,16,19],
      [16,15,1],
      [11,14,17],
      [15,17,14],
      [10,12,13],
      [8,9,10],
      [16,13,18],
      [18,19,16],
      [8,10,13],
      [18,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.171,3.389],[2.426,7.554]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.06,0.72],[4.25,6.21,0.65],[7.22,9.18,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.82,
    sill: false,
    ledge: 3.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-87-amsterdam",
  name: "Zwanebloemlaan 87",
  description: "De gevel aan de waterzijde is circa 6,31 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000096/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
