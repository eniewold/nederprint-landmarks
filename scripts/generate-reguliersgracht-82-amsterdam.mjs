// Reguliersgracht 82 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179700",
  origin: [121520.6,486130.31],
  groundHeight: 43.746,
  groundSamplePoints: [[9.258,0.413],[9.32,-1.166],[9.195,1.992],[10.307,0.454]],
  groundNapM: 0.756,
  parts: [
  {
    vertices: [
      [-7.165,2.957,-0.55],
      [7.783,3.531,-0.55],
      [8.033,-2.785,-0.55],
      [-8.627,-3.426,-0.55],
      [-1.953,3.157,-0.55],
      [1.718,3.298,-0.55],
      [7.907,0.422,-0.55],
      [-7.774,0.298,-0.55],
      [1.718,3.298,11.478],
      [1.718,3.298,9.677],
      [-1.953,3.157,9.814],
      [-1.953,3.157,11.521],
      [7.783,3.531,9.45],
      [-0.783,2.026,11.56],
      [-7.774,0.298,14.044],
      [-8.627,-3.426,8.436],
      [8.033,-2.785,9.355],
      [1.393,2.072,11.535],
      [7.907,0.422,14.187],
      [-7.165,2.957,10.008],
    ],
    faces: [
      [5,1,6],
      [4,3,7],
      [7,0,4],
      [2,5,6],
      [3,4,2],
      [5,2,4],
      [10,11,8],
      [5,4,9],
      [10,8,9],
      [10,9,4],
      [5,9,12],
      [12,1,5],
      [11,10,13],
      [15,7,3],
      [7,15,14],
      [15,3,2],
      [2,16,15],
      [8,17,9],
      [1,12,6],
      [18,6,12],
      [19,0,7],
      [7,14,19],
      [6,18,16],
      [16,2,6],
      [0,19,10],
      [10,4,0],
      [8,11,13],
      [13,17,8],
      [10,19,14],
      [12,9,17],
      [13,10,14],
      [18,12,17],
      [13,14,18],
      [18,17,13],
      [16,14,15],
      [14,16,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.034,-2.798],[7.784,3.517]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.7,0.72],[4.78,6.74,0.58],[7.64,9.6,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 10.24,
    sill: true,
    ledge: 4.22,
    top: {"center":3.16,"width":5.24,"peak":13.88,"eave":10.09,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersgracht-82-amsterdam",
  name: "Reguliersgracht 82",
  description: "De gevel aan de waterzijde is circa 6,32 m breed met tuitgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01991/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
