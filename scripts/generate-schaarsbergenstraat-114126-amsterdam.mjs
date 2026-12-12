// Schaarsbergenstraat 114–126 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012141064",
  origin: [127325.31,478549.13],
  groundHeight: 41.586,
  groundSamplePoints: [[-0.128,8.232],[3.556,8.037],[-3.812,8.427],[-0.073,9.281]],
  groundNapM: -1.404,
  parts: [
  {
    vertices: [
      [-5.82,4.492,-0.55],
      [-7.716,4.575,-0.55],
      [-7.567,7.274,-0.55],
      [7.169,6.493,-0.55],
      [6.422,-7.579,-0.55],
      [-6.323,-6.903,-0.55],
      [-6.003,-0.886,-0.55],
      [-7.692,-0.796,-0.55],
      [-7.505,2.709,-0.55],
      [-5.919,2.627,-0.55],
      [-7.692,-0.796,11.027],
      [-6.003,-0.886,11.03],
      [-7.505,2.709,11.04],
      [-5.919,2.627,11.044],
      [6.422,-7.579,11.033],
      [7.169,6.493,11.087],
      [-5.82,4.492,11.051],
      [-6.323,-6.903,11.007],
      [-7.567,7.274,11.057],
      [-7.716,4.575,11.047],
    ],
    faces: [
      [0,1,2],
      [6,3,4],
      [4,5,6],
      [9,7,8],
      [3,0,2],
      [7,9,6],
      [3,9,0],
      [3,6,9],
      [10,7,6],
      [6,11,10],
      [10,8,7],
      [8,10,12],
      [8,12,9],
      [13,9,12],
      [3,15,14],
      [14,4,3],
      [13,0,9],
      [0,13,16],
      [17,6,5],
      [6,17,11],
      [17,5,4],
      [4,14,17],
      [19,2,1],
      [2,19,18],
      [2,18,3],
      [15,3,18],
      [19,1,0],
      [0,16,19],
      [15,18,16],
      [17,14,11],
      [12,10,13],
      [19,16,18],
      [15,11,14],
      [11,13,10],
      [15,16,13],
      [13,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.168,6.494],[-7.567,7.274]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.57,0.72],[3.76,5.3,0.65],[6.31,7.84,0.65],[8.85,10.38,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.02,
    sill: false,
    ledge: 3.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "schaarsbergenstraat-114126-amsterdam",
  name: "Schaarsbergenstraat 114–126",
  description: "De gevel aan de waterzijde is circa 14,76 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_08-17-10_01048/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
