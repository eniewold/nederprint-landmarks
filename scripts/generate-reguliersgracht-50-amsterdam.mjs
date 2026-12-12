// Reguliersgracht 50 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179778",
  origin: [121517.13,486220.66],
  groundHeight: 43.543,
  groundSamplePoints: [[9.163,0.307],[9.123,1.92],[9.203,-1.306],[10.212,0.333]],
  groundNapM: 0.553,
  parts: [
  {
    vertices: [
      [-7.933,2.95,-0.55],
      [7.732,3.512,-0.55],
      [7.892,-2.94,-0.55],
      [-7.701,-3.498,-0.55],
      [-7.819,-0.228,-0.55],
      [7.815,0.197,-0.55],
      [-7.933,2.95,13.217],
      [-7.819,-0.228,18.169],
      [7.732,3.512,13.369],
      [7.815,0.197,18.533],
      [-7.701,-3.498,12.957],
      [7.892,-2.94,13.534],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [0,6,1],
      [8,1,6],
      [1,8,5],
      [9,5,8],
      [10,4,3],
      [4,10,7],
      [10,3,2],
      [2,11,10],
      [5,9,11],
      [11,2,5],
      [6,7,8],
      [9,8,7],
      [11,9,7],
      [7,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.893,-2.952],[7.733,3.499]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.94,0.72],[5.02,7.3,0.58],[8.2,10.48,0.58],[11.38,13.66,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.3,
    sill: true,
    ledge: 4.46,
    top: {"center":3.23,"width":5.37,"peak":18.16,"eave":14.15,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersgracht-50-amsterdam",
  name: "Reguliersgracht 50",
  description: "De gevel aan de waterzijde is circa 6,45 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01197/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
