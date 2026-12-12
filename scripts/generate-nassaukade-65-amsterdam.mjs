// Nassaukade 65 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158000",
  origin: [120255.11,487891.43],
  groundHeight: 43.576,
  groundSamplePoints: [[6.532,-2.604],[5.928,-4.167],[7.136,-1.041],[7.511,-2.982]],
  groundNapM: 0.586,
  parts: [
  {
    vertices: [
      [4.065,-5.243,-0.55],
      [-6.514,-0.983,-0.55],
      [-4.012,5.233,-0.55],
      [6.479,1.011,-0.55],
      [5.391,1.449,-0.55],
      [2.776,-4.724,-0.55],
      [6.479,1.011,16.034],
      [5.391,1.449,15.883],
      [5.111,-1.539,17.987],
      [5.111,-1.539,15.955],
      [5.391,1.449,18.009],
      [-6.514,-0.983,17.682],
      [2.776,-4.724,15.777],
      [2.776,-4.724,17.911],
      [4.065,-5.243,15.956],
      [-4.012,5.233,17.777],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [4,7,3],
      [6,3,7],
      [7,10,9],
      [8,9,10],
      [12,1,5],
      [12,13,11],
      [1,12,11],
      [9,8,13],
      [13,12,9],
      [3,6,14],
      [14,0,3],
      [11,2,1],
      [2,11,15],
      [2,15,7],
      [7,4,2],
      [10,7,15],
      [12,5,0],
      [0,14,12],
      [13,8,11],
      [15,11,8],
      [10,15,8],
      [6,7,9],
      [9,12,14],
      [14,6,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.065,-5.244],[6.48,1.009]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.46,0.72],[4.54,6.55,0.58],[7.45,9.45,0.58],[10.35,12.35,0.58],[13.25,15.26,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.9,
    sill: true,
    ledge: 3.98,
    top: {"center":3.35,"width":5.62,"peak":18.29,"eave":15.75,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-65-amsterdam",
  name: "Nassaukade 65",
  description: "De gevel aan de waterzijde is circa 6,7 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01402/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
