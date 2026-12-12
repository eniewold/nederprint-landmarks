// IJburglaan 848 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012124949",
  origin: [128312.59,485277.72],
  groundHeight: 45.563,
  groundSamplePoints: [[-5.202,-5.914],[-4.188,-6.804],[-6.215,-5.023],[-5.895,-6.702]],
  groundNapM: 2.573,
  parts: [
  {
    vertices: [
      [2.282,6.685,-0.55],
      [6.334,3.125,-0.55],
      [-2.284,-6.683,-0.55],
      [-6.336,-3.123,-0.55],
      [-3.889,-0.337,-0.55],
      [0.765,-3.215,-0.55],
      [2.282,6.685,11.989],
      [-3.889,-0.337,6.444],
      [-3.889,-0.337,11.88],
      [0.765,-3.215,6.476],
      [0.765,-3.215,11.947],
      [6.334,3.125,12.047],
      [-6.336,-3.123,6.417],
      [-2.284,-6.683,6.442],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [0,6,1],
      [11,1,6],
      [1,11,9],
      [9,5,1],
      [10,9,11],
      [12,4,3],
      [4,12,7],
      [12,3,2],
      [2,13,12],
      [5,9,13],
      [13,2,5],
      [6,8,10],
      [10,11,6],
      [7,12,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.337,-3.119],[-2.284,-6.68]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.92,0.72],[4.11,5.75,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.39,
    sill: false,
    ledge: 3.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-848-amsterdam",
  name: "IJburglaan 848",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000477/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
