// Prinsengracht 335 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173671",
  origin: [120686.63,487304.55],
  groundHeight: 43.997,
  groundSamplePoints: [[-6.469,0.369],[-6.509,-0.561],[-6.429,1.298],[-7.518,0.414]],
  groundNapM: 1.007,
  parts: [
  {
    vertices: [
      [4.999,-2.148,-0.55],
      [-5.199,-1.535,-0.55],
      [-5.038,2.185,-0.55],
      [5.223,1.568,-0.55],
      [5.105,-0.393,-0.55],
      [-5.127,0.124,-0.55],
      [-5.127,0.124,12.786],
      [-5.199,-1.535,10.055],
      [-5.038,2.185,9.596],
      [5.223,1.568,9.819],
      [5.105,-0.393,12.859],
      [4.999,-2.148,9.967],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [2,8,3],
      [9,3,8],
      [3,9,4],
      [10,4,9],
      [11,1,0],
      [1,11,7],
      [4,10,11],
      [11,0,4],
      [8,6,10],
      [10,9,8],
      [11,10,6],
      [6,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.04,2.17],[-5.2,-1.549]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.95,0.72],[5.03,7.17,0.58],[8.07,10.21,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.85,
    sill: true,
    ledge: 4.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-335-amsterdam",
  name: "Prinsengracht 335",
  description: "De gevel aan de waterzijde is circa 3,72 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02865/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
