// Ruysdaelkade 213 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012153772",
  origin: [120918.8,484932.13],
  groundHeight: 43.822,
  groundSamplePoints: [[-9.089,-1.427],[-9.094,-0.313],[-9.084,-2.542],[-10.139,-1.432]],
  groundNapM: 0.832,
  parts: [
  {
    vertices: [
      [-7.749,0.792,-0.55],
      [7.04,3.764,-0.55],
      [7.951,-0.958,-0.55],
      [-7.731,-3.666,-0.55],
      [5.648,-1.355,-0.55],
      [5.513,3.457,-0.55],
      [5.513,3.457,15.548],
      [5.513,3.457,12.635],
      [-7.749,0.792,15.105],
      [7.04,3.764,12.585],
      [5.31,0.152,15.492],
      [5.31,0.152,12.489],
      [7.951,-0.958,12.325],
      [-7.731,-3.666,15.037],
      [5.648,-1.355,12.404],
      [5.648,-1.355,15.479],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,8,7],
      [7,5,0],
      [6,7,8],
      [5,7,9],
      [9,1,5],
      [7,6,10],
      [10,11,7],
      [1,9,12],
      [12,2,1],
      [13,0,3],
      [0,13,8],
      [14,3,4],
      [14,15,13],
      [3,14,13],
      [11,10,15],
      [15,14,11],
      [12,4,2],
      [4,12,14],
      [8,13,10],
      [10,6,8],
      [15,10,13],
      [7,11,9],
      [12,9,11],
      [14,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.748,0.807],[-7.73,-3.651]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.84,0.72],[4.03,5.86,0.65],[6.87,8.7,0.65],[9.71,11.55,0.65],[12.56,14.39,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.03,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-213-amsterdam",
  name: "Ruysdaelkade 213",
  description: "De gevel aan de waterzijde is circa 4,46 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-15_12-19-22_01467/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
