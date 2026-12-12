// Oudezijds Achterburgwal 54 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172007",
  origin: [121768.86,487448.28],
  groundHeight: 43.692,
  groundSamplePoints: [[6.23,-3.13],[7.098,-1.855],[5.363,-4.405],[7.098,-3.721]],
  groundNapM: 0.702,
  parts: [
  {
    vertices: [
      [-3.932,5.041,-0.55],
      [6.849,0.182,-0.55],
      [3.38,-4.917,-0.55],
      [-6.429,-0.408,-0.55],
      [-5.174,2.329,-0.55],
      [5.053,-2.457,-0.55],
      [-3.932,5.041,10.465],
      [-5.174,2.329,14.784],
      [-6.429,-0.408,10.364],
      [6.849,0.182,10.04],
      [3.38,-4.917,10.313],
      [5.053,-2.457,14.615],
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
      [6,7,11],
      [11,9,6],
      [10,11,7],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.379,-4.921],[6.849,0.179]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.07,0.72],[5.15,7.38,0.58],[8.28,10.51,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.15,
    sill: true,
    ledge: 4.59,
    top: {"center":3.08,"width":5.09,"peak":14.36,"eave":11.0,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-54-amsterdam",
  name: "Oudezijds Achterburgwal 54",
  description: "De gevel aan de waterzijde is circa 6,17 m breed met tuitgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01566/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
