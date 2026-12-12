// Jacob Catskade 23 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160555",
  origin: [120320.48,488262.39],
  groundHeight: 43.395,
  groundSamplePoints: [[-2.698,7.082],[-1.297,7.617],[-4.1,6.548],[-3.072,8.063]],
  groundNapM: 0.405,
  parts: [
  {
    vertices: [
      [-5.021,4.753,-0.55],
      [0.586,6.891,-0.55],
      [5.021,-4.741,-0.55],
      [-0.586,-6.878,-0.55],
      [4.734,-4.851,-0.55],
      [-0.685,-6.618,-0.55],
      [-5.021,4.753,16.084],
      [-0.685,-6.618,13.19],
      [-0.685,-6.618,15.323],
      [4.618,-4.514,13.386],
      [4.618,-4.514,15.348],
      [-0.586,-6.878,12.78],
      [5.021,-4.741,15.326],
      [0.586,6.891,16.105],
      [4.734,-4.851,12.863],
      [4.734,-4.851,15.325],
    ],
    faces: [
      [5,4,3],
      [5,0,1],
      [4,1,2],
      [4,5,1],
      [7,0,5],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [11,5,3],
      [5,11,7],
      [1,13,12],
      [12,2,1],
      [0,6,1],
      [13,1,6],
      [11,3,4],
      [4,14,11],
      [14,4,2],
      [14,12,15],
      [12,14,2],
      [15,9,14],
      [9,15,10],
      [11,9,7],
      [9,11,14],
      [6,8,10],
      [12,13,10],
      [10,15,12],
      [6,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.586,6.89],[-5.02,4.752]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.55,0.72],[4.74,7.52,0.65],[8.53,11.32,0.65],[12.33,15.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.03,
    sill: false,
    ledge: 4.35,
    top: {"center":3.0,"width":4.92,"peak":18.42,"eave":15.88,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-23-amsterdam",
  name: "Jacob Catskade 23",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met halsgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_00325/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
