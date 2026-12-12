// Leliegracht 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176425",
  origin: [120928.0,487559.95],
  groundHeight: 43.741,
  groundSamplePoints: [[3.814,6.638],[2.594,7.356],[4.346,7.543],[5.567,6.825]],
  groundNapM: 0.751,
  parts: [
  {
    vertices: [
      [-0.685,-6.903,-0.55],
      [-5.565,-4.033,-0.55],
      [0.69,6.917,-0.55],
      [5.571,4.046,-0.55],
      [3.151,5.47,-0.55],
      [-3.18,-5.435,-0.55],
      [5.571,4.046,11.785],
      [3.151,5.47,15.846],
      [-5.565,-4.033,12.046],
      [-3.18,-5.435,15.843],
      [-0.685,-6.903,11.653],
      [0.69,6.917,11.925],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,10],
      [10,0,3],
      [11,2,1],
      [1,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [7,11,8],
      [8,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.57,4.039],[0.689,6.91]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.4,0.72],[4.48,6.37,0.58],[7.27,9.17,0.58],[10.07,11.96,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.6,
    sill: true,
    ledge: 3.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "leliegracht-13-amsterdam",
  name: "Leliegracht 13",
  description: "De gevel aan de waterzijde is circa 5,66 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01520/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
