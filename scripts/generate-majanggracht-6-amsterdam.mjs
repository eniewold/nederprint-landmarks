// Majanggracht 6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012106570",
  origin: [123852.32,487947.42],
  groundHeight: 43.602,
  groundSamplePoints: [[6.706,-1.897],[6.39,-2.976],[7.021,-0.818],[7.713,-2.192]],
  groundNapM: 0.612,
  parts: [
  {
    vertices: [
      [-5.543,-0.798,-0.55],
      [-4.479,3.571,-0.55],
      [6.042,0.624,-0.55],
      [4.78,-3.689,-0.55],
      [4.319,1.107,-0.55],
      [2.569,-3.07,-0.55],
      [2.569,-3.07,12.633],
      [4.78,-3.689,12.818],
      [-5.543,-0.798,15.797],
      [2.569,-3.07,15.337],
      [6.042,0.624,13.226],
      [4.319,1.107,13.082],
      [4.319,1.107,15.318],
      [-4.479,3.571,15.817],
    ],
    faces: [
      [4,2,3],
      [1,5,0],
      [5,1,4],
      [5,4,3],
      [6,5,3],
      [3,7,6],
      [6,0,5],
      [6,9,8],
      [0,6,8],
      [4,11,2],
      [10,2,11],
      [2,10,7],
      [7,3,2],
      [11,12,9],
      [9,6,11],
      [1,13,11],
      [11,4,1],
      [12,11,13],
      [8,1,0],
      [1,8,13],
      [7,10,11],
      [11,6,7],
      [9,12,13],
      [13,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.779,-3.675],[6.041,0.639]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.03,0.72],[4.22,6.21,0.65],[7.22,9.21,0.65],[10.22,12.2,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.84,
    sill: false,
    ledge: 3.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "majanggracht-6-amsterdam",
  name: "Majanggracht 6",
  description: "De gevel aan de waterzijde is circa 4,49 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02658/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
