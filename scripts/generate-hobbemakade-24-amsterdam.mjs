// Hobbemakade 24 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012138696",
  origin: [120859.35,485613.73],
  groundHeight: 43.994,
  groundSamplePoints: [[7.077,-0.284],[7.218,1.932],[6.937,-2.5],[8.125,-0.35]],
  groundNapM: 1.004,
  parts: [
  {
    vertices: [
      [5.448,-4.645,-0.55],
      [-6.685,-3.898,-0.55],
      [-6.392,1.035,-0.55],
      [-4.66,0.877,-0.55],
      [-4.403,4.899,-0.55],
      [6.01,4.217,-0.55],
      [3.178,-4.506,-0.55],
      [2.063,-4.438,-0.55],
      [2.655,4.438,-0.55],
      [3.717,4.368,-0.55],
      [5.448,-4.645,11.233],
      [6.01,4.217,11.141],
      [3.178,-4.506,14.021],
      [2.063,-4.438,12.452],
      [3.717,4.368,13.957],
      [-4.66,0.877,12.409],
      [-6.392,1.035,12.397],
      [-4.403,4.899,12.414],
      [-6.685,-3.898,12.391],
      [2.655,4.438,12.463],
    ],
    faces: [
      [5,0,6],
      [3,1,2],
      [3,4,8],
      [9,5,6],
      [1,3,7],
      [7,9,6],
      [8,7,3],
      [9,7,8],
      [5,11,0],
      [10,0,11],
      [10,6,0],
      [6,10,12],
      [13,7,6],
      [6,12,13],
      [9,14,11],
      [11,5,9],
      [2,16,3],
      [15,3,16],
      [15,4,3],
      [4,15,17],
      [18,2,1],
      [2,18,16],
      [18,1,7],
      [7,13,18],
      [8,19,9],
      [14,9,19],
      [4,17,8],
      [19,8,17],
      [10,11,12],
      [14,12,11],
      [14,19,13],
      [13,12,14],
      [18,13,15],
      [15,16,18],
      [19,17,15],
      [19,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.449,-4.63],[6.011,4.233]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.76,0.72],[3.95,5.67,0.65],[6.68,8.4,0.65],[9.41,11.13,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.77,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "hobbemakade-24-amsterdam",
  name: "Hobbemakade 24",
  description: "De gevel aan de waterzijde is circa 8,88 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-29_08-09-56_01775/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
