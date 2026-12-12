// Nieuwe Prinsengracht 86 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180942",
  origin: [122442.79,486310.84],
  groundHeight: 43.825,
  groundSamplePoints: [[-2.4,8.17],[-1.2,8.523],[-3.601,7.818],[-2.696,9.178]],
  groundNapM: 0.835,
  parts: [
  {
    vertices: [
      [-4.424,6.173,-0.55],
      [0.376,7.582,-0.55],
      [4.412,-6.166,-0.55],
      [-0.389,-7.575,-0.55],
      [0.376,7.582,16.322],
      [-4.424,6.173,16.412],
      [4.412,-6.166,16.183],
      [-0.389,-7.575,16.272],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.38,7.58],[-4.42,6.17]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.56,0.72],[4.64,6.72,0.58],[7.62,9.7,0.58],[10.6,12.68,0.58],[13.58,15.66,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.3,
    sill: true,
    ledge: 4.08,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-86-amsterdam",
  name: "Nieuwe Prinsengracht 86",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02517/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
