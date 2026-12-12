// Lauriergracht 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173929",
  origin: [120604.53,487197.2],
  groundHeight: 43.31,
  groundSamplePoints: [[-2.91,6.706],[-3.987,6.248],[-1.832,7.164],[-2.499,5.74]],
  groundNapM: 0.32,
  parts: [
  {
    vertices: [
      [-2.611,4.239,-0.55],
      [0.237,5.309,-0.55],
      [4.035,-3.715,-0.55],
      [-0.028,-5.422,-0.55],
      [-4.125,3.595,-0.55],
      [-1.779,4.552,-0.55],
      [2.367,-4.416,-0.55],
      [2.367,-4.416,11.595],
      [4.035,-3.715,8.845],
      [-0.028,-5.422,8.038],
      [-4.125,3.595,8.098],
      [-2.611,4.239,10.351],
      [0.237,5.309,8.301],
      [-1.779,4.552,11.565],
    ],
    faces: [
      [6,1,2],
      [0,6,3],
      [3,4,0],
      [1,6,5],
      [5,6,0],
      [8,6,2],
      [6,8,7],
      [9,3,6],
      [6,7,9],
      [9,4,3],
      [4,9,10],
      [4,10,0],
      [11,0,10],
      [1,12,2],
      [8,2,12],
      [0,11,5],
      [13,5,11],
      [5,13,12],
      [12,1,5],
      [7,11,10],
      [10,9,7],
      [11,7,13],
      [7,8,13],
      [12,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.185,5.414],[-4.126,3.581]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.49,0.72],[4.57,6.19,0.58],[7.09,8.72,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 9.08,
    sill: true,
    ledge: 3.73,
    top: {"center":2.34,"width":3.6,"peak":13.1,"eave":8.93,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "lauriergracht-11-amsterdam",
  name: "Lauriergracht 11",
  description: "De gevel aan de waterzijde is circa 4,68 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01654/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
