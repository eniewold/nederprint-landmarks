// Egelantiersgracht 63 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172884",
  origin: [120592.34,487678.59],
  groundHeight: 43.257,
  groundSamplePoints: [[-2.247,6.715],[-1.386,7.016],[-3.109,6.414],[-2.594,7.707]],
  groundNapM: 0.267,
  parts: [
  {
    vertices: [
      [-3.522,4.828,-0.55],
      [-0.075,6.032,-0.55],
      [3.123,-2.823,-0.55],
      [1.217,-3.51,-0.55],
      [2.52,-7.118,-0.55],
      [0.991,-7.671,-0.55],
      [-0.353,-3.948,-0.55],
      [1.376,-3.453,-0.55],
      [-1.722,5.456,-0.55],
      [-1.722,5.456,9.858],
      [-3.522,4.828,7.153],
      [-0.075,6.032,7.436],
      [0.991,-7.671,1.314],
      [2.52,-7.118,1.283],
      [1.217,-3.51,1.364],
      [3.123,-2.823,7.294],
      [-0.353,-3.948,2.077],
      [1.376,-3.453,9.872],
      [-0.353,-3.948,7.323],
      [1.217,-3.51,9.63],
    ],
    faces: [
      [3,4,5],
      [6,0,8],
      [8,1,2],
      [8,3,6],
      [3,5,6],
      [7,8,2],
      [3,8,7],
      [0,10,8],
      [9,8,10],
      [8,9,11],
      [11,1,8],
      [13,5,4],
      [5,13,12],
      [3,14,13],
      [13,4,3],
      [1,11,15],
      [15,2,1],
      [12,6,5],
      [6,12,16],
      [15,7,2],
      [7,15,17],
      [18,16,14],
      [14,19,18],
      [16,0,6],
      [16,18,10],
      [0,16,10],
      [14,3,7],
      [14,17,19],
      [17,14,7],
      [12,13,14],
      [14,16,12],
      [17,9,10],
      [10,18,19],
      [19,17,10],
      [15,11,9],
      [9,17,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.079,6.043],[-3.525,4.839]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.35,0.72],[5.43,7.48,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 8.12,
    sill: true,
    ledge: 4.87,
    top: {"center":1.83,"width":2.57,"peak":11.56,"eave":7.97,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-63-amsterdam",
  name: "Egelantiersgracht 63",
  description: "De gevel aan de waterzijde is circa 3,65 m breed met tuitgevel. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00796/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
