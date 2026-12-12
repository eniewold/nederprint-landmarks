// Prinsengracht 294 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173893",
  origin: [120617.3,487059.28],
  groundHeight: 44.635,
  groundSamplePoints: [[5.739,2.58],[5.805,3.696],[5.673,1.465],[6.787,2.518]],
  groundNapM: 1.645,
  parts: [
  {
    vertices: [
      [3.865,0.197,-0.55],
      [3.843,-0.264,-0.55],
      [3.43,-0.965,-0.55],
      [1.851,-1.773,-0.55],
      [-3.201,-4.428,-0.55],
      [-5.367,-0.366,-0.55],
      [4.525,4.907,-0.55],
      [4.26,0.444,-0.55],
      [-5.367,-0.366,15.02],
      [-3.201,-4.428,15.046],
      [1.851,-1.773,15.056],
      [3.843,-0.264,15.059],
      [3.865,0.197,15.057],
      [3.43,-0.965,15.06],
      [4.525,4.907,15.041],
      [4.26,0.444,15.058],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [0,6,7],
      [0,2,3],
      [6,0,5],
      [0,3,5],
      [8,5,4],
      [4,9,8],
      [9,4,3],
      [3,10,9],
      [0,12,1],
      [11,1,12],
      [1,11,2],
      [13,2,11],
      [5,8,6],
      [14,6,8],
      [12,0,7],
      [7,15,12],
      [6,14,7],
      [15,7,14],
      [10,3,2],
      [2,13,10],
      [8,9,10],
      [15,14,12],
      [13,11,12],
      [8,10,12],
      [8,12,14],
      [13,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.203,-4.443],[4.259,0.429]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.14,0.72],[5.22,7.67,0.58],[8.57,11.02,0.58],[11.92,14.37,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.01,
    sill: true,
    ledge: 4.66,
  },
  {
    line: [[4.259,0.429],[4.524,4.892]],
    margin: 0.36,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.14,0.58],[5.22,7.67,0.58],[8.57,11.02,0.58],[11.92,14.36,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-294-amsterdam",
  name: "Prinsengracht 294",
  description: "De gevel aan de waterzijde is circa 8,91 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02308/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
