// Morellenstraat 21 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012134800",
  origin: [121921.73,491642.29],
  groundHeight: 44.303,
  groundSamplePoints: [[4.825,-1.327],[4.493,-2.532],[5.157,-0.122],[5.837,-1.606]],
  groundNapM: 1.313,
  parts: [
  {
    vertices: [
      [-2.849,3.397,-0.55],
      [4.188,1.457,-0.55],
      [2.86,-3.364,-0.55],
      [-4.179,-1.423,-0.55],
      [4.188,1.457,7.157],
      [-2.849,3.397,7.129],
      [2.86,-3.364,7.143],
      [-4.179,-1.423,7.115],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.859,-3.378],[4.188,1.442]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.28,0.72],[4.47,6.46,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.1,
    sill: false,
    ledge: 3.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "morellenstraat-21-amsterdam",
  name: "Morellenstraat 21",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-02_12-37-27_00337/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
