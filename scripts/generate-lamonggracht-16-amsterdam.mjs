// Lamonggracht 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012140381",
  origin: [123673.87,487974.37],
  groundHeight: 43.448,
  groundSamplePoints: [[6.085,-1.821],[6.397,-0.762],[5.773,-2.88],[7.092,-2.118]],
  groundNapM: 0.458,
  parts: [
  {
    vertices: [
      [-4.175,3.537,-0.55],
      [5.441,0.749,-0.55],
      [4.168,-3.572,-0.55],
      [-5.133,-0.875,-0.55],
      [-4.151,3.442,-0.55],
      [1.258,1.961,-0.55],
      [-0.017,-2.359,-0.55],
      [4.168,-3.572,12.327],
      [5.441,0.749,12.371],
      [-0.017,-2.359,15.248],
      [-0.017,-2.359,12.42],
      [1.258,1.961,12.464],
      [1.258,1.961,15.225],
      [-5.133,-0.875,15.106],
      [-4.175,3.537,15.074],
      [-4.151,3.442,15.075],
    ],
    faces: [
      [5,1,2],
      [5,6,3],
      [4,0,5],
      [6,5,2],
      [3,4,5],
      [1,8,7],
      [7,2,1],
      [11,12,9],
      [9,10,11],
      [7,6,2],
      [6,7,10],
      [10,3,6],
      [10,9,13],
      [3,10,13],
      [5,11,8],
      [8,1,5],
      [0,14,11],
      [11,5,0],
      [12,11,14],
      [14,0,4],
      [4,15,14],
      [15,4,3],
      [3,13,15],
      [10,7,11],
      [8,11,7],
      [12,14,15],
      [13,9,12],
      [12,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.166,-3.558],[5.414,0.679]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.89,0.72],[4.08,5.94,0.65],[6.95,8.8,0.65],[9.81,11.67,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.31,
    sill: false,
    ledge: 3.41,
  },
];

await canalBuilding(survey, facades, {
  slug: "lamonggracht-16-amsterdam",
  name: "Lamonggracht 16",
  description: "De gevel aan de waterzijde is circa 4,42 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02523/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
