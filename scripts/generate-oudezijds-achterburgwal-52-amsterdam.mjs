// Oudezijds Achterburgwal 52 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172013",
  origin: [121771.93,487453.79],
  groundHeight: 43.576,
  groundSamplePoints: [[6.736,-3.352],[5.818,-4.718],[7.654,-1.986],[7.607,-3.938]],
  groundNapM: 0.586,
  parts: [
  {
    vertices: [
      [-4.264,5.506,-0.55],
      [7.452,0.138,-0.55],
      [3.779,-5.328,-0.55],
      [-7.002,-0.469,-0.55],
      [-5.71,2.351,-0.55],
      [5.466,-2.817,-0.55],
      [-4.264,5.506,10.111],
      [-5.71,2.351,14.713],
      [-7.002,-0.469,10.148],
      [7.452,0.138,10.217],
      [3.779,-5.328,10.469],
      [5.466,-2.817,14.87],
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
      [0,6,1],
      [9,1,6],
      [8,3,2],
      [2,10,8],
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
    line: [[3.779,-5.331],[7.451,0.133]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.12,0.72],[5.2,7.48,0.58],[8.38,10.65,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.29,
    sill: true,
    ledge: 4.64,
    top: {"center":3.29,"width":5.5,"peak":14.77,"eave":11.14,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-52-amsterdam",
  name: "Oudezijds Achterburgwal 52",
  description: "De gevel aan de waterzijde is circa 6,58 m breed met tuitgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01565/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
