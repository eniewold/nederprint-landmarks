// Prinsengracht 1075 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182946",
  origin: [121785.13,486180.7],
  groundHeight: 43.614,
  groundSamplePoints: [[1.348,-9.989],[4.367,-9.063],[3.166,-10.53],[1.656,-10.992]],
  groundNapM: 0.624,
  parts: [
  {
    vertices: [
      [-0.557,-9.161,-0.55],
      [-5.438,7.458,-0.55],
      [0.508,9.148,-0.55],
      [5.482,-7.309,-0.55],
      [2.441,-8.241,-0.55],
      [-2.469,8.302,-0.55],
      [2.441,-8.241,16.857],
      [5.482,-7.309,12.284],
      [0.508,9.148,12.506],
      [-2.469,8.302,16.957],
      [-5.438,7.458,12.278],
      [-0.557,-9.161,12.104],
    ],
    faces: [
      [2,3,4],
      [4,0,1],
      [4,5,2],
      [5,4,1],
      [7,4,3],
      [4,7,6],
      [5,9,8],
      [8,2,5],
      [11,1,0],
      [1,11,10],
      [11,0,4],
      [4,6,11],
      [1,10,5],
      [9,5,10],
      [2,8,7],
      [7,3,2],
      [6,10,11],
      [10,6,9],
      [9,6,7],
      [7,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.557,-9.161],[5.481,-7.309]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.53,0.72],[4.61,6.59,0.58],[7.49,9.48,0.58],[10.38,12.36,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.0,
    sill: true,
    ledge: 4.05,
    top: {"center":3.16,"width":5.24,"peak":16.44,"eave":12.85,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-1075-amsterdam",
  name: "Prinsengracht 1075",
  description: "De gevel aan de waterzijde is circa 6,32 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01465/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
