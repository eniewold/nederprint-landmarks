// Bloemgracht 96 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571976",
  origin: [120483.2,487558.39],
  groundHeight: 43.501,
  groundSamplePoints: [[2.997,-8.556],[3.876,-8.251],[2.119,-8.862],[3.342,-9.548]],
  groundNapM: 0.511,
  parts: [
  {
    vertices: [
      [-0.811,7.903,-0.55],
      [4.315,-6.679,-0.55],
      [0.801,-7.901,-0.55],
      [-4.307,6.632,-0.55],
      [0.753,3.453,-0.55],
      [-2.785,2.301,-0.55],
      [-2.785,2.301,3.235],
      [2.5,-7.311,-0.55],
      [2.5,-7.311,11.327],
      [4.315,-6.679,7.838],
      [0.753,3.453,7.662],
      [0.753,3.453,3.127],
      [-1.088,2.854,3.183],
      [-1.088,2.854,11.176],
      [-0.811,7.903,3.184],
      [-4.307,6.632,3.29],
      [-2.785,2.301,8.44],
      [0.801,-7.901,8.57],
    ],
    faces: [
      [4,1,7],
      [7,2,5],
      [5,3,0],
      [5,4,7],
      [4,5,0],
      [9,7,1],
      [7,9,8],
      [12,13,10],
      [10,11,12],
      [3,15,14],
      [14,0,3],
      [6,3,5],
      [3,6,15],
      [6,16,12],
      [13,12,16],
      [6,5,2],
      [6,17,16],
      [17,6,2],
      [11,10,9],
      [1,4,11],
      [11,9,1],
      [0,14,11],
      [11,4,0],
      [17,2,7],
      [7,8,17],
      [13,8,9],
      [9,10,13],
      [15,6,12],
      [11,14,12],
      [15,12,14],
      [16,8,13],
      [8,16,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.797,-7.892],[4.311,-6.67]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.59,0.72],[4.67,6.36,0.58],[7.26,8.96,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.32,
    sill: true,
    ledge: 3.83,
    top: {"center":1.86,"width":2.64,"peak":13.02,"eave":9.17,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemgracht-96-amsterdam",
  name: "Bloemgracht 96",
  description: "De gevel aan de waterzijde is circa 3,72 m breed met halsgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00245/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
