// Admiralengracht 138 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012123141",
  origin: [118930.51,486971.19],
  groundHeight: 43.579,
  groundSamplePoints: [[-6.316,-1.139],[-6.03,-2.738],[-6.601,0.461],[-7.35,-1.323]],
  groundNapM: 0.589,
  parts: [
  {
    vertices: [
      [-5.558,2.291,-0.55],
      [4.412,4.095,-0.55],
      [5.571,-2.302,-0.55],
      [-4.416,-4.109,-0.55],
      [0.176,3.329,-0.55],
      [1.4,-3.056,-0.55],
      [4.412,4.095,12.485],
      [0.176,3.329,12.64],
      [1.4,-3.056,14.713],
      [1.4,-3.056,12.632],
      [0.176,3.329,14.706],
      [-4.416,-4.109,14.675],
      [5.571,-2.302,12.48],
      [-5.558,2.291,14.669],
    ],
    faces: [
      [5,1,2],
      [4,3,0],
      [1,5,4],
      [3,4,5],
      [4,7,6],
      [6,1,4],
      [7,10,8],
      [8,9,7],
      [9,3,5],
      [9,8,11],
      [3,9,11],
      [1,6,12],
      [12,2,1],
      [13,0,3],
      [3,11,13],
      [0,13,7],
      [7,4,0],
      [10,7,13],
      [12,5,2],
      [5,12,9],
      [11,8,10],
      [10,13,11],
      [6,7,9],
      [9,12,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.558,2.298],[-4.416,-4.101]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.76,0.72],[3.95,5.71,0.65],[6.72,8.47,0.65],[9.48,11.23,0.65],[12.24,13.99,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.63,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-138-amsterdam",
  name: "Admiralengracht 138",
  description: "De gevel aan de waterzijde is circa 6,5 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01227/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
