// Majanggracht 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012151648",
  origin: [123848.55,487934.47],
  groundHeight: 43.451,
  groundSamplePoints: [[6.701,-1.892],[7.013,-0.82],[6.39,-2.964],[7.71,-2.185]],
  groundNapM: 0.461,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 3 m².",
  parts: [
  {
    vertices: [
      [-3.725,3.346,-0.55],
      [6.03,0.614,-0.55],
      [4.784,-3.674,-0.55],
      [-4.295,-1.132,-0.55],
      [-4.449,3.281,-0.55],
      [-4.301,-0.976,-0.55],
      [-2.652,3.046,-0.55],
      [4.784,-3.674,15.856],
      [6.03,0.614,15.901],
      [-2.652,3.046,13.077],
      [-2.652,3.046,15.892],
      [-2.005,1.604,13.083],
      [-2.005,1.604,15.881],
      [-2.797,-1.071,13.081],
      [-2.797,-1.071,15.853],
      [-4.301,-0.976,13.071],
      [-4.301,-0.976,15.849],
      [-3.725,3.346,13.069],
      [-4.295,-1.132,15.847],
      [-4.449,3.281,13.064],
    ],
    faces: [
      [5,2,3],
      [0,5,4],
      [5,0,6],
      [2,6,1],
      [2,5,6],
      [1,8,7],
      [7,2,1],
      [9,10,8],
      [1,6,9],
      [9,8,1],
      [12,9,11],
      [9,12,10],
      [14,11,13],
      [11,14,12],
      [15,16,13],
      [14,13,16],
      [0,17,6],
      [9,6,17],
      [15,5,3],
      [15,18,16],
      [18,15,3],
      [4,19,0],
      [17,0,19],
      [18,3,2],
      [2,7,18],
      [19,4,5],
      [5,15,19],
      [14,16,18],
      [8,10,12],
      [14,18,7],
      [8,12,7],
      [14,7,12],
      [9,17,11],
      [13,11,15],
      [17,19,11],
      [15,11,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.782,-3.66],[6.028,0.629]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.0,0.72],[4.19,6.18,0.65],[7.19,9.18,0.65],[10.19,12.18,0.65],[13.19,15.19,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.83,
    sill: false,
    ledge: 3.52,
  },
];

await canalBuilding(survey, facades, {
  slug: "majanggracht-12-amsterdam",
  name: "Majanggracht 12",
  description: "De gevel aan de waterzijde is circa 4,47 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02661/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
