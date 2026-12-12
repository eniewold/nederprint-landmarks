// Mauritskade 19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012097151",
  origin: [122695.0,485992.15],
  groundHeight: 43.75,
  groundSamplePoints: [[-0.803,7.264],[-4.413,6.866],[2.806,7.662],[-0.919,8.307]],
  groundNapM: 0.76,
  parts: [
  {
    vertices: [
      [-7.877,5.125,-0.55],
      [6.56,6.717,-0.55],
      [7.864,-5.135,-0.55],
      [-6.574,-6.722,-0.55],
      [6.56,6.717,15.515],
      [-7.877,5.125,15.513],
      [7.864,-5.135,15.638],
      [-6.574,-6.722,15.637],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.563,6.718],[-7.874,5.126]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.81,3.21,0.72],[4.4,6.32,0.65],[7.33,9.26,0.65],[10.27,12.19,0.65],[13.2,15.12,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.48,
    sill: false,
    ledge: 3.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "mauritskade-19-amsterdam",
  name: "Mauritskade 19",
  description: "De gevel aan de waterzijde is circa 14,52 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-20_10-43-25_01977/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
