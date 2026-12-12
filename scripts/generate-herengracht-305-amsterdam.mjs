// Herengracht 305 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171901",
  origin: [120948.73,487041.34],
  groundHeight: 44.401,
  groundSamplePoints: [[-3.08,0.192],[-3.004,1.766],[-3.156,-1.383],[-4.129,0.242]],
  groundNapM: 1.411,
  parts: [
  {
    vertices: [
      [-1.884,-3.008,-0.55],
      [-1.571,2.112,-0.55],
      [-1.652,2.117,-0.55],
      [-1.584,3.211,-0.55],
      [-1.545,3.288,-0.55],
      [2.072,2.882,-0.55],
      [1.302,-3.398,-0.55],
      [-0.266,-3.206,-0.55],
      [0.096,3.104,-0.55],
      [-1.571,2.112,10.433],
      [-1.884,-3.008,10.399],
      [-0.266,-3.206,12.967],
      [1.302,-3.398,11.398],
      [2.072,2.882,10.995],
      [0.096,3.104,12.972],
      [-1.545,3.288,10.369],
      [-1.584,3.211,10.314],
      [-1.652,2.117,10.306],
    ],
    faces: [
      [5,6,7],
      [7,0,1],
      [1,2,3],
      [3,4,8],
      [1,5,7],
      [8,1,3],
      [5,1,8],
      [10,1,0],
      [1,10,9],
      [10,0,7],
      [7,11,10],
      [5,13,6],
      [12,6,13],
      [12,7,6],
      [7,12,11],
      [4,15,8],
      [14,8,15],
      [8,14,13],
      [13,5,8],
      [16,4,3],
      [4,16,15],
      [17,3,2],
      [3,17,16],
      [17,2,1],
      [1,9,17],
      [9,14,15],
      [9,16,17],
      [9,10,11],
      [16,9,15],
      [14,9,11],
      [12,13,11],
      [14,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.58,3.276],[-1.884,-3.023]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.07,0.72],[5.15,7.37,0.58],[8.27,10.49,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.13,
    sill: true,
    ledge: 4.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-305-amsterdam",
  name: "Herengracht 305",
  description: "De gevel aan de waterzijde is circa 6,31 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01963/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
