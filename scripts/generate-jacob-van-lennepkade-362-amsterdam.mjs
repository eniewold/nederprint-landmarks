// Jacob van Lennepkade 362 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159695",
  origin: [119135.34,486211.26],
  groundHeight: 43.814,
  groundSamplePoints: [[2.823,-7.358],[4.053,-6.886],[1.593,-7.83],[3.199,-8.338]],
  groundNapM: 0.824,
  parts: [
  {
    vertices: [
      [-4.803,5.147,-0.55],
      [0.116,7.039,-0.55],
      [4.801,-5.165,-0.55],
      [-0.12,-7.052,-0.55],
      [0.116,7.039,13.962],
      [-4.803,5.147,13.965],
      [4.801,-5.165,14.475],
      [-0.12,-7.052,14.477],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-0.121,-7.041],[4.8,-5.154]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.72,0.72],[3.91,5.62,0.65],[6.63,8.34,0.65],[9.35,11.06,0.65],[12.07,13.79,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.43,
    sill: false,
    ledge: 3.24,
    top: {"center":2.64,"width":4.19,"peak":16.83,"eave":14.28,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-362-amsterdam",
  name: "Jacob van Lennepkade 362",
  description: "De gevel aan de waterzijde is circa 5,27 m breed met tuitgevel. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-29-06_00419/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
