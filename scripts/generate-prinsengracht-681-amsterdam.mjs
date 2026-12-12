// Prinsengracht 681 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169054",
  origin: [120718.27,486554.46],
  groundHeight: 43.78,
  groundSamplePoints: [[-6.542,-6.239],[-5.643,-7.217],[-7.315,-6.95],[-8.213,-5.972]],
  groundNapM: 0.79,
  parts: [
  {
    vertices: [
      [-3.751,-7.296,-0.55],
      [-7.343,-3.386,-0.55],
      [3.493,7.125,-0.55],
      [6.346,4.026,-0.55],
      [7.259,4.867,-0.55],
      [7.999,4.065,-0.55],
      [5.366,5.092,-0.55],
      [-5.492,-5.401,-0.55],
      [-5.492,-5.401,18.174],
      [-3.751,-7.296,13.888],
      [7.259,4.867,15.623],
      [6.346,4.026,15.679],
      [7.999,4.065,13.804],
      [5.366,5.092,18.09],
      [3.493,7.125,13.979],
      [-7.343,-3.386,14.104],
    ],
    faces: [
      [1,2,6],
      [3,4,5],
      [3,0,7],
      [7,1,6],
      [0,3,5],
      [7,6,3],
      [9,7,0],
      [7,9,8],
      [3,11,10],
      [10,4,3],
      [4,10,12],
      [12,5,4],
      [12,0,5],
      [0,12,9],
      [2,14,6],
      [13,6,14],
      [15,1,7],
      [7,8,15],
      [1,15,14],
      [14,2,1],
      [6,13,11],
      [11,3,6],
      [8,13,14],
      [14,15,8],
      [9,13,8],
      [11,9,12],
      [12,10,11],
      [13,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.344,-3.371],[-3.751,-7.281]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.48,0.72],[4.56,6.36,0.58],[7.26,9.07,0.58],[9.97,11.77,0.58],[12.67,14.48,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.84,
    sill: true,
    ledge: 3.72,
    top: {"center":2.66,"width":4.23,"peak":18.08,"eave":14.69,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-681-amsterdam",
  name: "Prinsengracht 681",
  description: "De gevel aan de waterzijde is circa 5,31 m breed met tuitgevel. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02708/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
