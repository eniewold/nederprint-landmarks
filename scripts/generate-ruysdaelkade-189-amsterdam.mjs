// Ruysdaelkade 189 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012097582",
  origin: [120915.84,485012.55],
  groundHeight: 44.006,
  groundSamplePoints: [[-5.876,-0.815],[-5.833,0.484],[-5.92,-2.115],[-6.926,-0.78]],
  groundNapM: 1.016,
  parts: [
  {
    vertices: [
      [-4.44,1.725,-0.55],
      [3.932,3.443,-0.55],
      [5.064,-1.52,-0.55],
      [-4.615,-3.474,-0.55],
      [-4.541,-1.28,-0.55],
      [-3.551,-3.259,-0.55],
      [-4.44,1.725,16.041],
      [-4.541,-1.28,13.541],
      [-4.541,-1.28,16.059],
      [-3.504,-1.872,16.025],
      [3.932,3.443,15.735],
      [5.064,-1.52,15.719],
      [-4.615,-3.474,13.558],
      [-3.551,-3.259,16.033],
    ],
    faces: [
      [4,0,1],
      [4,2,5],
      [5,3,4],
      [2,4,1],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [0,6,10],
      [10,1,0],
      [1,10,11],
      [11,2,1],
      [7,4,3],
      [3,12,7],
      [12,3,5],
      [5,13,12],
      [11,5,2],
      [5,11,13],
      [12,9,7],
      [9,12,13],
      [6,8,9],
      [11,10,9],
      [9,13,11],
      [6,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.44,1.739],[-4.614,-3.46]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.08,0.72],[5.16,7.54,0.58],[8.44,10.83,0.58],[11.73,14.12,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.76,
    sill: true,
    ledge: 4.6,
    top: {"center":2.6,"width":4.12,"peak":17.15,"eave":14.61,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-189-amsterdam",
  name: "Ruysdaelkade 189",
  description: "De gevel aan de waterzijde is circa 5,2 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-15_12-19-22_01483/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
