// Herengracht 369 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176597",
  origin: [120942.57,486888.49],
  groundHeight: 44.321,
  groundSamplePoints: [[-5.192,0.429],[-5.25,-0.768],[-5.134,1.626],[-6.241,0.48]],
  groundNapM: 1.331,
  parts: [
  {
    vertices: [
      [-3.749,-2.066,-0.55],
      [-3.739,-2.001,-0.55],
      [-3.957,-1.983,-0.55],
      [-3.729,2.743,-0.55],
      [4.114,1.932,-0.55],
      [3.635,-2.745,-0.55],
      [-3.837,0.512,-0.55],
      [3.887,-0.286,-0.55],
      [3.887,-0.286,16.185],
      [4.114,1.932,12.771],
      [-3.729,2.743,12.779],
      [-3.837,0.512,16.193],
      [-3.749,-2.066,12.498],
      [3.635,-2.745,12.61],
      [-3.957,-1.983,12.587],
      [-3.739,-2.001,12.593],
    ],
    faces: [
      [1,2,6],
      [6,3,4],
      [1,7,5],
      [5,0,1],
      [7,6,4],
      [6,7,1],
      [4,9,7],
      [8,7,9],
      [10,3,6],
      [6,11,10],
      [3,10,9],
      [9,4,3],
      [12,0,5],
      [5,13,12],
      [14,6,2],
      [6,14,11],
      [14,2,1],
      [1,15,14],
      [7,8,13],
      [13,5,7],
      [12,1,0],
      [1,12,15],
      [11,8,10],
      [9,10,8],
      [15,12,13],
      [13,8,11],
      [11,14,15],
      [15,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.728,2.758],[-3.96,-2.031]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.68,0.72],[4.76,6.86,0.58],[7.76,9.85,0.58],[10.75,12.85,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.49,
    sill: true,
    ledge: 4.2,
    top: {"center":2.4,"width":3.71,"peak":16.08,"eave":13.34,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-369-amsterdam",
  name: "Herengracht 369",
  description: "De gevel aan de waterzijde is circa 4,79 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01932/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
