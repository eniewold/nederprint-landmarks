// Reguliersgracht 56 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179774",
  origin: [121520.17,486207.97],
  groundHeight: 43.443,
  groundSamplePoints: [[6.707,0.369],[6.769,-0.555],[6.644,1.292],[7.754,0.44]],
  groundNapM: 0.453,
  parts: [
  {
    vertices: [
      [5.484,-1.558,-0.55],
      [-6.887,-2.0,-0.55],
      [-6.925,-0.955,-0.55],
      [-4.573,-0.871,-0.55],
      [-4.667,1.782,-0.55],
      [5.234,2.138,-0.55],
      [-4.598,-0.187,-0.55],
      [5.377,0.025,-0.55],
      [-6.887,-2.0,10.563],
      [5.484,-1.558,10.986],
      [-4.667,1.782,9.711],
      [-4.598,-0.187,14.215],
      [5.234,2.138,9.563],
      [-4.573,-0.871,12.801],
      [-6.925,-0.955,12.723],
      [5.377,0.025,14.255],
      [5.377,0.025,14.401],
      [-2.326,-0.131,14.24],
    ],
    faces: [
      [3,1,2],
      [5,6,4],
      [6,5,7],
      [1,3,0],
      [6,7,3],
      [7,0,3],
      [8,1,0],
      [0,9,8],
      [10,4,6],
      [6,11,10],
      [4,10,12],
      [12,5,4],
      [2,14,3],
      [13,3,14],
      [8,2,1],
      [2,8,14],
      [7,15,9],
      [9,0,7],
      [13,6,3],
      [6,13,11],
      [15,16,17],
      [5,12,7],
      [15,7,12],
      [16,15,12],
      [13,17,11],
      [13,14,8],
      [17,9,15],
      [9,17,13],
      [9,13,8],
      [10,11,17],
      [16,12,17],
      [10,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.485,-1.57],[5.235,2.125]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.2,0.72],[5.28,7.64,0.58],[8.54,10.9,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.54,
    sill: true,
    ledge: 4.72,
    top: {"center":1.85,"width":2.62,"peak":14.03,"eave":11.39,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersgracht-56-amsterdam",
  name: "Reguliersgracht 56",
  description: "De gevel aan de waterzijde is circa 3,7 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01199/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
