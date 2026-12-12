// Oudeschans 8 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181909",
  origin: [122176.32,487241.29],
  groundHeight: 44.999,
  groundSamplePoints: [[5.245,-5.317],[6.301,-4.593],[4.188,-6.041],[5.838,-6.183]],
  groundNapM: 2.009,
  parts: [
  {
    vertices: [
      [2.469,-5.615,-0.55],
      [2.37,-5.666,-0.55],
      [-6.358,2.446,-0.55],
      [-2.713,5.88,-0.55],
      [6.595,-2.77,-0.55],
      [-4.309,4.377,-0.55],
      [4.732,-4.055,-0.55],
      [2.469,-5.615,10.065],
      [4.732,-4.055,14.105],
      [-6.358,2.446,10.05],
      [2.37,-5.666,9.907],
      [-4.309,4.377,14.285],
      [-2.713,5.88,10.85],
      [6.595,-2.77,10.63],
    ],
    faces: [
      [1,2,5],
      [6,3,4],
      [5,6,0],
      [0,1,5],
      [6,5,3],
      [7,0,6],
      [6,8,7],
      [10,2,1],
      [2,10,9],
      [2,9,5],
      [11,5,9],
      [5,11,12],
      [12,3,5],
      [10,1,0],
      [0,7,10],
      [3,12,13],
      [13,4,3],
      [13,6,4],
      [6,13,8],
      [11,7,8],
      [10,11,9],
      [11,10,7],
      [12,11,8],
      [8,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.369,-5.651],[6.594,-2.756]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.12,0.72],[5.2,7.47,0.58],[8.37,10.65,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.29,
    sill: true,
    ledge: 4.64,
    top: {"center":2.56,"width":4.04,"peak":13.95,"eave":11.14,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oudeschans-8-amsterdam",
  name: "Oudeschans 8",
  description: "De gevel aan de waterzijde is circa 5,12 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00516/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
