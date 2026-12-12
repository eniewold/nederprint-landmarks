// Admiralengracht 146 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012113783",
  origin: [118925.91,486996.78],
  groundHeight: 43.571,
  groundSamplePoints: [[-6.284,-1.133],[-5.999,-2.732],[-6.569,0.467],[-7.318,-1.317]],
  groundNapM: 0.581,
  parts: [
  {
    vertices: [
      [-5.526,2.297,-0.55],
      [4.385,4.089,-0.55],
      [5.541,-2.308,-0.55],
      [-4.384,-4.103,-0.55],
      [0.027,3.301,-0.55],
      [1.215,-3.09,-0.55],
      [4.385,4.089,12.341],
      [0.027,3.301,12.442],
      [1.215,-3.09,14.574],
      [1.215,-3.09,12.413],
      [0.027,3.301,14.626],
      [-4.384,-4.103,14.675],
      [5.541,-2.308,12.312],
      [-5.526,2.297,14.726],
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
      [11,0,3],
      [0,11,13],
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
    line: [[-5.526,2.304],[-4.384,-4.095]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.76,0.72],[3.95,5.71,0.65],[6.72,8.47,0.65],[9.48,11.24,0.65],[12.25,14.0,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.64,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-146-amsterdam",
  name: "Admiralengracht 146",
  description: "De gevel aan de waterzijde is circa 6,5 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01232/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
