// Oudezijds Achterburgwal 67 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178292",
  origin: [121742.36,487355.95],
  groundHeight: 43.398,
  groundSamplePoints: [[-4.738,2.621],[-4.108,3.636],[-5.368,1.606],[-5.63,3.175]],
  groundNapM: 0.408,
  parts: [
  {
    vertices: [
      [2.399,-4.141,-0.55],
      [-0.47,-2.692,-0.55],
      [-4.425,-0.371,-0.55],
      [-4.335,-0.17,-0.55],
      [-4.744,0.051,-0.55],
      [-2.33,3.938,-0.55],
      [4.638,0.691,-0.55],
      [-3.449,2.136,-0.55],
      [3.583,-1.585,-0.55],
      [-0.47,-2.692,6.754],
      [2.399,-4.141,6.949],
      [3.583,-1.585,11.507],
      [-4.335,-0.17,7.301],
      [-4.425,-0.371,6.944],
      [-4.744,0.051,7.292],
      [4.638,0.691,7.023],
      [-2.33,3.938,7.488],
      [-3.449,2.136,11.269],
    ],
    faces: [
      [1,6,8],
      [8,0,1],
      [1,2,3],
      [3,4,7],
      [6,1,5],
      [7,1,3],
      [5,1,7],
      [9,1,0],
      [0,10,9],
      [8,11,10],
      [10,0,8],
      [13,3,2],
      [3,13,12],
      [14,4,3],
      [3,12,14],
      [5,16,15],
      [15,6,5],
      [9,2,1],
      [2,9,13],
      [6,15,8],
      [11,8,15],
      [14,7,4],
      [7,14,17],
      [16,5,7],
      [7,17,16],
      [12,17,14],
      [12,13,9],
      [9,10,11],
      [9,17,12],
      [17,9,11],
      [15,16,11],
      [17,11,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.331,3.939],[-4.851,-0.121]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.52,0.72],[5.6,7.81,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 8.45,
    sill: true,
    ledge: 5.04,
    top: {"center":2.39,"width":3.7,"peak":11.12,"eave":8.3,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-67-amsterdam",
  name: "Oudezijds Achterburgwal 67",
  description: "De gevel aan de waterzijde is circa 4,78 m breed met tuitgevel. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01510/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
