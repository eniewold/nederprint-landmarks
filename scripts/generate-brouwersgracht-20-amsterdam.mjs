// Brouwersgracht 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179425",
  origin: [121367.39,488036.57],
  groundHeight: 43.563,
  groundSamplePoints: [[-2.505,-4.375],[-1.338,-4.828],[-3.672,-3.921],[-2.885,-5.353]],
  groundNapM: 0.573,
  parts: [
  {
    vertices: [
      [-0.294,4.054,-0.55],
      [4.322,2.176,-0.55],
      [0.318,-4.028,-0.55],
      [-4.35,-2.215,-0.55],
      [0.677,3.659,-0.55],
      [1.833,3.189,-0.55],
      [-1.955,-3.145,-0.55],
      [-1.814,1.706,-0.55],
      [0.318,-4.028,5.624],
      [4.322,2.176,5.422],
      [-1.814,1.706,6.064],
      [-4.35,-2.215,5.738],
      [1.833,3.189,9.31],
      [-1.955,-3.145,9.142],
      [-0.294,4.054,7.664],
      [-1.814,1.706,7.657],
      [0.677,3.659,7.652],
      [0.02,2.523,7.648],
    ],
    faces: [
      [2,5,1],
      [7,2,6],
      [6,3,7],
      [7,0,4],
      [2,7,5],
      [5,7,4],
      [1,9,2],
      [8,2,9],
      [11,7,3],
      [7,11,10],
      [5,12,9],
      [9,1,5],
      [11,3,6],
      [6,13,11],
      [10,0,7],
      [10,15,14],
      [0,10,14],
      [8,6,2],
      [6,8,13],
      [4,16,5],
      [12,5,16],
      [15,10,17],
      [0,14,16],
      [16,4,0],
      [8,9,13],
      [12,13,9],
      [15,17,14],
      [16,14,17],
      [17,12,16],
      [13,10,11],
      [12,17,13],
      [10,13,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.351,-2.21],[0.318,-4.022]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.4,0.72],[4.48,5.84,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 6.48,
    sill: true,
    ledge: 3.92,
    top: {"center":2.5,"width":3.93,"peak":11.83,"eave":6.33,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "brouwersgracht-20-amsterdam",
  name: "Brouwersgracht 20",
  description: "De gevel aan de waterzijde is circa 5,01 m breed met halsgevel. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01247/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
