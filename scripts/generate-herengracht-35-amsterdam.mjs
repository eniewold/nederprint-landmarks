// Herengracht 35 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175407",
  origin: [121264.39,487958.39],
  groundHeight: 43.594,
  groundSamplePoints: [[-4.926,3.278],[-5.55,2.159],[-4.303,4.397],[-5.844,3.789]],
  groundNapM: 0.604,
  parts: [
  {
    vertices: [
      [-4.993,0.377,-0.55],
      [-2.499,4.854,-0.55],
      [5.04,-0.404,-0.55],
      [2.401,-4.854,-0.55],
      [4.066,-2.046,-0.55],
      [1.692,-4.353,-0.55],
      [-3.487,3.08,-0.55],
      [-3.487,3.08,12.948],
      [-4.993,0.377,8.086],
      [-2.499,4.854,9.478],
      [5.04,-0.404,9.547],
      [1.692,-4.353,10.731],
      [1.692,-4.353,7.715],
      [2.401,-4.854,10.591],
      [3.615,-1.74,14.505],
      [3.615,-1.74,12.824],
      [4.066,-2.046,14.43],
      [4.066,-2.046,12.816],
    ],
    faces: [
      [4,3,5],
      [5,0,6],
      [6,1,2],
      [6,4,5],
      [4,6,2],
      [8,6,0],
      [6,8,7],
      [9,1,6],
      [6,7,9],
      [1,9,2],
      [10,2,9],
      [12,5,3],
      [12,13,11],
      [13,12,3],
      [11,15,12],
      [15,11,14],
      [15,14,16],
      [16,17,15],
      [12,0,5],
      [0,12,8],
      [17,16,13],
      [3,4,13],
      [17,13,4],
      [2,10,4],
      [17,4,10],
      [7,12,15],
      [12,7,8],
      [13,16,14],
      [14,11,13],
      [7,15,9],
      [10,9,15],
      [17,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.5,4.859],[-4.994,0.383]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.76,0.72],[4.84,6.66,0.58],[7.56,9.37,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.73,
    sill: true,
    ledge: 4.0,
    top: {"center":2.56,"width":4.04,"peak":15.0,"eave":9.58,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-35-amsterdam",
  name: "Herengracht 35",
  description: "De gevel aan de waterzijde is circa 5,12 m breed met halsgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00861/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
