// Noordermarkt 43 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176675",
  origin: [120885.56,488029.82],
  groundHeight: 43.418,
  groundSamplePoints: [[3.871,-3.451],[1.334,-5.211],[4.14,-4.465],[-1.472,-5.957]],
  groundNapM: 0.428,
  parts: [
  {
    vertices: [
      [-6.523,1.259,-0.55],
      [5.005,4.458,-0.55],
      [6.33,-1.389,-0.55],
      [-4.894,-4.371,-0.55],
      [-5.675,-1.672,-0.55],
      [5.706,1.361,-0.55],
      [-6.523,1.259,7.46],
      [-5.675,-1.672,12.202],
      [-4.894,-4.371,7.673],
      [5.005,4.458,7.124],
      [6.33,-1.389,7.517],
      [5.706,1.361,12.057],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,9],
      [9,1,0],
      [10,3,2],
      [3,10,8],
      [1,9,5],
      [11,5,9],
      [5,11,10],
      [10,2,5],
      [6,7,9],
      [11,9,7],
      [8,11,7],
      [11,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.33,-1.4],[5.005,4.445]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.56,0.72],[3.75,5.22,0.65],[6.23,7.69,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.33,
    sill: false,
    ledge: 3.08,
    top: {"center":3.0,"width":4.91,"peak":11.77,"eave":8.18,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "noordermarkt-43-amsterdam",
  name: "Noordermarkt 43",
  description: "De gevel aan de waterzijde is circa 5,99 m breed met tuitgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00461/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
