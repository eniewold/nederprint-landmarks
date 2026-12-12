// Morellenstraat 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012149104",
  origin: [121920.4,491637.47],
  groundHeight: 44.358,
  groundSamplePoints: [[4.825,-1.327],[5.158,-0.122],[4.493,-2.532],[5.838,-1.606]],
  groundNapM: 1.368,
  parts: [
  {
    vertices: [
      [-2.849,3.397,-0.55],
      [4.19,1.456,-0.55],
      [2.86,-3.364,-0.55],
      [-4.179,-1.423,-0.55],
      [4.19,1.456,7.083],
      [-2.849,3.397,7.052],
      [2.86,-3.364,7.104],
      [-4.179,-1.423,7.073],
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
    line: [[2.859,-3.378],[4.189,1.442]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.25,0.72],[4.44,6.41,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.05,
    sill: false,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "morellenstraat-20-amsterdam",
  name: "Morellenstraat 20",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00338/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
