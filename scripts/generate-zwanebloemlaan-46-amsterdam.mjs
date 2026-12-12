// Zwanebloemlaan 46 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012148421",
  origin: [128017.44,485408.39],
  groundHeight: 43.924,
  groundSamplePoints: [[4.519,5.139],[3.561,5.981],[5.477,4.298],[5.212,5.928]],
  groundNapM: 0.934,
  parts: [
  {
    vertices: [
      [1.713,5.805,-0.55],
      [5.544,2.439,-0.55],
      [-1.709,-5.811,-0.55],
      [-5.542,-2.446,-0.55],
      [5.544,2.439,11.583],
      [1.713,5.805,11.725],
      [-1.709,-5.811,11.418],
      [-5.542,-2.446,11.56],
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
    line: [[5.543,2.442],[1.712,5.809]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.71,0.72],[3.9,5.57,0.65],[6.58,8.25,0.65],[9.26,10.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.57,
    sill: false,
    ledge: 3.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-46-amsterdam",
  name: "Zwanebloemlaan 46",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00850/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
