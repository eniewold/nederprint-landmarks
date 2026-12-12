// Prinsengracht 551 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168874",
  origin: [120656.39,486848.74],
  groundHeight: 43.384,
  groundSamplePoints: [[-4.587,0.291],[-4.525,1.379],[-4.649,-0.797],[-5.635,0.351]],
  groundNapM: 0.394,
  parts: [
  {
    vertices: [
      [-3.362,-1.977,-0.55],
      [-3.115,2.375,-0.55],
      [3.383,1.945,-0.55],
      [3.112,-2.404,-0.55],
      [-3.115,2.375,9.034],
      [-3.362,-1.977,8.304],
      [3.383,1.945,9.126],
      [3.112,-2.404,8.396],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.115,2.39],[-3.363,-1.962]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.51,0.72],[5.59,7.79,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 8.43,
    sill: true,
    ledge: 5.03,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-551-amsterdam",
  name: "Prinsengracht 551",
  description: "De gevel aan de waterzijde is circa 4,36 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02254/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
