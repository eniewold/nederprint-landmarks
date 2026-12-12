// Morellenstraat 19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012155254",
  origin: [121919.08,491632.65],
  groundHeight: 44.338,
  groundSamplePoints: [[4.816,-1.327],[4.484,-2.532],[5.148,-0.122],[5.828,-1.606]],
  groundNapM: 1.348,
  parts: [
  {
    vertices: [
      [-2.859,3.397,-0.55],
      [4.18,1.456,-0.55],
      [2.85,-3.363,-0.55],
      [-4.188,-1.423,-0.55],
      [4.18,1.456,7.107],
      [-2.859,3.397,7.077],
      [2.85,-3.363,7.117],
      [-4.188,-1.423,7.087],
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
    line: [[2.85,-3.378],[4.179,1.442]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.26,0.72],[4.45,6.43,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.07,
    sill: false,
    ledge: 3.78,
  },
];

await canalBuilding(survey, facades, {
  slug: "morellenstraat-19-amsterdam",
  name: "Morellenstraat 19",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00339/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
