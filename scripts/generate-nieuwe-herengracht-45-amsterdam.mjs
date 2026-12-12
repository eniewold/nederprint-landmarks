// Nieuwe Herengracht 45 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181979",
  origin: [122063.26,486621.88],
  groundHeight: 43.794,
  groundSamplePoints: [[1.95,-6.516],[0.753,-6.881],[2.257,-7.52],[1.06,-7.886]],
  groundNapM: 0.804,
  parts: [
  {
    vertices: [
      [-3.924,4.518,-0.55],
      [0.799,5.955,-0.55],
      [3.951,-4.504,-0.55],
      [-0.838,-5.967,-0.55],
      [-1.601,5.225,-0.55],
      [1.687,3.008,-0.55],
      [2.423,0.565,-0.55],
      [1.546,-5.239,-0.55],
      [0.799,5.955,10.94],
      [-1.601,5.225,14.748],
      [1.687,3.008,10.916],
      [2.423,0.565,12.551],
      [2.423,0.565,10.897],
      [1.687,3.008,12.528],
      [-3.924,4.518,10.449],
      [-0.838,-5.967,10.261],
      [1.546,-5.239,14.676],
      [3.951,-4.504,10.857],
      [0.769,2.31,12.554],
      [1.248,0.654,12.57],
    ],
    faces: [
      [4,1,5],
      [6,2,7],
      [6,0,5],
      [0,4,5],
      [3,6,7],
      [0,6,3],
      [4,9,8],
      [8,1,4],
      [1,8,10],
      [10,5,1],
      [10,13,12],
      [6,5,12],
      [11,12,13],
      [10,12,5],
      [15,0,3],
      [0,15,14],
      [0,14,4],
      [9,4,14],
      [15,3,7],
      [7,16,15],
      [17,7,2],
      [7,17,16],
      [10,18,13],
      [12,11,19],
      [6,12,17],
      [17,2,6],
      [13,18,11],
      [19,11,18],
      [16,9,14],
      [14,15,16],
      [10,8,18],
      [17,12,19],
      [9,16,19],
      [9,18,8],
      [17,19,16],
      [19,18,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.839,-5.956],[3.951,-4.493]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.72,0.72],[3.91,5.59,0.65],[6.6,8.28,0.65],[9.29,10.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.6,
    sill: false,
    ledge: 3.24,
    top: {"center":2.5,"width":3.93,"peak":18.24,"eave":11.45,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-herengracht-45-amsterdam",
  name: "Nieuwe Herengracht 45",
  description: "De gevel aan de waterzijde is circa 5,01 m breed met halsgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02468/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
