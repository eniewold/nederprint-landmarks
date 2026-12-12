// Ben van Meerendonkstraat 76 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012088991",
  origin: [129155.06,484856.89],
  groundHeight: 45.263,
  groundSamplePoints: [[-4.191,-4.785],[-3.231,-5.625],[-5.151,-3.944],[-4.883,-5.574]],
  groundNapM: 2.273,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.6,5.235,-0.55],
      [4.985,2.263,-0.55],
      [5.147,2.449,-0.55],
      [5.371,2.256,-0.55],
      [-1.381,-5.45,-0.55],
      [-5.22,-2.087,-0.55],
      [1.537,5.613,-0.55],
      [1.651,5.511,-0.55],
      [1.748,5.402,-0.55],
      [4.985,2.263,9.112],
      [1.6,5.235,9.198],
      [5.147,2.449,9.11],
      [5.371,2.256,9.105],
      [-1.381,-5.45,9.202],
      [-5.22,-2.087,9.299],
      [1.651,5.511,9.198],
      [1.537,5.613,9.201],
      [1.748,5.402,9.196],
    ],
    faces: [
      [1,2,3],
      [0,4,5],
      [0,6,7],
      [7,8,0],
      [4,1,3],
      [6,0,5],
      [4,0,1],
      [0,10,9],
      [9,1,0],
      [11,2,1],
      [1,9,11],
      [2,11,12],
      [12,3,2],
      [3,12,4],
      [13,4,12],
      [13,5,4],
      [5,13,14],
      [6,16,15],
      [15,7,6],
      [16,6,5],
      [5,14,16],
      [7,15,17],
      [17,8,7],
      [8,17,0],
      [10,0,17],
      [12,11,9],
      [14,13,10],
      [15,16,10],
      [10,17,15],
      [12,9,13],
      [14,10,16],
      [9,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.221,-2.088],[-1.382,-5.45]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.85,0.72],[4.04,5.78,0.65],[6.79,8.54,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.18,
    sill: false,
    ledge: 3.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-76-amsterdam",
  name: "Ben van Meerendonkstraat 76",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_14-30-30_00131/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
