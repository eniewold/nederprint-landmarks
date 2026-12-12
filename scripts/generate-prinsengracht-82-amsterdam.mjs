// Prinsengracht 82 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169445",
  origin: [120816.77,487849.31],
  groundHeight: 43.448,
  groundSamplePoints: [[4.259,-2.42],[3.682,-3.437],[4.837,-1.403],[5.172,-2.938]],
  groundNapM: 0.458,
  parts: [
  {
    vertices: [
      [-5.617,0.509,-0.55],
      [-2.206,1.67,-0.55],
      [-0.664,3.816,-0.55],
      [4.243,0.289,-0.55],
      [1.932,-3.78,-0.55],
      [-4.329,0.948,-0.55],
      [-3.967,-0.428,-0.55],
      [-3.322,0.164,16.05],
      [-3.322,0.164,13.895],
      [-3.967,-0.428,13.897],
      [-3.967,-0.428,16.058],
      [-4.329,0.948,16.034],
      [-4.329,0.948,13.525],
      [-0.664,3.816,15.998],
      [-2.206,1.67,16.029],
      [4.243,0.289,16.074],
      [1.932,-3.78,16.134],
      [-5.617,0.509,13.367],
    ],
    faces: [
      [1,2,3],
      [1,4,6],
      [6,0,5],
      [4,1,3],
      [1,6,5],
      [9,10,7],
      [7,8,9],
      [11,12,8],
      [8,7,11],
      [13,2,1],
      [1,14,13],
      [2,13,3],
      [15,3,13],
      [3,15,4],
      [16,4,15],
      [9,6,4],
      [9,16,10],
      [16,9,4],
      [17,0,6],
      [6,9,17],
      [12,11,14],
      [1,5,12],
      [12,14,1],
      [0,17,5],
      [12,5,17],
      [15,13,14],
      [10,16,7],
      [14,11,7],
      [7,16,14],
      [15,14,16],
      [9,8,12],
      [12,17,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.93,-3.787],[4.241,0.281]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.68,0.72],[5.2,7.91,0.58],[8.81,11.52,0.58],[12.42,15.12,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.04,
    sill: true,
    ledge: 4.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-82-amsterdam",
  name: "Prinsengracht 82",
  description: "De gevel aan de waterzijde is circa 4,68 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01907/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
