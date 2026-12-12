// Wim Noordhoekkade 646 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244104",
  origin: [129530.01,484506.3],
  groundHeight: 45.508,
  groundSamplePoints: [[6.454,3.786],[5.77,4.949],[7.137,2.622],[7.359,4.317]],
  groundNapM: 2.518,
  parts: [
  {
    vertices: [
      [-3.856,-5.417,-0.55],
      [-6.716,-0.558,-0.55],
      [-5.685,0.049,-0.55],
      [3.924,5.43,-0.55],
      [6.657,0.775,-0.55],
      [-5.558,-0.152,-0.55],
      [-2.696,-4.735,-0.55],
      [-5.558,-0.152,9.011],
      [-5.558,-0.152,3.214],
      [-2.696,-4.735,3.18],
      [-2.696,-4.735,8.928],
      [-3.856,-5.417,3.188],
      [6.657,0.775,9.109],
      [3.924,5.43,9.194],
      [-5.685,0.049,3.216],
      [-6.716,-0.558,3.224],
    ],
    faces: [
      [6,3,4],
      [5,6,0],
      [5,1,2],
      [3,6,5],
      [1,5,0],
      [10,8,9],
      [8,10,7],
      [9,0,6],
      [0,9,11],
      [9,6,4],
      [9,12,10],
      [12,9,4],
      [3,13,12],
      [12,4,3],
      [8,7,13],
      [3,5,8],
      [8,13,3],
      [1,15,14],
      [14,2,1],
      [2,14,8],
      [8,5,2],
      [11,1,0],
      [1,11,15],
      [10,12,13],
      [13,7,10],
      [8,14,15],
      [11,9,8],
      [8,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.656,0.775],[3.923,5.429]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.81,0.72],[4.0,5.72,0.65],[6.73,8.44,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.08,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "wim-noordhoekkade-646-amsterdam",
  name: "Wim Noordhoekkade 646",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02512/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
