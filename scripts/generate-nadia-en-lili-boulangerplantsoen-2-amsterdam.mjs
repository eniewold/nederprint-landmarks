// Nadia en Lili Boulangerplantsoen 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248818",
  origin: [120661.99,483282.05],
  groundHeight: 42.563,
  groundSamplePoints: [[2.894,-15.117]],
  groundNapM: -0.427,
  parts: [
  {
    vertices: [
      [5.858,-12.738,-0.55],
      [-5.946,-12.678,-0.55],
      [-5.85,12.72,-0.55],
      [5.938,12.671,-0.55],
      [0.014,12.696,-0.55],
      [-0.09,-12.708,-0.55],
      [5.938,12.671,2.945],
      [0.014,12.696,4.425],
      [-5.946,-12.678,2.84],
      [-0.09,-12.708,4.398],
      [5.858,-12.738,2.913],
      [-5.85,12.72,2.865],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,10],
      [10,0,3],
      [8,2,1],
      [2,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [8,9,7],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.938,12.678],[-5.85,12.726]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.51,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nadia-en-lili-boulangerplantsoen-2-amsterdam",
  name: "Nadia en Lili Boulangerplantsoen 2",
  description: "De gevel aan de waterzijde is circa 11,79 m breed. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-29_07-52-07_00373/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
