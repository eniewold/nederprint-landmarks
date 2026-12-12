// Kattenburgergracht 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180988",
  origin: [122964.74,487085.29],
  groundHeight: 45.012,
  groundSamplePoints: [[-3.763,-6.489],[-5.119,-5.691],[-2.408,-7.287],[-4.296,-7.394]],
  groundNapM: 2.022,
  parts: [
  {
    vertices: [
      [-0.366,-6.912,-0.55],
      [-5.789,-3.72,-0.55],
      [0.164,6.941,-0.55],
      [5.881,3.54,-0.55],
      [2.622,5.479,-0.55],
      [-3.358,-5.15,-0.55],
      [2.622,5.479,16.437],
      [0.164,6.941,11.396],
      [5.881,3.54,10.408],
      [-5.789,-3.72,11.215],
      [-3.358,-5.15,16.187],
      [-0.366,-6.912,10.667],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [3,8,0],
      [11,0,8],
      [9,2,1],
      [2,9,7],
      [11,5,0],
      [5,11,10],
      [6,9,10],
      [9,6,7],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.79,-3.73],[-0.367,-6.922]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.85,0.72],[4.04,5.85,0.65],[6.86,8.66,0.65],[9.67,11.48,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.12,
    sill: false,
    ledge: 3.37,
    top: {"center":3.15,"width":5.21,"peak":16.12,"eave":11.97,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "kattenburgergracht-9-amsterdam",
  name: "Kattenburgergracht 9",
  description: "De gevel aan de waterzijde is circa 6,29 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01608/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
