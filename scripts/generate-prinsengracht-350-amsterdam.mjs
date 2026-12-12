// Prinsengracht 350 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173834",
  origin: [120600.74,486814.34],
  groundHeight: 43.464,
  groundSamplePoints: [[7.56,3.036],[7.415,1.761],[7.706,4.312],[8.603,2.917]],
  groundNapM: 0.474,
  parts: [
  {
    vertices: [
      [-5.105,-5.313,-0.55],
      [-7.047,-1.272,-0.55],
      [6.51,5.725,-0.55],
      [5.928,0.622,-0.55],
      [-3.886,-4.656,-0.55],
      [-6.05,-0.757,-0.55],
      [-6.05,-0.757,11.023],
      [-7.047,-1.272,11.13],
      [6.51,5.725,13.875],
      [-6.05,-0.757,13.937],
      [5.928,0.622,13.934],
      [-3.886,-4.656,10.742],
      [-3.886,-4.656,13.985],
      [-5.105,-5.313,10.873],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [1,7,6],
      [6,5,1],
      [6,9,8],
      [2,5,6],
      [6,8,2],
      [2,8,3],
      [10,3,8],
      [12,6,11],
      [6,12,9],
      [11,4,3],
      [11,10,12],
      [10,11,3],
      [13,1,0],
      [1,13,7],
      [11,0,4],
      [0,11,13],
      [8,9,10],
      [12,10,9],
      [6,7,11],
      [13,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.928,0.638],[6.51,5.741]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.28,0.72],[4.47,6.71,0.65],[7.72,9.96,0.65],[10.97,13.21,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.85,
    sill: false,
    ledge: 3.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-350-amsterdam",
  name: "Prinsengracht 350",
  description: "De gevel aan de waterzijde is circa 5,14 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02355/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
