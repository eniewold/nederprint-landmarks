// Nassaukade 153 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156215",
  origin: [120047.03,487190.32],
  groundHeight: 43.936,
  groundSamplePoints: [[7.258,1.894],[7.637,0.432],[6.878,3.357],[8.274,2.158]],
  groundNapM: 0.946,
  parts: [
  {
    vertices: [
      [-6.708,1.363,-0.55],
      [5.193,4.477,-0.55],
      [6.71,-1.372,-0.55],
      [-5.185,-4.5,-0.55],
      [-5.371,-3.783,-0.55],
      [6.279,-1.486,-0.55],
      [5.193,4.477,13.598],
      [-6.708,1.363,13.602],
      [6.143,-0.992,16.449],
      [6.143,-0.992,13.868],
      [-5.371,-3.783,13.862],
      [-5.371,-3.783,15.645],
      [-5.185,-4.5,16.15],
      [6.71,-1.372,13.893],
      [6.279,-1.486,13.893],
      [6.279,-1.486,16.798],
    ],
    faces: [
      [5,0,1],
      [1,2,5],
      [5,3,4],
      [0,5,4],
      [0,7,6],
      [6,1,0],
      [10,11,9],
      [8,9,11],
      [10,4,3],
      [10,12,11],
      [12,10,3],
      [1,6,2],
      [13,2,6],
      [14,3,5],
      [14,15,12],
      [3,14,12],
      [2,14,5],
      [14,2,13],
      [9,8,14],
      [15,14,8],
      [7,0,4],
      [4,10,7],
      [11,12,8],
      [15,8,12],
      [14,13,9],
      [7,10,9],
      [6,9,13],
      [6,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.71,-1.37],[5.192,4.481]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.72,0.72],[4.8,6.93,0.58],[7.83,9.95,0.58],[10.85,12.97,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.61,
    sill: true,
    ledge: 4.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-153-amsterdam",
  name: "Nassaukade 153",
  description: "De gevel aan de waterzijde is circa 6,04 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00552/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
