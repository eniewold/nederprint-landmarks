// Vredeman de Vriesstraat 2–4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012076260",
  origin: [114820.64,488243.34],
  groundHeight: 42.053,
  groundSamplePoints: [[0.305,-11.73],[2.43,-11.691],[-1.82,-11.77],[0.325,-12.78]],
  groundNapM: -0.937,
  parts: [
  {
    vertices: [
      [-4.16,-1.204,-0.55],
      [-5.156,-1.225,-0.55],
      [-5.208,1.214,-0.55],
      [-4.209,1.235,-0.55],
      [-4.399,10.286,-0.55],
      [4.101,10.464,-0.55],
      [4.535,-10.296,-0.55],
      [-3.965,-10.456,-0.55],
      [-0.086,10.376,-0.55],
      [0.337,-10.375,-0.55],
      [-4.209,1.235,6.359],
      [-5.208,1.214,5.744],
      [-4.399,10.286,6.351],
      [-0.086,10.376,9.011],
      [4.535,-10.296,6.364],
      [4.101,10.464,6.357],
      [-5.156,-1.225,5.746],
      [-4.16,-1.204,6.361],
      [0.337,-10.375,9.023],
      [-3.965,-10.456,6.37],
    ],
    faces: [
      [0,1,2],
      [3,4,8],
      [0,5,6],
      [9,7,0],
      [0,2,3],
      [5,3,8],
      [6,9,0],
      [5,0,3],
      [2,11,3],
      [10,3,11],
      [12,4,3],
      [3,10,12],
      [4,12,8],
      [13,8,12],
      [5,15,6],
      [14,6,15],
      [16,1,0],
      [0,17,16],
      [11,2,1],
      [1,16,11],
      [14,9,6],
      [9,14,18],
      [19,7,9],
      [9,18,19],
      [17,0,7],
      [7,19,17],
      [8,13,15],
      [15,5,8],
      [17,19,18],
      [11,16,17],
      [13,12,10],
      [17,18,13],
      [10,11,17],
      [17,13,10],
      [14,15,18],
      [13,18,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.97,-10.46],[4.53,-10.301]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.17,0.72],[4.36,6.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.9,
    sill: false,
    ledge: 3.69,
    top: {"center":4.25,"width":7.42,"peak":9.29,"eave":6.75,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "vredeman-de-vriesstraat-24-amsterdam",
  name: "Vredeman de Vriesstraat 2–4",
  description: "De gevel aan de waterzijde is circa 8,5 m breed met tuitgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-15_07-39-50_00544/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
