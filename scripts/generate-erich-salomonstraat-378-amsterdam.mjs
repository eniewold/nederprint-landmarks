// Erich Salomonstraat 378 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012138502",
  origin: [128497.24,485434.46],
  groundHeight: 45.511,
  groundSamplePoints: [[-5.442,-4.018],[3.283,5.918]],
  groundNapM: 2.521,
  parts: [
  {
    vertices: [
      [1.312,5.85,-0.55],
      [5.636,2.054,-0.55],
      [-1.308,-5.855,-0.55],
      [-5.632,-2.058,-0.55],
      [5.636,2.054,9.438],
      [1.312,5.85,9.556],
      [-1.308,-5.855,9.432],
      [-5.632,-2.058,9.551],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.312,5.853],[-5.632,-2.055]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.96,0.72],[4.15,6.0,0.65],[7.01,8.87,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.51,
    sill: false,
    ledge: 3.48,
  },
];

await canalBuilding(survey, facades, {
  slug: "erich-salomonstraat-378-amsterdam",
  name: "Erich Salomonstraat 378",
  description: "De gevel aan de waterzijde is circa 10,52 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00105/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
