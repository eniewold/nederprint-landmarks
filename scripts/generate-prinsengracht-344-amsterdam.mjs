// Prinsengracht 344 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173836",
  origin: [120600.78,486832.85],
  groundHeight: 43.556,
  groundSamplePoints: [[8.561,3.373],[8.62,4.572],[8.503,2.174],[9.61,3.322]],
  groundNapM: 0.566,
  parts: [
  {
    vertices: [
      [-8.186,-1.698,-0.55],
      [6.359,5.862,-0.55],
      [7.331,5.823,-0.55],
      [7.097,1.025,-0.55],
      [-6.0,-5.902,-0.55],
      [1.728,3.456,-0.55],
      [4.311,-0.448,-0.55],
      [-7.195,-3.604,-0.55],
      [7.331,5.823,11.021],
      [6.359,5.862,11.033],
      [7.097,1.025,11.128],
      [-7.195,-3.604,10.818],
      [-6.0,-5.902,8.535],
      [1.728,3.456,8.7],
      [1.728,3.456,11.147],
      [2.972,1.575,10.751],
      [2.972,1.575,11.171],
      [-8.186,-1.698,8.849],
      [4.311,-0.448,8.626],
      [4.311,-0.448,11.197],
    ],
    faces: [
      [3,5,1],
      [1,2,3],
      [6,4,7],
      [5,7,0],
      [5,3,6],
      [5,6,7],
      [1,9,8],
      [8,2,1],
      [2,8,3],
      [10,3,8],
      [12,7,4],
      [7,12,11],
      [13,14,9],
      [1,5,13],
      [13,9,1],
      [14,13,15],
      [15,16,14],
      [17,0,7],
      [7,11,17],
      [0,17,13],
      [13,5,0],
      [19,15,18],
      [15,19,16],
      [12,4,6],
      [6,18,12],
      [18,6,3],
      [18,10,19],
      [10,18,3],
      [11,15,13],
      [13,17,11],
      [15,11,12],
      [12,18,15],
      [14,16,9],
      [8,9,10],
      [19,10,16],
      [16,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.096,1.041],[7.33,5.837]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.02,0.72],[5.1,7.28,0.58],[8.18,10.37,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.01,
    sill: true,
    ledge: 4.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-344-amsterdam",
  name: "Prinsengracht 344",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02351/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
