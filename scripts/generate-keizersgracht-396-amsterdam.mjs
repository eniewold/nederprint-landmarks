// Keizersgracht 396 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174949",
  origin: [120735.58,486909.65],
  groundHeight: 44.222,
  groundSamplePoints: [[8.811,-0.563],[8.869,0.353],[8.753,-1.48],[9.859,-0.63]],
  groundNapM: 1.232,
  parts: [
  {
    vertices: [
      [7.349,-2.296,-0.55],
      [-7.574,-1.342,-0.55],
      [-7.34,2.321,-0.55],
      [7.581,1.37,-0.55],
      [6.357,1.448,-0.55],
      [6.174,-2.22,-0.55],
      [7.581,1.37,10.437],
      [6.357,1.448,12.423],
      [-7.574,-1.342,12.021],
      [6.174,-2.22,12.467],
      [7.349,-2.296,10.559],
      [-7.34,2.321,11.978],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [11,2,1],
      [1,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [8,9,7],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.348,-2.311],[7.579,1.354]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.12,0.72],[5.2,7.47,0.58],[8.37,10.65,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.29,
    sill: true,
    ledge: 4.64,
    top: {"center":1.84,"width":2.59,"peak":13.82,"eave":11.14,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-396-amsterdam",
  name: "Keizersgracht 396",
  description: "De gevel aan de waterzijde is circa 3,67 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00782/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
