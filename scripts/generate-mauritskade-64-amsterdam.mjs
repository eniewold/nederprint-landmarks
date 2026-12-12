// Mauritskade 64 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012194063",
  origin: [123364.38,486283.0],
  groundHeight: 43.31,
  groundSamplePoints: [[-2.645,3.232],[-1.872,3.868],[-3.418,2.595],[-1.977,2.421]],
  groundNapM: 0.32,
  parts: [
  {
    vertices: [
      [0.424,2.652,-0.55],
      [2.659,-0.115,-0.55],
      [-0.434,-2.661,-0.55],
      [-2.669,0.105,-0.55],
      [-0.434,-2.661,3.074],
      [2.659,-0.115,3.078],
      [-2.669,0.105,3.102],
      [0.424,2.652,3.106],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,2,1],
      [1,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,0],
      [7,0,6],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.427,2.652],[-2.665,0.106]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.42,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "mauritskade-64-amsterdam",
  name: "Mauritskade 64",
  description: "De gevel aan de waterzijde is circa 4,01 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00820/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
