// Prinsengracht 333 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173672",
  origin: [120686.83,487308.35],
  groundHeight: 43.984,
  groundSamplePoints: [[-6.486,0.381],[-6.434,1.351],[-6.537,-0.589],[-7.534,0.437]],
  groundNapM: 0.994,
  parts: [
  {
    vertices: [
      [-5.048,2.234,-0.55],
      [5.256,1.647,-0.55],
      [5.023,-2.232,-0.55],
      [-5.238,-1.615,-0.55],
      [-5.157,0.043,-0.55],
      [5.133,-0.387,-0.55],
      [5.256,1.647,9.595],
      [-5.048,2.234,9.248],
      [5.133,-0.387,13.047],
      [-5.157,0.043,12.968],
      [-5.238,-1.615,10.206],
      [5.023,-2.232,9.974],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [5,2,4],
      [0,5,4],
      [0,7,1],
      [6,1,7],
      [1,6,5],
      [8,5,6],
      [7,0,4],
      [4,9,7],
      [11,3,2],
      [3,11,10],
      [10,4,3],
      [4,10,9],
      [5,8,11],
      [11,2,5],
      [6,7,8],
      [9,8,7],
      [11,8,9],
      [9,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.035,2.25],[-5.24,-1.63]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.88,0.72],[4.96,7.05,0.58],[7.95,10.03,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.67,
    sill: true,
    ledge: 4.4,
    top: {"center":1.94,"width":2.81,"peak":13.06,"eave":10.52,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-333-amsterdam",
  name: "Prinsengracht 333",
  description: "De gevel aan de waterzijde is circa 3,89 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02866/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
