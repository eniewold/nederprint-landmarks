// Marinierskade 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181492",
  origin: [123325.14,487508.93],
  groundHeight: 44.281,
  groundSamplePoints: [[1.761,6.676],[3.78,6.147],[-0.259,7.206],[2.027,7.692]],
  groundNapM: 1.291,
  parts: [
  {
    vertices: [
      [2.627,-6.351,-0.55],
      [-5.45,-4.232,-0.55],
      [-2.621,6.44,-0.55],
      [-2.282,6.349,-0.55],
      [-2.309,6.243,-0.55],
      [2.519,4.977,-0.55],
      [2.546,5.083,-0.55],
      [5.457,4.32,-0.55],
      [-5.45,-4.232,14.151],
      [2.627,-6.351,14.109],
      [2.546,5.083,14.109],
      [2.519,4.977,14.109],
      [5.457,4.32,14.094],
      [-2.309,6.243,14.134],
      [-2.282,6.349,14.134],
      [-2.621,6.44,14.136],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [5,1,4],
      [5,7,0],
      [1,5,0],
      [9,1,0],
      [1,9,8],
      [10,6,5],
      [5,11,10],
      [6,10,12],
      [12,7,6],
      [7,12,0],
      [9,0,12],
      [4,13,11],
      [11,5,4],
      [14,13,3],
      [4,3,13],
      [2,15,14],
      [14,3,2],
      [15,2,1],
      [1,8,15],
      [13,14,15],
      [12,10,11],
      [8,9,11],
      [13,15,8],
      [12,11,9],
      [11,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.457,4.311],[-2.621,6.43]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.65,0.72],[3.84,5.48,0.65],[6.49,8.13,0.65],[9.14,10.77,0.65],[11.78,13.42,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.06,
    sill: false,
    ledge: 3.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "marinierskade-1-amsterdam",
  name: "Marinierskade 1",
  description: "De gevel aan de waterzijde is circa 8,35 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01758/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
